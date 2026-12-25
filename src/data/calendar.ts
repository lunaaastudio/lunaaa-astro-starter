import type { MessageKey } from "../i18n";

/** A conference, talk or exhibition entry in the running calendar log. */
export interface CalendarEvent {
  href: string;
  image: string;
  alt: string;
  /** Month label, e.g. "OCT" / "10月". */
  monthKey: MessageKey;
  /** Day label, e.g. "22–23". */
  day: string;
  year: string;
  nameKey: MessageKey;
  placeKey: MessageKey;
  descKey: MessageKey;
  badge: {
    label: string;
    key: MessageKey;
    variant: string;
    /** The speaker badge is wrapped in a .cal-badges container. */
    wrapped: boolean;
  };
}

/** Newest first. */
export const calendarEvents: CalendarEvent[] = [
  {
    href: "https://modelscope.cn/DevCon2026",
    image: "/calendar/calendar-modelscope-devcon.jpg?v=3",
    alt: "ModelScope DevCon 2026",
    monthKey: "cal.msdev.month",
    day: "12",
    year: "2026",
    nameKey: "cal.msdev.name",
    placeKey: "cal.msdev.place",
    descKey: "cal.msdev.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
  {
    href: "https://www.zhihu.com/question/2109322627072222652",
    image: "/calendar/calendar-zhihu-masterclass.jpg?v=2",
    alt: "Game Makers Masterclass",
    monthKey: "cal.zmaster.month",
    day: "4",
    year: "2026",
    nameKey: "cal.zmaster.name",
    placeKey: "cal.zmaster.place",
    descKey: "cal.zmaster.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
  {
    href: "https://www.taptap.cn/topic/54509207",
    image: "/calendar/calendar-taptap-spotlight.jpg?v=1",
    alt: "TapTap Spotlight Game Day",
    monthKey: "cal.taptap.month",
    day: "18",
    year: "2026",
    nameKey: "cal.taptap.name",
    placeKey: "cal.taptap.place",
    descKey: "cal.taptap.desc",
    badge: { label: "SPEAKER", key: "cal.speaker", variant: "is-speaker", wrapped: true },
  },
  {
    href: "https://www.unrealengine.com/unreal-fest",
    image: "/calendar/calendar-unreal-fest.jpg?v=2",
    alt: "Unreal Fest Shanghai",
    monthKey: "cal.ufest.month",
    day: "22–23",
    year: "2026",
    nameKey: "cal.ufest.name",
    placeKey: "cal.ufest.place",
    descKey: "cal.ufest.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
  {
    href: "https://awscommunity.cn/",
    image: "/calendar/calendar-aws-day.jpg?v=2",
    alt: "AWS User Group Community Day",
    monthKey: "cal.aws.month",
    day: "17",
    year: "2026",
    nameKey: "cal.aws.name",
    placeKey: "cal.aws.place",
    descKey: "cal.aws.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
  {
    href: "https://yunqi.aliyun.com/",
    image: "/calendar/calendar-yunqi.jpg?v=2",
    alt: "Apsara Conference",
    monthKey: "cal.apsara.month",
    day: "22–24",
    year: "2026",
    nameKey: "cal.apsara.name",
    placeKey: "cal.apsara.place",
    descKey: "cal.apsara.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
  {
    href: "https://worldaic.com.cn/",
    image: "/calendar/calendar-waic.jpg?v=2",
    alt: "WAIC",
    monthKey: "cal.waic.month",
    day: "17–20",
    year: "2026",
    nameKey: "cal.waic.name",
    placeKey: "cal.waic.place",
    descKey: "cal.waic.desc",
    badge: { label: "ATTENDED", key: "cal.attended", variant: "is-done", wrapped: false },
  },
];
