# AIUNITES SEO Digest — November 28, 2026

> Data is fresh: `seo-report.json` (Nov 28 07:02) and `gsc-stats.json` (Nov 28 07:00, range Oct 31 – Nov 28). `seo-fix.log` last ran Sep 27 (no new fixer changes). Today's weekly auto-publish already ran before this digest, so a separate publish has been queued for this run's edits.

## Summary

- Sites with GSC traction (impressions > 0): **16** of 18
- Sites with 0 impressions: **2** (bizstry.com, bodspas.com)
- Sites with clicks: **5** (aizines 41, inthisworld 27, voicestry 8, gameatica 1, aiyhwh 1). Gameatica got its first click.
- Files edited this run: **2** (erpise-site/index.html, cosmostheopera-site/index.html); auto-publish queued in script-runner.ps1

## Top Opportunities This Week

1. **cosmostheopera.com (14 impr, 0 clicks, pos 12.6, "cosmic opera")**: on the edge of page 1. The title said "Cosmic Trance Opera", which splits the exact phrase. Retitled to "A Cosmic Opera of Trance…" and put "cosmic opera" in the description. Expected impact: a small relevance lift that could push it onto page 1, plus a better snippet match. 2 THIN_CONTENT pages remain on the site.
2. **inthisworld.com (174 impr, 27 clicks, pos 5.0)**: position improved from 7.8 to 5.0, but 27 of 35 pages are THIN_CONTENT and 18 lack schema and GA4. Expanding the room and game pages is still the best way to keep page 1 and widen beyond the brand query.
3. **voicestry.com (57 impr, 8 clicks, pos 16.3, "voice resonance analyzer")**: position recovered sharply (35.7 → 16.3) while impressions fell (128 → 57). It's a quick-win candidate: a dedicated "Voice Resonance Analyzer" page or section would match the query that's driving it.
4. **aibyjob.com (39 impr, 0 clicks, pos 21.5)**: last week's "AI Agent Templates for Business" retitle is working on visibility (impressions 18 → 39, position 30.8 → 21.5). Clicks need page 2 → page 1. Fix the MULTI_H1 on index.html and expand the 4 thin template pages.
5. **erpise.com (6 impr, 0 clicks, pos 26.2, query "erpise")**: the site ranks 26th for its own brand name, probably because the old title led with "Continuing Ed ERP Systems" and the H1 says "Enterprise Systems", so Google may be reading the brand as a typo. Retitled brand-first. Expected impact: brand query should move to top 3 within a couple of weeks.

## Changes Made

**erpise-site/index.html** (erpise.com, query "erpise")
- Title, old: `Continuing Ed ERP Systems & SIS Consulting | ERPise` (51)
- Title, new: `ERPise — ERP & SIS Consulting for Continuing & Higher Ed` (56)
- Desc, old: `ERP consulting for continuing education and higher ed — Banner, Jenzabar, SIS, SQL reporting, and IPEDS compliance. Modernize your student data systems.`
- Desc, new: `ERPise is ERP and SIS consulting for continuing education and higher ed: Banner, Jenzabar, SQL reporting and IPEDS compliance. Modernize your data.` (147)

**cosmostheopera-site/index.html** (cosmostheopera.com, query "cosmic opera")
- Title, old: `COSMOS the OPERA — A Cosmic Trance Opera in Space &amp; Sound`
- Title, new: `COSMOS the OPERA — A Cosmic Opera of Trance, Space &amp; Sound` (58)
- Desc, old: `Experience COSMOS the OPERA — a trance opera where the Sun, Twin, Light and Universe sing across space and time. Watch, listen, and explore the cosmos.`
- Desc, new: `COSMOS the OPERA is a cosmic opera in trance music: the Sun, Twin, Light and Universe sing across space and time. Watch, listen and explore the cosmos.` (151)

Only `<title>` and `meta description` were changed. og:/twitter: tags were left as they were (cosmostheopera's og/twitter still carry the old copy; sync them if you want social cards to match).

**scripts/script-runner.ps1**: added an active `auto-publish.ps1` entry at the top of the one-shot queue (it auto-comments itself after running).

**Not edited (category A, reviewed):** aibyjob and aitsql were retitled last week and are trending up (aitsql 17 → 25 impr, pos 66.8 → 62.5); give them another week before touching. videobate ("nirvana fallacy") is a single-fallacy query that needs its own page, not a homepage rewrite. erpize's top query is a long-tail "best education ERP suites for mid-size colleges" question that fits compare.html, not the homepage (see flags).

**Category B:** no site with traction has WRONG_CANONICAL or NO_DESC on its homepage (the only NO_DESC is aiunites' Google verification file). THIN_CONTENT persists on gameatica (50/52), inthisworld (27/35), aiunites (8, including `acp*.html` at ~4 words), redomy (7), aibyjob (4), videobate (3), cosmostheopera (2), bodspas (2) and uptownit (homepage).

**Category C (pos 6–15):** inthisworld (5.0, now just above the band), cloudsion (8, "cloudsing", 1 impr), cosmostheopera (12.6, edited), uptownit (13.5, 2 impr), furnishthings (14, "furnishing", 2 impr). Only cosmostheopera has meaningful volume; the rest have too few impressions to act on.

## Flags for Manual Review

1. **videobate.com, "nirvana fallacy"** (19 impr, pos 34.8, second week running): write a dedicated `nirvana-fallacy.html` (300+ words, examples) or a set of per-fallacy pages. `fallacies.html` only covers it in a list.
2. **erpize.com** (44 impr, pos 45.9): the top query asks for the best ERP suites for mid-size colleges with 3,000+ students. compare.html should get real comparison content (vendors, fit by college size, migration risk) in place of the `#` placeholders.
3. **gameatica.com, "best browser games"** (64 impr, pos 25.3): a "Best Browser Games" roundup page that links to each game would target this query directly. The homepage title is game-list focused, which is fine for now.
4. **uptownit.com**: top query is again the "deploy a Claude Code app with a custom domain" question. Repositioning toward app deployment (or cross-linking to cloudsion.com, which is about publishing sites) is a business call.
5. **aiunites-site `acp.html` / `acp-builder.html`**: still no title and ~4 words. Build them out or noindex them. seo-fix.ps1 hasn't run since Sep 27.
6. **bizstry / bodspas**: still 0 impressions. They need internal links from indexed network sites (inthisworld, aizines) and URL inspection requests in Search Console.

## Next Week Focus

Write the thin-content expansion for inthisworld.com's room and game pages while it sits at position 5, and check whether the erpise brand-first title fixes its position for "erpise".
