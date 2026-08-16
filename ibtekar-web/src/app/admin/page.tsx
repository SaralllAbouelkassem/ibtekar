import { prisma } from "@/lib/prisma";

export default async function AdminOverview() {
  const [newRegs, totalRegs, courseCount, staffCount] = await Promise.all([
    prisma.registration.count({ where: { status: "NEW" } }),
    prisma.registration.count(),
    prisma.course.count(),
    prisma.staff.count(),
  ]);

  const cards = [
    { label: "New registrations", value: newRegs },
    { label: "Total registrations", value: totalRegs },
    { label: "Published courses", value: courseCount },
    { label: "Staff accounts", value: staffCount },
  ];

  return (
    <div>
      <h1 className="font-mono text-xl text-navy mb-6">Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white border border-steelLight rounded-lg2 p-5 shadow-card">
            <div className="font-mono text-2xl font-semibold text-blueDeep">{c.value}</div>
            <div className="text-xs text-slate-500 mt-1">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
