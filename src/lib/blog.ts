import { getCollection } from "astro:content";

/** The shape the UI consumes, decoupled from the collection entry type. */
export interface BlogPostView {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  /** ISO date, e.g. "2026-10-24". */
  date: string;
  /** Display label, e.g. "24 Oct 2026". */
  dateLabel: string;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Format a date as "24 Oct 2026" using UTC parts, so it never shifts a day. */
export function formatDate(date: Date): string {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return day + " " + MONTHS[date.getUTCMonth()] + " " + date.getUTCFullYear();
}

/** Published posts, newest first. */
export async function getPublishedPosts(): Promise<BlogPostView[]> {
  const posts = await getCollection("blog", ({ data }) => data.published !== false);

  return posts
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((post) => ({
      slug: post.id,
      title: post.data.title,
      excerpt: post.data.excerpt,
      coverImage: post.data.coverImage,
      date: post.data.date.toISOString().slice(0, 10),
      dateLabel: post.data.dateLabel ?? formatDate(post.data.date),
    }));
}