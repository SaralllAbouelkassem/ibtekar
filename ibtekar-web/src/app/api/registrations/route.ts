import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const bodySchema = z.object({
  fullName: z.string().min(1).max(200),
  phone: z.string().min(1).max(50),
  email: z.string().email(),
  courseId: z.string().optional().nullable(),
  prefLang: z.enum(["ARABIC", "ENGLISH"]).default("ARABIC"),
  notes: z.string().max(2000).optional(),
});

// Public endpoint — the site's registration form posts here directly.
// No auth required to submit; only staff can read/update via /admin.
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission", details: parsed.error.flatten() }, { status: 400 });
  }

  const created = await prisma.registration.create({
    data: {
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      courseId: parsed.data.courseId || null,
      prefLang: parsed.data.prefLang,
      notes: parsed.data.notes,
    },
  });

  return NextResponse.json({ id: created.id }, { status: 201 });
}
