import { courses, levelsPerCourse } from "@/lib/courses";
import { fillText } from "@/lib/fillText";
import { getTexts } from "@/lib/i18n/lang";
import { pageMetadata } from "@/lib/i18n/metadata";
import { routes } from "@/lib/navigation";
import { BadgeList } from "./_components/BadgeList";
import { CourseList } from "./_components/CourseList";
import { TreasureSection } from "./_components/TreasureSection";

export const generateMetadata = () => pageMetadata("code", routes.code);

export default async function CodePage() {
  const { code } = await getTexts();

  return (
    <main className="dots min-h-svh px-4 pt-28 pb-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-center font-display text-4xl leading-tight tracking-wide sm:text-5xl lg:text-6xl">
          {code.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg font-semibold text-ink">
          {fillText(code.intro, {
            courses: courses.length,
            levels: levelsPerCourse,
          })}
        </p>
        <div className="mt-14">
          <TreasureSection texts={code.treasure} />
          <CourseList pager={code.pager} texts={code.courses} />
        </div>
        <BadgeList {...code.badges} />
      </div>
    </main>
  );
}
