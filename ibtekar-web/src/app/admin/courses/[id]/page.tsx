import { prisma } from "@/lib/prisma";
import CourseForm, { CourseFormValue } from "@/components/CourseForm";
import { notFound } from "next/navigation";

export default async function EditCoursePage({ params }: { params: { id: string } }) {
  const course = await prisma.course.findUnique({ where: { id: params.id } });
  if (!course) notFound();

  const initial: CourseFormValue = {
    id: course.id,
    slug: course.slug,
    track: course.track,
    nameEn: course.nameEn,
    nameAr: course.nameAr,
    costAed: course.costAed,
    published: course.published,
    items: JSON.parse(course.items),
  };

  return (
    <div>
      <h1 className="font-mono text-xl text-navy mb-6">Edit course</h1>
      <CourseForm initial={initial} />
    </div>
  );
}
