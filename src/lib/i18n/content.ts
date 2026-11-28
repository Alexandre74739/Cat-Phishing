import type { Avatar } from "../avatars";
import type { Badge, BadgeId } from "../badges";
import { courses, type Course, type Level } from "../courses";
import { slotNames, slots, type OutfitItem, type Slot } from "../outfits";
import { defaultLocale, type Locale } from "./config";
import { content as fr } from "./fr/content";

export type LevelText = Pick<Level, "title" | "concept" | "goal" | "tip">;

export type CourseText = Pick<Course, "title" | "subtitle"> & {
  levels: LevelText[];
};

export type ContentTexts = {
  courses: Record<string, CourseText>;
  badges: Record<BadgeId, Pick<Badge, "name" | "text" | "hint">>;
  outfits: Record<Slot, Record<string, string>>;
  avatars: Record<string, string>;
};

const translations: Partial<Record<Locale, ContentTexts>> = { fr };

const cachedCourses = new Map<string, Course>();

export function localizeCourse(course: Course, lang: Locale): Course {
  const text = translations[lang]?.courses[course.slug];
  if (lang === defaultLocale || !text) return course;
  const key = `${lang}:${course.slug}`;
  const cached = cachedCourses.get(key);
  if (cached) return cached;
  const localized = {
    ...course,
    title: text.title,
    subtitle: text.subtitle,
    levels: course.levels.map((level, index) => ({
      ...level,
      ...text.levels[index],
    })),
  };
  cachedCourses.set(key, localized);
  return localized;
}

export const localizeCourses = (lang: Locale) =>
  courses.map((course) => localizeCourse(course, lang));

export const courseTitle = (slug: string, title: string, lang: Locale) =>
  translations[lang]?.courses[slug]?.title ?? title;

export function localizeBadge<T extends Badge>(badge: T, lang: Locale): T {
  const text = translations[lang]?.badges[badge.id];
  return text ? { ...badge, ...text } : badge;
}

export function itemName(item: OutfitItem, lang: Locale) {
  const slot = slotNames.find((name) => slots[name].includes(item));
  return (slot && translations[lang]?.outfits[slot][item.id]) ?? item.name;
}

export const avatarName = (avatar: Avatar, lang: Locale) =>
  translations[lang]?.avatars[avatar.id] ?? avatar.name;
