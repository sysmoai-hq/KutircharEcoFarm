# Kutirchar EcoFarm: SEO audit

Date: 2026-12-04. Audited commit `07c114c` (`main`). Severity: P0 = blocks indexing or breaks trust, P1 = important, P2 = polish.

"Bangla copy PR" = branch `seo/bangla-copy-20261204`; "foundations PR" = branch `seo/foundations-20261204`.

## 1. Availability and hosting

| # | Finding | Severity |
|---|---|---|
| 1.1 | No live site. kutircharecofarm.com resolves but does not answer HTTP/HTTPS; the .bd domains do not resolve. Going live (deploy, DNS) is Emon's decision. | P0 |
| 1.2 | An old copy on GitHub Pages (repo `Kutirchar-EcoFarm`) is public, `index, follow`, has no canonical tag and still says "Smart Cattle" / "Dairy". Once the real site is live this competes with it and shows outdated claims. Unpublish it or add `noindex` + canonical to kutircharecofarm.com. | P1 |
| 1.3 | `public/404.html` is a GitHub Pages SPA hack (JavaScript redirect to `/`). On a static host, any URL without its own HTML file would return 404 and then redirect: bad for crawlers. (The foundations PR writes real HTML for every route, which removes the problem for known URLs.) | P1 |
| 1.4 | The per-route files from the foundations PR (`dist/project.html` etc.) need a host that serves `/project` from `project.html`. Cloudflare Pages and GitHub Pages do this; check it again if another host is chosen. | Note |

## 2. Technical SEO (SPA)

| # | Finding | Severity |
|---|---|---|
| 2.1 | Every route served the same `index.html`: same title and description everywhere, and `canonical` pointed every page at `/`, which tells Google all pages are duplicates of the homepage. (Fixed in the foundations PR: static per-route heads + runtime sync.) | P0 |
| 2.2 | `hreflang="en"` pointed at `/en/`, which does not exist (language is a localStorage switch, not a URL). (Fixed: removed.) English content is therefore not separately indexable. If English search matters, add real `/en/...` routes later. | P1 |
| 2.3 | JSON-LD "Farm" block had `"telephone": "+880"`, a fake/incomplete value against the brand's no-fake-data rule; two unconnected entity blocks. (Fixed: one Organization + WebSite graph, no telephone.) | P1 |
| 2.4 | `og:image` was the favicon. (Fixed: 1200×1200 brand seal.) `og:locale` stays `bn_BD` when a visitor switches to English; harmless because social crawlers read the static Bangla head. | P2 |
| 2.5 | Brand guide page was indexable. (Fixed: noindex.) Unknown routes now get `noindex` at runtime. | P2 |
| 2.6 | Body content is still client-rendered. Google renders JS, but full prerendering (e.g. a static render step) would make content visible to all crawlers and AI tools. | P1 (later) |

## 3. Content and language

| # | Finding | Severity |
|---|---|---|
| 3.1 | Bangla is the default language, yet 153 strings in `bn.json` were placeholders ("শিরোনাম", "বিস্তারিত বর্ণনা", "প্রয়োজনীয়তা", "তথ্য", "অ্যাকশন নিন") and more were half English. Visitors and Google would see placeholder text on most pages. (Fixed in the Bangla copy PR.) | P0 |
| 3.2 | Homepage title/description said "Smart Cattle" and "Dairy" although `brand.ts` and the FAQ are goat-first and dairy is not offered. (Fixed in the foundations PR.) Same outdated wording remains in README and in parts of the Ecosystem page. | P0 / P2 |
| 3.3 | `en.json` placed the farm in "শ্রীমঙ্গল জেলা" (Sreemangal is in Moulvibazar). (Fixed in the Bangla copy PR.) | P1 |
| 3.4 | On /project, `whatIsDesc1` and `whatIsDesc2` were the same paragraph, and four "Bangladesh context" sections (dairy, climate, community, food security) had placeholder text in both languages. (The Bangla copy PR reuses the existing "every claim is gated" text and hides the four sections.) They need real copy from Emon before they come back. | P1 |
| 3.5 | No informational content. The farm's own pages target almost no search demand; all realistic organic growth comes from Bangla guides (goat farming, Black Bengal, goat artificial insemination, Napier, silage, biogas, bio-slurry). | P0 for growth |
| 3.6 | Products "Next/Later" (goat nucleus, silage, bio-slurry, training) are not available yet. Dedicated product pages must wait until each gate passes, or they become claims the farm cannot meet. | Rule |

## 4. Local SEO

- No Google Business Profile, and none should be created until there is a real, visitable place with verified contact details (the brand has no published phone number by design).
- Address in schema is village/union/upazila/district only; no geo-coordinates until verified.
- Once live: Bangla NAP (name/address) must match everywhere it is listed.

## 5. Keyword landscape (summary; full list in KEYWORD-MAP.csv)

- Semrush bd, Bangla script: only 2 keywords showed volume ("খামার" 30, "সিরাজগঞ্জ" 10); 7 were zero and the rest returned no data. Semrush under-reports Bangla, so these are floors, not facts.
- English/Banglish demand: goat farming 2,400 (KD 23), goat farm 2,400, agro farm 1,300, black bengal goat 720, boer goat 590, biogas 480, silage 390, napier grass 390, biogas plant 320, kamarkhanda 260, jamunapari goat 210, goat farm in bangladesh 110.
- Competition: government portals, Indian Bangla portals, news and research papers. No Bangladeshi farm website was found ranking for these terms, which leaves room for sourced Bangla guides.
