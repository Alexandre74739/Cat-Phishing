import type { ComponentProps } from "react";
import type { BadgeList } from "@/app/[lang]/(site)/code/_components/BadgeList";
import type { CourseList } from "@/app/[lang]/(site)/code/_components/CourseList";
import type { TreasureSection } from "@/app/[lang]/(site)/code/_components/TreasureSection";

export type CodeTexts = {
  title: string;
  intro: string;
  treasure: ComponentProps<typeof TreasureSection>["texts"];
  pager: ComponentProps<typeof CourseList>["pager"];
  courses: ComponentProps<typeof CourseList>["texts"];
  badges: ComponentProps<typeof BadgeList>;
};

export const code: CodeTexts = {
  title: "Code puzzles",
  intro:
    "{courses} courses, {levels} levels each. Snap code blocks together to guide the cube cat to the treasure chest: grab the gems, bridge the streams, jump over the lava, zap the bugs and dodge the viruses!",
  treasure: {
    title: "The treasure map",
    text: "Finish a course below to win a piece of the map. Find all {total} pieces and {stars} stars to open the {world}!",
    complete:
      "The map is complete! Now collect {stars} stars to open the {world}.",
    open: "The map is complete! The {world} is open: go explore it!",
    map: "Treasure map: {count} of {total} pieces found",
    pieces: "{count} / {total} pieces",
    stars: "Stars to open the {world}",
    courses: "Courses that hide a piece of the map",
    done: "finished",
    newPiece: "New piece!",
    found: "New piece of the map found: {course}!",
    play: "Explore the {world}",
  },
  pager: {
    label: "Course pages",
    page: "Page",
    previous: "Previous page",
    next: "Next page",
  },
  courses: {
    difficulty: ["Beginner", "Medium", "Hard", "Expert"],
    level: "Level",
    levels: "levels",
    stars: "stars",
    info: "New blocks in this course",
    newBlocks: "New blocks in this course:",
    start: "Start",
    continue: "Continue",
    replay: "Play again",
    startHere: "Start here!",
    preview: "Preview of",
    locked: {
      text: "A secret world… Finish these courses and collect {stars} stars to discover it!",
      stars: "stars",
      done: "finished",
    },
    blocks: {
      forward: "move forward",
      left: "turn left",
      right: "turn right",
      turnAround: "turn around",
      jump: "jump",
      wait: "wait",
      grab: "grab",
      smash: "smash spam",
      bridge: "build bridge",
      open: "open gate",
      zap: "zap bug",
      repeat: "repeat",
      until: "repeat until chest",
      if: "if",
      ifElse: "if… else",
    },
  },
  badges: {
    title: "My badges",
    lockedLabel: "To unlock:",
    secretLabel: "Secret badge",
  },
};
