import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({ baseURL: API_URL });

// Har bir so'rovga saqlangan tokenni qo'shib yuboradi
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ya_admin_token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token yaroqsiz bo'lsa (401), avtomatik login sahifasiga chiqarish
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("ya_admin_token");
      localStorage.removeItem("ya_admin_user");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

// Yuklangan rasmlar backend'da nisbiy yo'l (/uploads/..) sifatida saqlanadi,
// buni to'liq URL'ga aylantiradi.
export function resolveImageUrl(pathOrUrl?: string | null): string | undefined {
  if (!pathOrUrl) return undefined;
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  return `${API_ORIGIN}${pathOrUrl}`;
}
