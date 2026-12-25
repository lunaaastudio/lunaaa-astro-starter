import type { MessageKey } from "../i18n";

export type LibraryTag = "psychology" | "games-production" | "design-systems";

export interface LibraryTagConfig {
  id: LibraryTag;
  label: string;
  labelKey: MessageKey;
}

/** Filter chips above the shelf. */
export const libraryTags: LibraryTagConfig[] = [
  { id: "psychology", label: "Psychology", labelKey: "tag.psychology" },
  { id: "games-production", label: "Game Production", labelKey: "tag.gamesProduction" },
  { id: "design-systems", label: "Design Systems", labelKey: "tag.designSystems" },
];

/** A book on the shelf. */
export interface Book {
  href: string;
  titleKey: MessageKey;
  bioKey: MessageKey;
  author: string;
  tag: LibraryTag;
  status: "reading" | "read";
  statusKey: MessageKey;
  cover: string;
  external: boolean;
}

export const books: Book[] = [
  {
    href: "https://www.amazon.com/dp/0190052084",
    titleKey: "book.agency.title",
    bioKey: "book.agency.bio",
    author: "C. Thi Nguyen",
    tag: "games-production",
    status: "reading",
    statusKey: "status.reading",
    cover: "/library-games-agency-as-art.jpg",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/1577314808",
    titleKey: "book.now.title",
    bioKey: "book.now.bio",
    author: "Eckhart Tolle",
    tag: "psychology",
    status: "reading",
    statusKey: "status.reading",
    cover: "/library-power-of-now.jpg?v=6",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/1603580557",
    titleKey: "book.tis.title",
    bioKey: "book.tis.bio",
    author: "Donella H. Meadows",
    tag: "design-systems",
    status: "reading",
    statusKey: "status.reading",
    cover: "/library-thinking-in-systems.jpg?v=6",
    external: true,
  },
  {
    href: "https://www.amazon.com.au/About-Face-Essentials-Interface-Design/dp/8126559713",
    titleKey: "book.aboutface.title",
    bioKey: "book.aboutface.bio",
    author: "Alan Cooper",
    tag: "design-systems",
    status: "read",
    statusKey: "status.read",
    cover: "/library-about-face.jpg?v=6",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/0123694965",
    titleKey: "book.artofgame.title",
    bioKey: "book.artofgame.bio",
    author: "Jesse Schell",
    tag: "games-production",
    status: "read",
    statusKey: "status.read",
    cover: "/library-art-of-game-design.jpg",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/0262034263",
    titleKey: "book.howgamesmoveus.title",
    bioKey: "book.howgamesmoveus.bio",
    author: "Katherine Isbister",
    tag: "games-production",
    status: "read",
    statusKey: "status.read",
    cover: "/library-how-games-move-us.jpg",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/0593321201",
    titleKey: "book.tomorrow.title",
    bioKey: "book.tomorrow.bio",
    author: "Gabrielle Zevin",
    tag: "games-production",
    status: "read",
    statusKey: "status.read",
    cover: "/library-tomorrow-and-tomorrow.jpg",
    external: true,
  },
  {
    href: "https://www.amazon.com/dp/0061339202",
    titleKey: "book.flow.title",
    bioKey: "book.flow.bio",
    author: "Mihaly Csikszentmihalyi",
    tag: "psychology",
    status: "read",
    statusKey: "status.read",
    cover: "/library-flow.jpg?v=6",
    external: true,
  },
  {
    href: "https://www.playfulproductionprocess.com/",
    titleKey: "book.playful.title",
    bioKey: "book.playful.bio",
    author: "Richard Lemarchand",
    tag: "games-production",
    status: "read",
    statusKey: "status.read",
    cover: "/library-playful-production.jpg?v=6",
    external: true,
  },
  {
    href: "https://atomicdesign.bradfrost.com/",
    titleKey: "book.atomic.title",
    bioKey: "book.atomic.bio",
    author: "Brad Frost",
    tag: "design-systems",
    status: "read",
    statusKey: "status.read",
    cover: "/library-atomic-design.jpg?v=6",
    external: true,
  },
];
