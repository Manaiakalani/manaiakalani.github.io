// Local smoke tests for the static export. These read the files produced by
// `npm run build` (out/) and never touch the production site, so they are safe
// to run in CI and offline.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const OUT_DIR = join(ROOT, "out");

const PAGES = {
  home: "index.html",
  projects: join("projects", "index.html"),
  about: join("about", "index.html"),
  notFound: "404.html",
};

function readPage(relativePath) {
  const file = join(OUT_DIR, relativePath);
  assert.ok(
    existsSync(file),
    `Missing build output: out/${relativePath}. Run "npm run build" before "npm test".`
  );
  // React inserts `<!-- -->` separators between text nodes in the static
  // export; strip comments (repeatedly, so nested comment fragments cannot
  // survive a single pass) so assertions can match rendered copy.
  let html = readFileSync(file, "utf8");
  let previous;
  do {
    previous = html;
    html = html.replaceAll(/<!--[\s\S]*?-->/g, "");
  } while (html !== previous);
  return html;
}

test("static export contains all pages", () => {
  for (const [name, relativePath] of Object.entries(PAGES)) {
    const file = join(OUT_DIR, relativePath);
    assert.ok(
      existsSync(file),
      `Missing ${name} page at out/${relativePath}. Run "npm run build" first.`
    );
    assert.ok(statSync(file).size > 0, `${name} page is empty`);
  }
});

test("home page exports the hero and primary navigation", () => {
  const html = readPage(PAGES.home);
  assert.match(html, /MANAIAKALANI/);
  assert.match(html, /Microsoft Intune/);
  assert.match(html, /href="\/projects\/"/);
  assert.match(html, /href="\/about\/"/);
});

test("projects page lists featured projects", () => {
  const html = readPage(PAGES.projects);
  assert.match(html, /<h1[^>]*>\s*Projects\s*<\/h1>/);
  assert.match(html, /borderlands-loot-hub/);
  assert.match(html, /destiny-code-finder/);
  assert.match(html, /All \(\d+\)/);
});

test("about page exports bio, timeline, and tech stack", () => {
  const html = readPage(PAGES.about);
  assert.match(html, /<h1[^>]*>\s*About\s*<\/h1>/);
  assert.match(html, /Microsoft Intune/);
  assert.match(html, /Career Timeline/);
  assert.match(html, /Tech Stack/);
});

test("internal links and assets resolve inside the static export", () => {
  const missing = [];

  for (const relativePath of Object.values(PAGES)) {
    const html = readPage(relativePath);
    const urls = new Set();
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      urls.add(match[1].replaceAll("&amp;", "&"));
    }

    for (const rawUrl of urls) {
      if (
        !rawUrl.startsWith("/") ||
        rawUrl.startsWith("//") ||
        rawUrl.startsWith("/_next/image")
      ) {
        continue;
      }
      const pathname = rawUrl.split(/[?#]/)[0];
      if (!pathname) continue;

      const candidates = pathname.endsWith("/")
        ? [join(OUT_DIR, pathname, "index.html")]
        : [join(OUT_DIR, pathname), join(OUT_DIR, pathname, "index.html")];

      if (!candidates.some((candidate) => existsSync(candidate))) {
        missing.push(`${relativePath} -> ${rawUrl}`);
      }
    }
  }

  assert.deepEqual(missing, [], `Broken internal references:\n${missing.join("\n")}`);
});
