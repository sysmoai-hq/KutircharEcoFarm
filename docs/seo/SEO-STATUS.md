# Kutirchar EcoFarm (কুটিরচর ইকোফার্ম): SEO status

Baseline date: 2026-12-04. Update monthly.

## সংক্ষেপে (বাংলা)

- **সাইট এখনো লাইভ নয়।** kutircharecofarm.com-এর DNS আছে (Squarespace নেমসার্ভার, একটি A রেকর্ড), কিন্তু HTTP/HTTPS কোনো উত্তর দেয় না (২০ সেকেন্ডে টাইমআউট)। kutircharecofarm.bd আর kutircharecofarm.com.bd-এর DNS-ই পাওয়া যায়নি। সাইট লাইভ করা (ডিপ্লয়/DNS) ইমনের সিদ্ধান্ত।
- অনলাইনে ব্র্যান্ডের কোনো উপস্থিতি নেই: নামে কোনো ওয়েবসাইট, ফেসবুক পেজ বা খবর পাওয়া যায়নি।
- তবে GitHub Pages-এ একটি পুরনো কপি (অন্য রিপো থেকে) খোলা আছে, যেখানে এখনো "Smart Cattle" আর "Dairy" লেখা এবং গুগলে ইনডেক্স হওয়ার অনুমতি আছে। এটা বন্ধ বা noindex করা দরকার।
- বাংলা সার্চের ডেটা খুব কম: Semrush-এ ২৯টি বাংলা কীওয়ার্ডের ১৮টিতে কোনো ডেটা নেই। ইংরেজি/বাংলিশে চাহিদা আছে: goat farming ২,৪০০, black bengal goat ৭২০, biogas ৪৮০, silage ৩৯০, napier grass ৩৯০।
- এই পাসে তিনটি PR: (১) এই ডকুমেন্ট, (২) বাংলা সাইটে ১৫৪টি প্লেসহোল্ডার লেখা ঠিক করা, (৩) প্রতিটি পেজের আলাদা বাংলা টাইটেল/ডেসক্রিপশন/ক্যানোনিকাল, স্কিমা ও সাইটম্যাপ ঠিক করা।
- পূর্বাভাস (সাইট লাইভ হওয়ার পর থেকে): ৩ মাসে মাসে ২০–১৫০, ৬ মাসে ১৫০–৮০০, ১২ মাসে ৮০০–৪,০০০ অর্গানিক ভিজিট, যদি মাসে ২–৪টি সূত্রসহ বাংলা গাইড প্রকাশ হয়। মাসে ১ লাখ ভিজিট একটি খামারের সাইটের জন্য বহু বছরের লক্ষ্য; নিচে হিসাব আছে।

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
| 3 months | 20–150 | Brand searches, Kamarkhanda/Sirajganj local searches, first 4–8 guides indexing |
| 6 months | 150–800 | Bangla goat-farming and silage/Napier guides on page 1–2 (few Bangladeshi farm sites compete; government portals and news dominate) |
| 12 months | 800–4,000 | 25–40 guides, a Google Business Profile once there is a visitable site, a few links from local news / NGO / partner sites |

If no guides are published, expect brand-only traffic (under 100 a month): the farm's own service pages target almost no search demand today.

## What 100,000 organic visits a month would take

- At a 10–15% average click-through rate, 100k visits needs top-3 rankings across roughly **0.7–1 million monthly searches**.
- The whole relevant demand found in Semrush's Bangladesh database is small: the biggest relevant terms are 2,400 (goat farming), 720 (black bengal goat), 590 (boer goat), 480 (biogas). Most Bangla-script terms show no data (Semrush under-reports Bangla, so real demand is higher, but not 100x higher).
- Reaching 100k would mean becoming *the* Bangla reference for livestock and farm practice: **several hundred** sourced guides covering goats, cattle feed, fodder, poultry-adjacent topics, biogas and farm finance, video content, DR 40+ from news/NGO/government links, over **3+ years**. That is a publishing business, not a farm website.
- Honest goal for 2027: be #1 for the brand and for "Kamarkhanda/Sirajganj goat farm" type local searches, and own a few Bangla how-to topics where government portals are the only competition.

## Open PRs from this pass (base `main`; none merged or deployed)

1. Docs (this folder).
2. Bangla copy: 154 placeholder strings on the Bangla-default site replaced with real translations; wrong "Sreemangal" location fixed.
3. SEO foundations: per-route Bangla titles/descriptions/canonicals in static HTML, runtime sync, clean Organization/WebSite schema, no fake telephone, sitemap without broken /en/ links.

Semrush: 860 units used for this site (cap 1,500), logged in the sprint budget file.
