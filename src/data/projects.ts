import type { MessageKey } from "../i18n";

/**
 * Game projects shown in the 01 GAME PROJECTS section.
 *
 * Structure only — every string is referenced by an i18n key so the English
 * copy lives in one place (src/i18n/en.ts) and the Chinese copy in another.
 */
export interface Project {
  href: string;
  titleKey: MessageKey;
  roleKey: MessageKey;
  metaKey: MessageKey;
  /** CSS background for the card thumbnail. */
  image: string;
  /** Modifier class controlling the thumbnail art treatment. */
  variant: string;
  external: boolean;
}

export const projects: Project[] = [
  {
    href: "https://store.steampowered.com/app/3583320/The_Little_Shelter/",
    titleKey: "work.shelter.title",
    roleKey: "work.shelter.role",
    metaKey: "work.shelter.meta",
    image: "/the-little-shelter.jpg",
    variant: "scene-shelter",
    external: true,
  },
  {
    href: "https://wutheringwaves.kurogames.com/",
    titleKey: "work.wuthering.title",
    roleKey: "work.wuthering.role",
    metaKey: "work.wuthering.meta",
    image: "/wuthering-waves.jpg",
    variant: "scene-a",
    external: true,
  },
  {
    href: "https://www.youtube.com/watch?v=ivivU7aDSGQ",
    titleKey: "work.untitled.title",
    roleKey: "work.untitled.role",
    metaKey: "work.untitled.meta",
    image: "/project-t-cover.jpg",
    variant: "scene-shelter",
    external: true,
  },
  {
    href: "https://www.youtube.com/watch?v=nsxk-DGW6Ak",
    titleKey: "work.bubble.title",
    roleKey: "work.bubble.role",
    metaKey: "work.bubble.meta",
    image: "/bubble-world.jpg?v=3",
    variant: "scene-bubble",
    external: true,
  },
  {
    href: "https://www.artstation.com/artwork/YB1dGb",
    titleKey: "work.office.title",
    roleKey: "work.office.role",
    metaKey: "work.office.meta",
    image: "/abandon-office.jpg",
    variant: "scene-c",
    external: true,
  },
  {
    href: "https://lunaaa-studio.itch.io/the-little-shelter",
    titleKey: "work.tls1.title",
    roleKey: "work.tls1.role",
    metaKey: "work.tls1.meta",
    image: "/the-little-shelter-i.jpg?v=2",
    variant: "scene-shelter",
    external: true,
  },
];
