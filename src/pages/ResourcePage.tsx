import React, { useCallback, useEffect, useState } from "react";
import { api, resolveImageUrl } from "../api/mockClient";
import { ResourceConfig } from "../config/types";
import { ResourceForm } from "../components/ResourceForm";
import { useT } from "../i18n";
import { ConfirmDialog } from "../components/ConfirmDialog";

export function ResourcePage({ config }: { config: ResourceConfig }) {
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);

  const endpoint = `/admin/${config.key}`;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(endpoint, { params: { page, pageSize, q } });
      setItems(data.items);
      setTotal(data.total);
    } finally {
      setLoading(false);
    }
  }, [endpoint, page, pageSize, q]);

  useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setEditingItem(null);
    setFormOpen(true);
  }

  function openEdit(item: any) {
    setEditingItem(item);
    setFormOpen(true);
  }

  async function handleSubmit(values: Record<string, any>) {
    if (editingItem) {
      await api.put(`${endpoint}/${editingItem.id}`, values);
    } else {
      await api.post(endpoint, values);
    }
    setFormOpen(false);
    await load();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await api.delete(`${endpoint}/${deleteTarget.id}`);
    setDeleteTarget(null);
    await load();
  }

  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  const { t } = useT();
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">{config.title}</h2>
          <p className="text-sm text-slate-400">{total} {t("nav.enrollments") /* keep it generic */}</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 rounded-md bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium"
        >
          {t("newItem")} {config.singularTitle}
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder={config.searchPlaceholder || "Qidirish..."}
          value={q}
          onChange={(e) => {
            setPage(1);
            setQ(e.target.value);
          }}
          className="w-full max-w-sm border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-slate-800"
        />
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-300 text-left">
            <tr>
              {config.columns.map((c) => (
                <th key={c.key} className="px-4 py-3 font-medium">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-right">{t("actions") || "Actions"}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-4 py-8 text-center text-slate-400">
                  {t("loading")}
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-4 py-8 text-center text-slate-400">
                  {t("noRecords")}
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900">
                  {config.columns.map((c) => (
                    <td key={c.key} className="px-4 py-3">
                      {c.render ? c.render(item) : renderCell(item[c.key])}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => openEdit(item)}
                      className="text-primary-600 hover:underline text-xs font-medium"
                    >
                      {t("edit")}
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="text-red-500 hover:underline text-xs font-medium"
                    >
                      {t("delete")}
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
            className="px-3 py-1.5 rounded-md text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            ← {t("previous") || "Prev"}
          </button>
          <span className="px-3 py-1.5 text-sm text-slate-500">
            {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 rounded-md text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            {t("next") || "Next"} →
          </button>
        </div>
      )}

      <ResourceForm
        open={formOpen}
        title={editingItem ? `${config.singularTitle}ni tahrirlash` : `Yangi ${config.singularTitle}`}
        fields={config.fields}
        initialValues={editingItem || defaultsFromFields(config)}
        onCancel={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title={`"${deleteTarget?.name || deleteTarget?.titleUz || deleteTarget?.id}" ni o'chirmoqchimisiz?`}
        description="Bu amalni ortga qaytarib bo'lmaydi."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function defaultsFromFields(config: ResourceConfig) {
  const defaults: Record<string, any> = {};
  config.fields.forEach((f) => {
    if (f.type === "boolean") defaults[f.name] = true;
  });
  return defaults;
}

function renderCell(value: any) {
  if (value === null || value === undefined) return <span className="text-slate-300">—</span>;
  if (typeof value === "boolean") return value ? "✅" : "—";
  if (typeof value === "string" && (value.startsWith("/uploads/") || value.startsWith("http"))) {
    return <img src={resolveImageUrl(value)} className="w-10 h-10 rounded object-cover" alt="" />;
  }
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}
