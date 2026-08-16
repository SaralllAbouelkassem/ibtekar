import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const itemSchema = z.object({ en: z.string(), ar: z.string() });

const bodySchema = z.object({
  slug: z.string().min(1),
  track: z.enum(["AI", "PROGRAMMING", "CYBER"]),
  nameEn: z.string().min(1),
  nameAr: z.string().min(1),
  costAed: z.number().nullable(),
  published: z.boolean(),
  items: z.array(itemSchema).min(1),
});

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body", details: parsed.error.flatten() }, { status: 400 });
  }
  const d = parsed.data;

  const updated = await prisma.course.update({
    where: { id: params.id },
    data: {
      slug: d.slug,
      track: d.track,
      nameEn: d.nameEn,
      nameAr: d.nameAr,
      costAed: d.costAed,
      published: d.published,
      items: JSON.stringify(d.items),
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.registration.updateMany({
    where: { courseId: params.id },
    data: { courseId: null },
  });
  await prisma.course.delete({ where: { id: params.id } });

  return NextResponse.json({ ok: true });
}
