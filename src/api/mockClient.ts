// Mock client to replace backend calls with in-memory + localStorage-backed data.
// Keeps the same exported names (api, resolveImageUrl) used across the app.

import { DEFAULT_DATA, STORAGE_KEY_DATA } from "../constants/defaultData";

type AnyObj = Record<string, any>;

const STORAGE_KEY = STORAGE_KEY_DATA;

function readStore(): AnyObj {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return structuredClone(DEFAULT_DATA);
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return structuredClone(DEFAULT_DATA);
  }
}

function writeStore(data: AnyObj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function ensureCollection(key: string) {
  const store = readStore();
  if (!store[key]) store[key] = [];
  return store;
}

function nextId(items: AnyObj[]) {
  const max = items.reduce((m, it) => Math.max(m, it.id || 0), 0);
  return max + 1;
}

// Simple mock of axios-like API used in the app. Supports get/post/put/delete.
export const api = {
  async get(url: string, opts?: { params?: AnyObj }) {
    await delay(150);
    // /admin/{collection} or /admin/{collection}/{id}
    const parts = url.replace(/^\/+/, "").split("/");
    if (parts[0] === "admin") {
      const key = parts[1];
      const store = readStore();
      const collection: AnyObj[] = store[key] || [];
      if (parts.length === 3) {
        const id = Number(parts[2]);
        const item = collection.find((i) => Number(i.id) === id) || null;
        return { data: item };
      }
      // list with simple q filter and pagination
      let items = collection.slice();
      const params = opts?.params || {};
      if (params.q) {
        const q = String(params.q).toLowerCase();
        items = items.filter((it) => JSON.stringify(it).toLowerCase().includes(q));
      }
      const total = items.length;
      const page = Number(params.page) || 1;
      const pageSize = Number(params.pageSize) || 9999;
      const start = (page - 1) * pageSize;
      const paged = items.slice(start, start + pageSize);
      return { data: { items: paged, total } };
    }

    if (url === "/auth/me") {
      const token = localStorage.getItem("ya_admin_token");
      const userRaw = localStorage.getItem("ya_admin_user");
      return { data: userRaw ? JSON.parse(userRaw) : null };
    }

    return { data: null };
  },

  async post(url: string, body?: any, opts?: AnyObj) {
    await delay(150);
    const parts = url.replace(/^\/+/, "").split("/");
    if (url === "/auth/login" || (parts[0] === "auth" && parts[1] === "login")) {
      const { username, password } = body || {};
      const store = readStore();
      const user = (store.users || []).find((u: any) => u.username === username && u.password === password);
      if (!user) {
        const err: any = new Error("Invalid credentials");
        err.response = { data: { error: "Login yoki parol noto'g'ri" }, status: 401 };
        throw err;
      }
      const token = `mock-token-${Math.random().toString(36).slice(2, 10)}`;
      const admin = { id: user.id, username: user.username, role: user.role, name: user.name };
      return { data: { token, admin } };
    }

    if (parts[0] === "admin" && parts[1] === "upload") {
      // Expecting FormData with file under 'file'
      const form = body as FormData;
      const file = form?.get("file") as File | null;
      if (!file) {
        const err: any = new Error("No file");
        err.response = { data: { error: "Fayl topilmadi" }, status: 400 };
        throw err;
      }
      const dataUrl = await readFileAsDataUrl(file);
      // Return a pseudo-path or data URL — components expect resolveImageUrl to handle it.
      return { data: { url: dataUrl } };
    }

    if (parts[0] === "admin") {
      const key = parts[1];
      const store = ensureCollection(key);
      const collection: AnyObj[] = store[key] || [];
      const item = { ...(body || {}) };
      item.id = nextId(collection);
      collection.push(item);
      writeStore(store);
      return { data: item };
    }

    return { data: null };
  },

  async put(url: string, body?: any) {
    await delay(150);
    const parts = url.replace(/^\/+/, "").split("/");
    if (parts[0] === "admin") {
      const key = parts[1];
      const id = Number(parts[2]);
      const store = ensureCollection(key);
      const collection: AnyObj[] = store[key] || [];
      const idx = collection.findIndex((i) => Number(i.id) === id);
      if (idx === -1) {
        const err: any = new Error("Not found");
        err.response = { data: { error: "Topilmadi" }, status: 404 };
        throw err;
      }
      collection[idx] = { ...collection[idx], ...(body || {}) };
      writeStore(store);
      return { data: collection[idx] };
    }
    return { data: null };
  },

  async delete(url: string) {
    await delay(150);
    const parts = url.replace(/^\/+/, "").split("/");
    if (parts[0] === "admin") {
      const key = parts[1];
      const id = Number(parts[2]);
      const store = ensureCollection(key);
      let collection: AnyObj[] = store[key] || [];
      collection = collection.filter((i) => Number(i.id) !== id);
      store[key] = collection;
      writeStore(store);
      return { data: { success: true } };
    }
    return { data: null };
  },
};

export function resolveImageUrl(pathOrUrl?: string | null): string | undefined {
  if (!pathOrUrl) return undefined;
  // If it's already a data URL, return as-is. Otherwise return the path so <img> can load it.
  if (typeof pathOrUrl === "string" && pathOrUrl.startsWith("data:")) return pathOrUrl;
  return pathOrUrl as string;
}

// Helpers
function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result));
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}
