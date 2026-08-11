import React, { useEffect, useState } from "react";
import { FieldConfig, SelectOption } from "../config/types";
import { ImageUploader } from "./ImageUploader";
import { api } from "../api/mockClient";

interface Props {
  open: boolean;
  title: string;
  fields: FieldConfig[];
  initialValues: Record<string, any>;
  onCancel: () => void;
  onSubmit: (values: Record<string, any>) => Promise<void>;
}

// Tags (string[]) maydonini oddiy vergul bilan ajratilgan matn sifatida tahrirlash uchun helper
function arrayToText(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  return "";
}
function textToArray(text: string): string[] {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ResourceForm({ open, title, fields, initialValues, onCancel, onSubmit }: Props) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dynamicOptions, setDynamicOptions] = useState<Record<string, SelectOption[]>>({});

  useEffect(() => {
    if (open) {
      setValues(initialValues || {});
      setError(null);
    }
  }, [open, initialValues]);

  useEffect(() => {
    // "select" turidagi va optionsUrl berilgan maydonlar uchun variantlarni yuklaymiz (masalan filiallar ro'yxati)
    fields.forEach((f) => {
      if (f.type === "select" && f.optionsUrl && !dynamicOptions[f.name]) {
        api.get(f.optionsUrl, { params: { pageSize: 100 } }).then((res) => {
          const items = res.data.items || res.data;
          setDynamicOptions((prev) => ({
            ...prev,
            [f.name]: items.map((it: any) => ({ value: it.id, label: it.name || it.titleUz })),
          }));
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  function setField(name: string, val: any) {
    setValues((prev) => ({ ...prev, [name]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      // JSON turidagi maydonlarni yuborishdan oldin tekshirish
      const payload = { ...values };
      for (const f of fields) {
        if (f.type === "json" && typeof payload[f.name] === "string") {
          try {
            payload[f.name] = payload[f.name] ? JSON.parse(payload[f.name]) : null;
          } catch {
            throw new Error(`"${f.label}" maydonida JSON formati noto'g'ri`);
          }
        }
        if (f.type === "number" && payload[f.name] !== undefined && payload[f.name] !== "") {
          payload[f.name] = Number(payload[f.name]);
        }
        if (f.type === "select" && payload[f.name] !== undefined && payload[f.name] !== "") {
          const opt = (f.optionsUrl ? dynamicOptions[f.name] : f.options)?.find(
            (o) => String(o.value) === String(payload[f.name])
          );
          if (opt && typeof opt.value === "number") payload[f.name] = opt.value;
        }
      }
      await onSubmit(payload);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "Xatolik yuz berdi");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-lg">{title}</h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {fields.map((f) => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                {f.label}
                {f.required && <span className="text-red-500">*</span>}
              </label>

              {f.type === "text" && (
                <input
                  type="text"
                  required={f.required}
                  placeholder={f.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "number" && (
                <input
                  type="number"
                  required={f.required}
                  placeholder={f.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "datetime" && (
                <input
                  type="datetime-local"
                  required={f.required}
                  value={values[f.name] ? String(values[f.name]).slice(0, 16) : ""}
                  onChange={(e) => setField(f.name, e.target.value ? new Date(e.target.value).toISOString() : null)}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "textarea" && (
                <textarea
                  required={f.required}
                  placeholder={f.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  rows={4}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "boolean" && (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={!!values[f.name]}
                    onChange={(e) => setField(f.name, e.target.checked)}
                  />
                  Faol
                </label>
              )}

              {f.type === "image" && (
                <ImageUploader value={values[f.name]} onChange={(url) => setField(f.name, url)} />
              )}

              {f.type === "tags" && (
                <input
                  type="text"
                  placeholder={f.placeholder || "Vergul bilan ajrating: A, B, C"}
                  value={arrayToText(values[f.name])}
                  onChange={(e) => setField(f.name, textToArray(e.target.value))}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "json" && (
                <textarea
                  placeholder={f.placeholder || '[{"title": "...", "desc": "..."}]'}
                  value={
                    typeof values[f.name] === "string" ? values[f.name] : JSON.stringify(values[f.name] ?? "", null, 2)
                  }
                  onChange={(e) => setField(f.name, e.target.value)}
                  rows={5}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              )}

              {f.type === "select" && (
                <select
                  required={f.required}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Tanlanmagan</option>
                  {(f.optionsUrl ? dynamicOptions[f.name] : f.options)?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              )}

              {f.helpText && <p className="text-xs text-slate-400 mt-1">{f.helpText}</p>}
            </div>
          ))}

          {error && <div className="text-sm text-red-500 bg-red-50 rounded-md px-3 py-2">{error}</div>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-md text-sm bg-slate-100 hover:bg-slate-200"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-md text-sm bg-primary-500 hover:bg-primary-600 text-white disabled:opacity-50"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
