#!/usr/bin/env node
// sync-blog.mjs — regenerate the blog collection from published posts.
//
// Input: JSON array of posts on stdin (or a file path as argv[2]).
//   Each post: { title, excerpt, content, slug, published, created_at, cover_image }
// Only posts with published !== false are included, newest first.
//
// Output: one Markdown file per published post under src/content/blog/, with
//         YAML frontmatter matching the schema in src/content.config.ts.
//         Base64 cover and inline images are written to public/blog-covers and
//         public/blog-images, and the data URLs are replaced with static paths.
//
// This is the bridge between the WorkBuddy cloud DB ("官网博客" app) and the
// static Astro site. After running, commit + push so the deploy pipeline
// rebuilds lunaaastudio.com.
//
// Usage:
//   node scripts/sync-blog.mjs < posts.json
//   node scripts/sync-blog.mjs posts.json

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, "src", "content", "blog");
const COVER_DIR = join(ROOT, "public", "blog-covers");
const IMG_DIR = join(ROOT, "public", "blog-images");

/** Serialize a value as a YAML double-quoted scalar. */
function yamlString(value) {
  return JSON.stringify(String(value ?? ""));
}

/** Decode a base64 data URL into a static file, returning its public path. */
function persistImage(dataUrl, dir, filename) {
  const match = String(dataUrl).match(/^data:image\/(png|jpeg|jpg|gif|webp);base64,(.+)$/s);
  if (!match) return dataUrl;
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, filename + "." + ext), Buffer.from(match[2], "base64"));
  return "/" + dir.split(/[\\/]/).pop() + "/" + filename + "." + ext;
}

/** The cover for a post: a data URL is written to disk, a URL is kept as-is. */
function persistCover(slug, cover) {
  if (!cover) return "";
  if (!String(cover).startsWith("data:")) return cover;
  return persistImage(cover, COVER_DIR, slug);
}

/**
 * Replace base64 images inside the body with static files under
 * public/blog-images/<slug>-<n>.<ext>.
 */
function persistInlineImages(slug, content) {
  if (!content) return content;
  let n = 0;
  const asDataUrl = (value) => String(value).match(/^data:(image\/(?:png|jpeg|jpg|gif|webp));base64,([A-Za-z0-9+/=]+)/);

  // Markdown image syntax: ![alt](data:image/...)
  content = content.replace(/(!\[[^\]]*\]\()data:(image\/(?:png|jpeg|jpg|gif|webp));base64,([A-Za-z0-9+/=]+)(\))/g, (match, pre, mime, base64, post) => {
    n += 1;
    const ext = mime === "jpeg" ? "jpg" : mime;
    const filename = slug + "-" + n + "." + ext;
    mkdirSync(IMG_DIR, { recursive: true });
    writeFileSync(join(IMG_DIR, filename), Buffer.from(base64, "base64"));
    return pre + "/blog-images/" + filename + post;
  });

  // Bare data URLs outside markdown syntax.
  content = content.replace(/data:(image\/(?:png|jpeg|jpg|gif|webp));base64,([A-Za-z0-9+/=]+)/g, (match, mime, base64) => {
    if (asDataUrl(match)) return match;
    n += 1;
    const ext = mime === "jpeg" ? "jpg" : mime;
    const filename = slug + "-" + n + "." + ext;
    mkdirSync(IMG_DIR, { recursive: true });
    writeFileSync(join(IMG_DIR, filename), Buffer.from(base64, "base64"));
    return "/blog-images/" + filename;
  });

  return content;
}

function readPosts() {
  const raw = process.argv[2] ? readFileSync(process.argv[2], "utf8") : readFileSync(0, "utf8");
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : data.data || data.rows || [];
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function dateLabel(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return String(date.getDate()).padStart(2, "0") + " " + months[date.getMonth()] + " " + date.getFullYear();
}

const posts = readPosts()
  .filter((post) => post.published !== false)
  .sort((a, b) => new Date(b.created_at || b.date) - new Date(a.created_at || a.date))
  .map((post) => {
    const slug = post.slug || slugify(post.title);
    return {
      slug,
      title: post.title || "Untitled",
      excerpt: post.excerpt || "",
      content: persistInlineImages(slug, post.content || ""),
      coverImage: persistCover(slug, post.cover_image || ""),
      date: String(post.created_at || post.date || "").slice(0, 10),
      dateLabel: dateLabel(post.created_at || post.date),
    };
  });

mkdirSync(OUT_DIR, { recursive: true });

const written = new Set();
for (const post of posts) {
  written.add(post.slug + ".md");
  const frontmatter = [
    "---",
    "title: " + yamlString(post.title),
    "excerpt: " + yamlString(post.excerpt),
    "date: " + yamlString(post.date),
    post.coverImage ? "coverImage: " + yamlString(post.coverImage) : null,
    "published: true",
    post.dateLabel ? "dateLabel: " + yamlString(post.dateLabel) : null,
    "---",
  ]
    .filter(Boolean)
    .join("\n");

  writeFileSync(join(OUT_DIR, post.slug + ".md"), frontmatter + "\n\n" + post.content.trim() + "\n", "utf8");
}

// Drop posts that are no longer published.
if (existsSync(OUT_DIR)) {
  for (const file of readdirSync(OUT_DIR)) {
    if (file.endsWith(".md") && !written.has(file)) {
      rmSync(join(OUT_DIR, file), { force: true });
      console.log("Removed stale post: " + file);
    }
  }
}

console.log("Wrote " + posts.length + " post(s) to " + OUT_DIR);
