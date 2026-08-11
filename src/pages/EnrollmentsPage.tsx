import React, { useCallback, useEffect, useState } from "react";
import { api } from "../api/mockClient";
import { ConfirmDialog } from "../components/ConfirmDialog";

const STATUS_LABELS: Record<string, string> = {
  new: "Yangi",
  contacted: "Bog'lanildi",
  confirmed: "Tasdiqlandi",
  rejected: "Rad etildi",
};

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-amber-100 text-amber-700",
  confirmed: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export function EnrollmentsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);
  const pageSize = 20;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/enrollments", {
        params: { page, pageSize, status: status || undefined },
      });
      setItems(data.items);
      setTotal(data.total);
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateStatus(id: number, newStatus: string) {
    await api.put(`/admin/enrollments/${id}/status`, { status: newStatus });
    load();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await api.delete(`/admin/enrollments/${deleteTarget.id}`);
    setDeleteTarget(null);
    load();
  }

  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Ro'yxatdan o'tishlar</h2>
          <p className="text-sm text-slate-400">{total} ta ariza</p>
        </div>
        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          className="border border-slate-200 rounded-md px-3 py-2 text-sm bg-white"
        >
          <option value="">Barcha statuslar</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Ism</th>
              <th className="px-4 py-3 font-medium">Telefon</th>
              <th className="px-4 py-3 font-medium">Kurs</th>
              <th className="px-4 py-3 font-medium">Xabar</th>
              <th className="px-4 py-3 font-medium">Sana</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                  Yuklanmoqda...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                  Arizalar topilmadi
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="border-t border-slate-100 hover:bg-slate-50 align-top">
                  <td className="px-4 py-3 font-medium">{item.fullName}</td>
                  <td className="px-4 py-3">{item.phone}</td>
                  <td className="px-4 py-3">{item.course?.titleUz || item.courseName || "—"}</td>
                  <td className="px-4 py-3 max-w-xs truncate" title={item.message}>
                    {item.message || "—"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                    {new Date(item.createdAt).toLocaleString("uz-UZ")}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                      className={`rounded-md px-2 py-1 text-xs font-medium border-0 ${STATUS_COLORS[item.status]}`}
                    >
                      {Object.entries(STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="text-red-500 hover:underline text-xs font-medium"
                    >
                      O'chirish
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-end gap-2 mt-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1.5 rounded-md text-sm bg-white border border-slate-200 disabled:opacity-40"
          >
            ← Oldingi
          </button>
          <span className="px-3 py-1.5 text-sm text-slate-500">
            {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-md text-sm bg-white border border-slate-200 disabled:opacity-40"
          >
            Keyingi →
          </button>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title={`"${deleteTarget?.fullName}" arizasini o'chirmoqchimisiz?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
