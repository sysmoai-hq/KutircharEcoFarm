# Kutirchar EcoFarm (কুটিরচর ইকোফার্ম): SEO status

Baseline date: 2026-12-04. Update monthly.

## সংক্ষেপে (বাংলা)

- **সাইট এখনো লাইভ নয়।** kutircharecofarm.com-এর DNS আছে (Squarespace নেমসার্ভার, একটি A রেকর্ড), কিন্তু HTTP/HTTPS কোনো উত্তর দেয় না (২০ সেকেন্ডে টাইমআউট)। kutircharecofarm.bd আর kutircharecofarm.com.bd-এর DNS-ই পাওয়া যায়নি। সাইট লাইভ করা (ডিপ্লয়/DNS) ইমনের সিদ্ধান্ত।
- অনলাইনে ব্র্যান্ডের কোনো উপস্থিতি নেই: নামে কোনো ওয়েবসাইট, ফেসবুক পেজ বা খবর পাওয়া যায়নি।
- তবে GitHub Pages-এ একটি পুরনো কপি (অন্য রিপো থেকে) খোলা আছে, যেখানে এখনো "Smart Cattle" আর "Dairy" লেখা এবং গুগলে ইনডেক্স হওয়ার অনুমতি আছে। এটা বন্ধ বা noindex করা দরকার।
- বাংলা সার্চের ডেটা খুব কম: Semrush-এ বাংলা লিপির কীওয়ার্ডগুলোর মধ্যে মাত্র ২টিতে ভলিউম পাওয়া গেছে (খামার ৩০, সিরাজগঞ্জ ১০); বাকিগুলো শূন্য বা ডেটা নেই। ইংরেজি/বাংলিশে চাহিদা আছে: goat farming ২,৪০০, agro farm ১,৩০০, black bengal goat ৭২০, biogas ৪৮০, silage ৩৯০, napier grass ৩৯০।
- এই পাসে তিনটি PR: (১) এই ডকুমেন্ট, (২) বাংলা কপি: ১৫৩টি প্লেসহোল্ডার লেখা ও আধা-ইংরেজি লেখা ঠিক করা, (৩) SEO ভিত্তি: প্রতিটি পেজের আলাদা বাংলা টাইটেল/ডেসক্রিপশন/ক্যানোনিকাল, স্কিমা ও সাইটম্যাপ।
- পূর্বাভাস (সাইট লাইভ হওয়ার পর থেকে): ৩ মাসে মাসে ২০–১০০, ৬ মাসে ১০০–৫০০, ১২ মাসে ৪০০–১,৫০০ অর্গানিক ভিজিট, যদি মাসে ২–৪টি সূত্রসহ বাংলা গাইড প্রকাশ হয়। মাসে ১ লাখ ভিজিট একটি খামারের সাইটের জন্য বহু বছরের লক্ষ্য; নিচে হিসাব আছে।

## Baseline (measured 2026-12-04)

| Check | Result |
|---|---|
| kutircharecofarm.com | DNS resolves (Squarespace nameservers, one A record) but HTTP and HTTPS time out: **not live** |
| kutircharecofarm.bd, kutircharecofarm.com.bd | DNS does not resolve |
| Old GitHub Pages copy (another repo, `Kutirchar-EcoFarm`) | HTTP 200, `index, follow`, no canonical tag, old "Smart Cattle / Dairy" copy |
| Repo deploy | Automatic deploy is on hold; CI only typechecks and builds |
| Brand search ("Kutirchar EcoFarm", "কুটিরচর ইকোফার্ম") | No pages about the farm anywhere (web search; Semrush: no data) |
| Search Console / Analytics | Not set up (site not live) |
| Pages in the app | 12 routes (11 public + brand guide), client-rendered React SPA, Bangla by default |

## Realistic forecast (from the day the site goes live)

Assumes: the two code PRs from this pass are merged, the site is deployed on kutircharecofarm.com, Search Console is verified, the GitHub Pages copy is removed or set to `noindex`, and 2–4 sourced Bangla guides are published per month (see SEO-BACKLOG.md).

| Horizon | Organic visits / month | Main drivers |
|---|---|---|
| 3 months | 20–100 | Brand searches, Kamarkhanda/Sirajganj local searches, first 4–8 guides indexing |
| 6 months | 100–500 | Bangla goat-farming and silage/Napier guides on page 1–2 (few Bangladeshi farm sites compete; government portals and news dominate) |
| 12 months | 400–1,500 | 25–40 guides, a few links from local news / NGO / partner sites |

How the 12-month range is built: the relevant demand measured in KEYWORD-MAP.csv is about 10,400 searches a month (all rows except the place name "sirajganj"). A new site with low authority realistically earns 5–15% of that in its first year, which gives roughly 500–1,500. Bangla-script demand is under-reported by Semrush, so the real figure may be somewhat higher, but nothing above 1,500 should be planned on until Search Console shows it.

If no guides are published, expect brand-only traffic (under 100 a month): the farm's own service pages target almost no search demand today.

## What 100,000 organic visits a month would take

- At a 10–15% average click-through rate, 100k visits needs top-3 rankings across roughly **0.7–1 million monthly searches**.
- The relevant demand found in Semrush's Bangladesh database is small: the biggest terms are goat farming / goat farm (2,400 each), agro farm (1,300), black bengal goat (720), boer goat (590) and biogas (480). Most Bangla-script terms show no data (Semrush under-reports Bangla, so real demand is higher, but not 100x higher).
- Reaching 100k would mean becoming *the* Bangla reference for livestock and farm practice: **several hundred** sourced guides covering goats, cattle feed, fodder, poultry-adjacent topics, biogas and farm finance, video content, DR 40+ from news/NGO/government links, over **3+ years**. That is a publishing business, not a farm website.
- Honest goal for 2027: be #1 for the brand and for "Kamarkhanda/Sirajganj goat farm" type local searches, and own a few Bangla how-to topics where government portals are the only competition.

## Pull requests from this pass (base `main`; none merged or deployed)

1. `seo/docs-20261204`: this folder.
2. `seo/bangla-copy-20261204`: 153 placeholder strings on the Bangla-default site replaced with real translations, remaining half-English strings translated, wrong "Sreemangal" location fixed, duplicated and placeholder sections on /project removed from view.
3. `seo/foundations-20261204`: per-route Bangla titles/descriptions/canonicals in static HTML, runtime sync, clean Organization/WebSite schema, no fake telephone, sitemap without broken /en/ links.
