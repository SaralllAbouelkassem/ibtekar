"use client";

import { useState } from "react";

type StaffRow = { id: string; name: string; email: string; role: "ADMIN" | "STAFF"; createdAt: string };

export default function StaffTable({
  initialData,
  currentUserId,
}: {
  initialData: StaffRow[];
  currentUserId: string;
}) {
  const [rows, setRows] = useState(initialData);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STAFF" as "ADMIN" | "STAFF" });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not create account.");
      return;
    }
    const created = await res.json();
    setRows((r) => [...r, created]);
    setForm({ name: "", email: "", password: "", role: "STAFF" });
  }

  async function handleRemove(id: string) {
    if (!confirm("Remove this staff account?")) return;
    const res = await fetch(`/api/staff/${id}`, { method: "DELETE" });
    if (res.ok) setRows((r) => r.filter((x) => x.id !== id));
  }

  return (
    <div className="space-y-8">
      <div className="bg-white border border-steelLight rounded-lg2 overflow-hidden shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-paper text-left text-xs font-mono uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-steelLight">
                <td className="px-4 py-3 font-medium text-navy">{s.name}</td>
                <td className="px-4 py-3 text-slate-600">{s.email}</td>
                <td className="px-4 py-3">
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-blueDeep/10 text-blueDeep">
                    {s.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {s.id !== currentUserId && (
                    <button
                      onClick={() => handleRemove(s.id)}
                      className="text-danger text-xs font-mono hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white border border-steelLight rounded-lg2 p-6 shadow-card max-w-md"
      >
        <h2 className="font-mono text-sm text-navy mb-4">Add staff account</h2>
        <div className="space-y-3 mb-4">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper text-sm"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper text-sm"
          />
          <input
            required
            type="password"
            placeholder="Temporary password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper text-sm"
          />
          <select
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as "ADMIN" | "STAFF" }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper text-sm"
          >
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
        {error && <p className="text-sm text-danger mb-3">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="bg-navy text-white text-sm font-mono font-semibold px-5 py-2.5 rounded-full hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Adding…" : "Add account"}
        </button>
      </form>
    </div>
  );
}
