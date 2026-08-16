"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Item = { en: string; ar: string };

export type CourseFormValue = {
  id?: string;
  slug: string;
  track: "AI" | "PROGRAMMING" | "CYBER";
  nameEn: string;
  nameAr: string;
  costAed: number | null;
  published: boolean;
  items: Item[];
};

const EMPTY: CourseFormValue = {
  slug: "",
  track: "PROGRAMMING",
  nameEn: "",
  nameAr: "",
  costAed: null,
  published: true,
  items: [{ en: "", ar: "" }],
};

export default function CourseForm({ initial }: { initial?: CourseFormValue }) {
  const router = useRouter();
  const [value, setValue] = useState<CourseFormValue>(initial ?? EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEdit = Boolean(initial?.id);

  function updateItem(i: number, field: "en" | "ar", text: string) {
    setValue((v) => {
      const items = [...v.items];
      items[i] = { ...items[i], [field]: text };
      return { ...v, items };
    });
  }
  function addItem() {
    setValue((v) => ({ ...v, items: [...v.items, { en: "", ar: "" }] }));
  }
  function removeItem(i: number) {
    setValue((v) => ({ ...v, items: v.items.filter((_, idx) => idx !== i) }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const url = isEdit ? `/api/courses/${value.id}` : "/api/courses";
    const method = isEdit ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
    setSaving(false);
    if (!res.ok) {
      setError("Could not save. Check required fields.");
      return;
    }
    router.push("/admin/courses");
    router.refresh();
  }

  async function handleDelete() {
    if (!value.id) return;
    if (!confirm("Delete this course permanently?")) return;
    await fetch(`/api/courses/${value.id}`, { method: "DELETE" });
    router.push("/admin/courses");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-steelLight rounded-lg2 p-6 shadow-card max-w-2xl">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-mono font-semibold text-navy mb-1.5">Name (English)</label>
          <input
            required
            value={value.nameEn}
            onChange={(e) => setValue((v) => ({ ...v, nameEn: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-semibold text-navy mb-1.5">Name (Arabic)</label>
          <input
            required
            dir="rtl"
            value={value.nameAr}
            onChange={(e) => setValue((v) => ({ ...v, nameAr: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper font-arabic"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs font-mono font-semibold text-navy mb-1.5">Slug</label>
          <input
            required
            value={value.slug}
            onChange={(e) => setValue((v) => ({ ...v, slug: e.target.value }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper font-mono text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-semibold text-navy mb-1.5">Track</label>
          <select
            value={value.track}
            onChange={(e) => setValue((v) => ({ ...v, track: e.target.value as CourseFormValue["track"] }))}
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper"
          >
            <option value="AI">AI</option>
            <option value="PROGRAMMING">Programming</option>
            <option value="CYBER">Cybersecurity Foundation</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-mono font-semibold text-navy mb-1.5">Price (AED, blank = contact us)</label>
          <input
            type="number"
            value={value.costAed ?? ""}
            onChange={(e) =>
              setValue((v) => ({ ...v, costAed: e.target.value === "" ? null : Number(e.target.value) }))
            }
            className="w-full px-3 py-2 rounded-md border border-steelLight bg-paper"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 mb-5 text-sm text-navy">
        <input
          type="checkbox"
          checked={value.published}
          onChange={(e) => setValue((v) => ({ ...v, published: e.target.checked }))}
        />
        Published (visible on public site)
      </label>

      <div className="mb-2 flex items-center justify-between">
        <label className="block text-xs font-mono font-semibold text-navy">Outcomes / Includes list</label>
        <button type="button" onClick={addItem} className="text-xs font-mono text-blueDeep hover:underline">
          + Add line
        </button>
      </div>
      <div className="space-y-2 mb-6">
        {value.items.map((it, i) => (
          <div key={i} className="flex gap-2">
            <input
              placeholder="English"
              value={it.en}
              onChange={(e) => updateItem(i, "en", e.target.value)}
              className="flex-1 px-3 py-2 rounded-md border border-steelLight bg-paper text-sm"
            />
            <input
              placeholder="Arabic"
              dir="rtl"
              value={it.ar}
              onChange={(e) => updateItem(i, "ar", e.target.value)}
              className="flex-1 px-3 py-2 rounded-md border border-steelLight bg-paper text-sm font-arabic"
            />
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="px-2 text-danger text-sm"
              aria-label="Remove line"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-danger mb-4">{error}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-navy text-white text-sm font-mono font-semibold px-5 py-2.5 rounded-full hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving…" : isEdit ? "Save changes" : "Create course"}
        </button>
        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-danger text-sm font-mono hover:underline ml-auto"
          >
            Delete course
          </button>
        )}
      </div>
    </form>
  );
}
