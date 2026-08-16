import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import StaffTable from "@/components/StaffTable";

export const dynamic = "force-dynamic";

export default async function StaffPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") redirect("/admin");

  const staff = await prisma.staff.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  return (
    <div>
      <h1 className="font-mono text-xl text-navy mb-6">Staff Accounts</h1>
      <StaffTable initialData={JSON.parse(JSON.stringify(staff))} currentUserId={session.user.id} />
    </div>
  );
}
