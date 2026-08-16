import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import courses from "./seed-courses.json";

const prisma = new PrismaClient();

async function main() {
  // --- Staff accounts -------------------------------------------------
  // Change these before deploying. Each staff member gets their own
  // individual login (see README for how to add more via the dashboard
  // or `npx tsx prisma/seed.ts`).
  const seedStaff = [
    {
      name: "Center Admin",
      email: "admin@ibtekar.local",
      password: "ChangeMe123!",
      role: "ADMIN" as const,
    },
  ];

  for (const s of seedStaff) {
    const passwordHash = await bcrypt.hash(s.password, 10);
    await prisma.staff.upsert({
      where: { email: s.email },
      update: {},
      create: {
        name: s.name,
        email: s.email,
        passwordHash,
        role: s.role,
      },
    });
  }
  console.log(`Seeded ${seedStaff.length} staff account(s).`);
  console.log("Default login → admin@ibtekar.local / ChangeMe123!  (change this immediately)");

  // --- Courses ----------------------------------------------------------
  for (const c of courses as any[]) {
    await prisma.course.upsert({
      where: { slug: c.slug },
      update: {
        track: c.track,
        nameEn: c.nameEn,
        nameAr: c.nameAr,
        costAed: c.costAed,
        audienceEn: c.audienceEn,
        audienceAr: c.audienceAr,
        levelEn: c.levelEn,
        levelAr: c.levelAr,
        durationEn: c.durationEn,
        durationAr: c.durationAr,
        formatEn: c.formatEn,
        formatAr: c.formatAr,
        listTitleEn: c.listTitleEn,
        listTitleAr: c.listTitleAr,
        items: JSON.stringify(c.items),
        sortOrder: c.sortOrder,
      },
      create: {
        slug: c.slug,
        track: c.track,
        nameEn: c.nameEn,
        nameAr: c.nameAr,
        costAed: c.costAed,
        audienceEn: c.audienceEn,
        audienceAr: c.audienceAr,
        levelEn: c.levelEn,
        levelAr: c.levelAr,
        durationEn: c.durationEn,
        durationAr: c.durationAr,
        formatEn: c.formatEn,
        formatAr: c.formatAr,
        listTitleEn: c.listTitleEn,
        listTitleAr: c.listTitleAr,
        items: JSON.stringify(c.items),
        sortOrder: c.sortOrder,
      },
    });
  }
  console.log(`Seeded ${courses.length} course(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
