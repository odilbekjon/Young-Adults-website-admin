import React, { useState } from "react";
import { api } from "../api/mockClient";

export function SettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "Yangi parollar mos kelmadi" });
      return;
    }
    setSaving(true);
    try {
      await api.post("/auth/change-password", { currentPassword, newPassword });
      setMessage({ type: "success", text: "Parol muvaffaqiyatli o'zgartirildi" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setMessage({ type: "error", text: err?.response?.data?.error || "Xatolik yuz berdi" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">Sozlamalar</h2>

      <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-md">
        <h3 className="font-medium text-slate-700 mb-4">Parolni o'zgartirish</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Joriy parol</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Yangi parol</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Yangi parolni tasdiqlang</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {message && (
            <div
              className={`text-sm rounded-md px-3 py-2 ${
                message.type === "success" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 rounded-md text-sm bg-primary-500 hover:bg-primary-600 text-white disabled:opacity-50"
          >
            {saving ? "Saqlanmoqda..." : "Parolni o'zgartirish"}
          </button>
        </form>
      </div>
    </div>
  );
}
