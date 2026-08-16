"use client";

import { useState } from "react";

type Registration = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  prefLang: "ARABIC" | "ENGLISH";
  notes: string | null;
  status: "NEW" | "CONTACTED" | "ENROLLED" | "DECLINED";
  createdAt: string;
  course: { nameEn: string } | null;
};

const STATUS_OPTIONS = ["NEW", "CONTACTED", "ENROLLED", "DECLINED"] as const;

const STATUS_STYLES: Record<string, string> = {
  NEW: "bg-blueDeep/10 text-blueDeep",
  CONTACTED: "bg-amber-100 text-amber-700",
  ENROLLED: "bg-success/10 text-success",
  DECLINED: "bg-danger/10 text-danger",
};

export default function RegistrationsTable({ initialData }: { initialData: Registration[] }) {
  const [rows, setRows] = useState(initialData);
  const [savingId, setSavingId] = useState<string | null>(null);

  async function updateStatus(id: string, status: Registration["status"]) {
    setSavingId(id);
    const prev = rows;
    setRows((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
    const res = await fetch(`/api/registrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) setRows(prev); // revert on failure
    setSavingId(null);
  }

  if (rows.length === 0) {
    return <p className="text-sm text-slate-500">No registrations yet.</p>;
  }

  return (
    <div className="bg-white border border-steelLight rounded-lg2 overflow-hidden shadow-card">
      <table className="w-full text-sm">
        <thead className="bg-paper text-left text-xs font-mono uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Program</th>
            <th className="px-4 py-3">Language</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-steelLight align-top">
              <td className="px-4 py-3 font-medium text-navy">{r.fullName}</td>
              <td className="px-4 py-3 text-slate-600">
                <div>{r.phone}</div>
                <div className="text-xs text-slate-400">{r.email}</div>
              </td>
              <td className="px-4 py-3 text-slate-600">{r.course?.nameEn ?? "—"}</td>
              <td className="px-4 py-3 text-slate-600">{r.prefLang === "ARABIC" ? "Arabic" : "English"}</td>
              <td className="px-4 py-3">
                <select
                  value={r.status}
                  disabled={savingId === r.id}
                  onChange={(e) => updateStatus(r.id, e.target.value as Registration["status"])}
                  className={`text-xs font-mono font-semibold rounded-full px-2.5 py-1 border-0 ${STATUS_STYLES[r.status]}`}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-4 py-3 text-xs text-slate-400">
                {new Date(r.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
