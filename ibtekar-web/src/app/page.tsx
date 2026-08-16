import { prisma } from "@/lib/prisma";
import Link from "next/link";
import type { Course } from "@prisma/client";

export const dynamic = "force-dynamic";

const TRACK_LABELS: Record<string, string> = {
  AI: "Artificial Intelligence",
  PROGRAMMING: "Programming",
  CYBER: "Cybersecurity Foundation",
};

export default async function HomePage() {
  const courses: Course[] = await prisma.course.findMany({
    where: { published: true },
    orderBy: [{ track: "asc" }, { sortOrder: "asc" }],
  });

  const byTrack: Record<string, Course[]> = { AI: [], PROGRAMMING: [], CYBER: [] };
  for (const c of courses) byTrack[c.track]?.push(c);

  return (
    <main>
      <header className="border-b border-steelLight bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-mono font-semibold text-navy">Ibtekar Training &amp; Development Center</span>
          <Link href="/login" className="text-sm font-mono text-blueDeep hover:underline">
            Staff Login →
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="font-mono text-xs tracking-widest uppercase text-blueDeep mb-3">
          Innovation Center · Khor Fakkan
        </p>
        <h1 className="text-4xl md:text-5xl font-mono font-semibold text-navy mb-4 max-w-2xl">
          Learn to build, break, and defend the systems of tomorrow.
        </h1>
        <p className="text-slate-600 max-w-xl">
          This is the live, database-backed version of the site — courses below are loaded directly
          from the admin dashboard. Full bilingual/RTL public design from the Phase 1 prototype gets
          ported here next.
        </p>
      </section>

      {Object.entries(byTrack).map(([track, list]) => (
        <section key={track} className="max-w-6xl mx-auto px-6 pb-16">
          <h2 className="font-mono text-lg text-navy mb-5 border-b border-steelLight pb-2">
            {TRACK_LABELS[track]}
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {list.map((c) => (
              <div
                key={c.id}
                className="bg-paper border border-steelLight rounded-lg2 p-5 shadow-card flex flex-col gap-3"
              >
                <h3 className="font-semibold text-navy">{c.nameEn}</h3>
                <div className="mt-auto font-mono text-lg">
                  {c.costAed != null ? `${c.costAed.toLocaleString()} AED` : "Contact for pricing"}
                </div>
              </div>
            ))}
            {list.length === 0 && (
              <p className="text-sm text-steel">No published courses in this track yet.</p>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
