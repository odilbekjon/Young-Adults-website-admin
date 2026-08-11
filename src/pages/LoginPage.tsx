import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useT } from "../i18n";

export function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { t } = useT();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
      navigate("/", { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.error || "Login error");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-8 w-full max-w-sm border border-slate-100 dark:border-slate-700">
        <h1 className="text-xl font-bold text-primary-600 mb-1">{t("login.title")}</h1>
        <p className="text-sm text-slate-400 mb-6">{t("login.subtitle")}</p>

        <label className="block text-sm font-medium text-slate-600 mb-1">{t("login.username")}</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          autoFocus
          className="w-full border border-slate-200 dark:border-slate-700 rounded-md px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />

        <label className="block text-sm font-medium text-slate-600 mb-1">{t("login.password")}</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border border-slate-200 dark:border-slate-700 rounded-md px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />

        {error && <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md px-3 py-2 mb-4">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-md py-2 text-sm font-medium disabled:opacity-50"
        >
          {loading ? t("loading") : t("login.submit")}
        </button>
      </form>
    </div>
  );
}
