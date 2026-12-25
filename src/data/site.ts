import type { MessageKey } from "../i18n";

/** Site-wide configuration: identity, navigation and outbound links. */
export const site = {
  name: "Luna Chen",
  studio: "LUNAAASTUDIO",
  /** Used for the homepage <title> and the Open Graph site name. */
  title: "Lunaaa Studio — Luna Chen",
  url: "https://lunaaastudio.com",
  description: "Designer working across Games, AI & Human Experience.",
  email: "lunachen019@gmail.com",
  locale: "en_US",
} as const;

export interface NavItem {
  href: string;
  /** English label, rendered server-side for crawlers. */
  label: string;
  /** Translation key used by the client-side language toggle. */
  labelKey: MessageKey;
}

export const nav: NavItem[] = [
  { href: "/", label: "Home", labelKey: "nav.home" },
  { href: "/art-practice", label: "Art Practice", labelKey: "nav.art" },
  { href: "/exhibitions-events", label: "Exhibitions & Events", labelKey: "nav.gamefair" },
  { href: "/calendar", label: "Calendar", labelKey: "nav.calendar" },
  { href: "/about", label: "About", labelKey: "nav.about" },
];

export interface SocialLink {
  label: string;
  href: string;
  /** External links open in a new tab. */
  external: boolean;
}

export const socials: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mingyuechen1214", external: true },
  { label: "GitHub", href: "https://github.com/lunaaastudio", external: true },
  { label: "Hugging Face", href: "https://huggingface.co/LunaaaAvatar", external: true },
  { label: "Instagram", href: "https://www.instagram.com/lunaaa.avatar/", external: true },
  { label: "Email", href: "mailto:lunachen019@gmail.com", external: false },
];

export interface Skill {
  label: string;
  labelKey: MessageKey;
}

export const skills: Skill[] = [
  { label: "Game Design", labelKey: "skill.game" },
  { label: "3D Modeling", labelKey: "skill.3d" },
  { label: "AI Design", labelKey: "skill.ai" },
  { label: "Motion Design", labelKey: "skill.motion" },
  { label: "Programming", labelKey: "skill.programming" },
];
