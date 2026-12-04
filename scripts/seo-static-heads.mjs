#!/usr/bin/env node
/**
 * Post-build step: give every public route its own static HTML head.
 *
 * The app is a client-rendered SPA, so without this every URL is served the
 * same index.html: one title, one description and a canonical that points
 * every page at the homepage. This writes dist/<route>.html (served at
 * /<route> by Cloudflare Pages and GitHub Pages) with the route's Bangla
 * title, description, canonical, robots and Open Graph tags from
 * src/app/seo-routes.json. The body is unchanged: the SPA still boots.
 *
 * Bangla is used because it is the site's default language (crawlers never
 * set the localStorage language switch).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const seo = JSON.parse(readFileSync(join(root, "src/app/seo-routes.json"), "utf8"));
const indexPath = join(dist, "index.html");

if (!existsSync(indexPath)) {
  console.error("seo-static-heads: dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const template = readFileSync(indexPath, "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replaces exactly one match of `re`; fails the build if the tag is missing or duplicated. */
function replaceOnce(html, re, value, label) {
  const matches = html.match(new RegExp(re.source, "g")) || [];
  if (matches.length !== 1) throw new Error(`seo-static-heads: expected 1 ${label}, found ${matches.length}`);
  return html.replace(re, () => value); // function form: no $-pattern expansion
}

function renderHead(path, route) {
  const m = route.bn;
  const url = `${seo.site}${path === "/" ? "/" : path}`;
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`, "<title>");
  html = replaceOnce(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`, "description");
  html = replaceOnce(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${route.noindex ? "noindex, follow" : "index, follow"}" />`, "robots");
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(m.title)}" />`, "og:title");
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(m.description)}" />`, "og:description");
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(m.title)}" />`, "twitter:title");
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(m.description)}" />`, "twitter:description");
  return html;
}

let written = 0;
for (const [path, route] of Object.entries(seo.routes)) {
  const out = path === "/" ? indexPath : join(dist, `${path.slice(1)}.html`);
  writeFileSync(out, renderHead(path, route));
  written++;
}

// Every indexable route must be in the sitemap, and nothing else.
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1].replace(seo.site, "") || "/");
const indexable = Object.entries(seo.routes).filter(([, r]) => !r.noindex).map(([p]) => p);
const missing = indexable.filter((p) => !locs.includes(p));
const extra = locs.filter((p) => !indexable.includes(p));
if (missing.length || extra.length) {
  console.error(`seo-static-heads: sitemap mismatch. missing: ${missing.join(", ") || "-"}; not indexable: ${extra.join(", ") || "-"}`);
  process.exit(1);
}

console.log(`seo-static-heads: wrote heads for ${written} routes; sitemap matches ${indexable.length} indexable routes.`);
