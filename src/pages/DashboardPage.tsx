import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/mockClient";

interface Stat {
  label: string;
  to: string;
  count: number | null;
  icon: string;
}

export function DashboardPage() {
  const [stats, setStats] = useState<Stat[]>([
    { label: "Kurslar", to: "/courses", count: null, icon: "📚" },
    { label: "O'qituvchilar", to: "/teachers", count: null, icon: "🧑‍🏫" },
    { label: "Filiallar", to: "/branches", count: null, icon: "🏢" },
    { label: "Tadbirlar", to: "/events", count: null, icon: "🎉" },
    { label: "Xorijiy davlatlar", to: "/countries", count: null, icon: "🌍" },
    { label: "Ro'yxatdan o'tishlar", to: "/enrollments", count: null, icon: "📝" },
    { label: "Xabarlar", to: "/messages", count: null, icon: "✉️" },
  ]);

  useEffect(() => {
    const endpoints: Record<string, string> = {
      Kurslar: "/admin/courses",
      "O'qituvchilar": "/admin/teachers",
      Filiallar: "/admin/branches",
      Tadbirlar: "/admin/events",
      "Xorijiy davlatlar": "/admin/countries",
      "Ro'yxatdan o'tishlar": "/admin/enrollments",
      Xabarlar: "/admin/contact-messages",
    };

    Object.entries(endpoints).forEach(([label, url]) => {
      api
        .get(url, { params: { pageSize: 1 } })
        .then(({ data }) => {
          setStats((prev) => prev.map((s) => (s.label === label ? { ...s, count: data.total } : s)));
        })
        .catch(() => {});
    });
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-1">Bosh sahifa</h2>
      <p className="text-sm text-slate-400 mb-6">Sayt ma'lumotlariga umumiy nazar</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition"
          >
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-2xl font-bold text-slate-800">{s.count ?? "—"}</div>
            <div className="text-sm text-slate-400">{s.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
