import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { courses, levelsPerCourse } from "@/lib/courses";
import { localizeCourse } from "@/lib/i18n/content";
import { getLang, getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { levelHref } from "@/lib/navigation";
import { LevelGame } from "./_components/LevelGame";

type LevelProps = PageProps<"/[lang]/code/[course]/[level]">;

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.levels.map((_, index) => ({
      course: course.slug,
      level: String(index + 1),
    })),
  );
}

async function resolve(params: LevelProps["params"]) {
  const { course, level } = await params;
  const courseIndex = courses.findIndex(({ slug }) => slug === course);
  const number = Number(level);
  if (
    courseIndex < 0 ||
    !Number.isInteger(number) ||
    number < 1 ||
    number > levelsPerCourse
  )
    return null;
  return { courseIndex, number };
}

export async function generateMetadata({
  params,
}: LevelProps): Promise<Metadata> {
  const found = await resolve(params);
  const { meta } = await getTexts();
  if (!found) return { title: meta.site };
  const course = localizeCourse(courses[found.courseIndex], await getLang());
  const base = await pageMetadata("code", levelHref(course.slug, found.number));
  if (course.unlock)
    return {
      ...base,
      title: `${course.title} · ${meta.site}`,
      robots: { index: false, follow: false },
    };
  return {
    ...base,
    title: `${course.levels[found.number - 1].title} · ${course.title} · ${meta.site}`,
    description: course.levels[found.number - 1].goal,
  };
}

async function Level({ params }: { params: LevelProps["params"] }) {
  const found = await resolve(params);
  if (!found) notFound();
  const { level } = await getTexts();

  return (
    <LevelGame
      key={`${found.courseIndex}-${found.number}`}
      courseIndex={found.courseIndex}
      number={found.number}
      texts={level}
    />
  );
}

export default function LevelPage({ params }: LevelProps) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-cream" />}>
      <Level params={params} />
    </Suspense>
  );
}
