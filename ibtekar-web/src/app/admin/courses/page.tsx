import { prisma } from "@/lib/prisma";
import Link from "next/link";
import type { Course } from "@prisma/client";

export const dynamic = "force-dynamic";

const TRACK_LABELS: Record<string, string> = {
  AI: "AI",
  PROGRAMMING: "Programming",
  CYBER: "Cybersecurity",
};

export default async function CoursesPage() {
  const courses: Course[] = await prisma.course.findMany({
    orderBy: [{ track: "asc" }, { sortOrder: "asc" }],
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-mono text-xl text-navy">Courses</h1>
        <Link
          href="/admin/courses/new"
          className="bg-navy text-white text-sm font-mono font-semibold px-4 py-2 rounded-full hover:opacity-90"
        >
          + New course
        </Link>
      </div>

      <div className="bg-white border border-steelLight rounded-lg2 overflow-hidden shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-paper text-left text-xs font-mono uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Track</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t border-steelLight">
                <td className="px-4 py-3 font-medium text-navy">{c.nameEn}</td>
                <td className="px-4 py-3 text-slate-600">{TRACK_LABELS[c.track]}</td>
                <td className="px-4 py-3 text-slate-600">
                  {c.costAed != null ? `${c.costAed.toLocaleString()} AED` : "—"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      c.published ? "bg-success/10 text-success" : "bg-steel/10 text-steel"
                    }`}
                  >
                    {c.published ? "Live" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/courses/${c.id}`} className="text-blueDeep text-sm font-mono hover:underline">
                    Edit →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
