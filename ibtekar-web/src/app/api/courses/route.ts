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
  published: z.boolean().default(true),
  items: z.array(itemSchema).min(1),
});

export async function GET() {
  const courses = await prisma.course.findMany({
    orderBy: [{ track: "asc" }, { sortOrder: "asc" }],
  });
  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body", details: parsed.error.flatten() }, { status: 400 });
  }
  const d = parsed.data;

  const created = await prisma.course.create({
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

  return NextResponse.json(created, { status: 201 });
}
