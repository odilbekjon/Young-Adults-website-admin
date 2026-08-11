import React, { useState } from "react";
import { api, resolveImageUrl } from "../api/mockClient";

interface Props {
  value?: string | null;
  onChange: (url: string) => void;
}

export function ImageUploader({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await api.post("/admin/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onChange(data.url);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Yuklashda xatolik yuz berdi");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="flex items-center gap-4">
      {value ? (
        <img src={resolveImageUrl(value)} alt="" className="w-16 h-16 object-cover rounded-lg border" />
      ) : (
        <div className="w-16 h-16 rounded-lg border border-dashed border-slate-300 flex items-center justify-center text-slate-300 text-xs">
          Rasm yo'q
        </div>
      )}
      <label className="text-sm px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 cursor-pointer">
        {uploading ? "Yuklanmoqda..." : "Rasm tanlash"}
        <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
      </label>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
