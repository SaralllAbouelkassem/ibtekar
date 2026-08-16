import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Only admins can manage staff accounts" }, { status: 403 });
  }
  if (session.user.id === params.id) {
    return NextResponse.json({ error: "You cannot remove your own account" }, { status: 400 });
  }

  await prisma.staff.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
