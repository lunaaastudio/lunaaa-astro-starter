import type { MessageKey } from "../i18n";

/** Products and experiments shown in the 02 AI LAB section. */
export interface AiLabEntry {
  href: string;
  titleKey: MessageKey;
  roleKey: MessageKey;
  /** Year shown next to the role. */
  year: string;
  variant: string;
  external: boolean;
}

export const aiLab: AiLabEntry[] = [
  {
    href: "https://paigememo.online/",
    titleKey: "lab.1.title",
    roleKey: "lab.1.role",
    year: "2026",
    variant: "lab-paige",
    external: true,
  },
  {
    href: "https://goobo.ai/",
    titleKey: "lab.goobo.title",
    roleKey: "lab.goobo.role",
    year: "2026",
    variant: "lab-goobo",
    external: true,
  },
];
