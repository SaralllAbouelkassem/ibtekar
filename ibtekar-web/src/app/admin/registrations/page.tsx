import { prisma } from "@/lib/prisma";
import RegistrationsTable from "@/components/RegistrationsTable";

export const dynamic = "force-dynamic";

export default async function RegistrationsPage() {
  const registrations = await prisma.registration.findMany({
    include: { course: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-mono text-xl text-navy mb-6">Registrations</h1>
      <RegistrationsTable initialData={JSON.parse(JSON.stringify(registrations))} />
    </div>
  );
}
