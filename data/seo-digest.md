# AIUNITES SEO Digest — December 12, 2026

> Data is fresh: `seo-report.json` (Dec 12 07:01, 375 issues) and `gsc-stats.json` (Dec 12 07:00, range Nov 14 – Dec 12). `seo-fix.log` last ran Sep 27, so the fixer made no new changes. Today's weekly auto-publish was already queued separately; a second publish has been queued for this run's two edits.

## Summary

- Sites with GSC traction (impressions > 0): **17** of 18
- Sites with 0 impressions: **1** (bodspas.com)
- Sites with clicks: **5** (inthisworld 60, aizines 32, voicestry 19, gameatica 3, videobate 2). Network total: **116 clicks**, up from 104 last week.
- Files edited this run: **2** (erpise-site/index.html, furnishthings-site/index.html); auto-publish queued in script-runner.ps1

## Top Opportunities This Week

1. **voicestry.com (318 impr, 19 clicks, pos 9.4, top query "pitch trainer")**: still the fastest-growing site (219 → 318 impressions) and now on page 1. The top query moved from "voice resonance analyzer" to "pitch trainer". The homepage title already includes "Pitch Trainer", but the dedicated `pitch-trainer.html` is titled just "Pitch Trainer — Practice Pitch Accuracy | VoiceStry" (42 chars). Expanding that title toward "Free Online Pitch Trainer — Practice Singing in Tune | VoiceStry" and giving the page more explanatory text should consolidate the query onto one strong URL. Expected impact: top-5 position for "pitch trainer" and the biggest click gain available in the network.
2. **inthisworld.com (338 impr, 60 clicks, pos 6.8)**: the network's top click source, and its position improved this week (8.4 → 6.8). 25 of 42 pages are still THIN_CONTENT and 23 lack schema and GA4. Building out the room and game pages is what holds page 1 as the site ranks for broader queries.
3. **erpise.com (24 impr, 0 clicks, pos 34, "continuing ed erp solutions")**: impressions nearly doubled again (13 → 24), and the query now names the site's niche directly. The title didn't use "solutions", and the `meta name="title"`, og and twitter tags were out of sync with each other. Retitled and rewrote the description around the query (see Changes Made). Expected impact: better query match and a consistent snippet. Position 34 still needs content depth to reach page 1.
4. **aibyjob.com (55 impr, 0 clicks, pos 49.1, "ai agent brief template")**: same query as last week, and position slipped again (35.6 → 49.1). No page on the site is a brief template, so copy tweaks can't fix this. Building the page (see flags) is the fix.
5. **furnishthings.com (13 impr, 0 clicks, pos 10.2, "furnishing")**: a page-1-edge position for a generic query, but the title said only "Quality Furniture" and the twitter/og descriptions were truncated stubs. Retitled around "Home Furnishings" (see Changes Made). Low volume, so expected impact is modest, but this is a quick win.

## Changes Made

**erpise-site/index.html** (erpise.com, query "continuing ed erp solutions")
- Title, old: `ERPise — ERP & SIS Consulting for Continuing & Higher Ed` (56)
- Title, new: `Continuing Ed ERP Solutions & SIS Consulting | ERPise` (53)
- Desc, old: `ERPise is ERP and SIS consulting for continuing education and higher ed: Banner, Jenzabar, SQL reporting and IPEDS compliance. Modernize your data.`
- Desc, new: `Continuing ed ERP solutions from ERPise: Banner and Jenzabar consulting, SQL reporting and IPEDS compliance, so your college runs on clean, reliable data.` (154)
- `meta name="title"` (was "Continuing Ed ERP Systems & SIS Consulting | ERPise"), og:title/og:description and twitter:title/twitter:description (were the older "…for Higher Education" copy) synced to the new copy. JSON-LD and H1 left alone.

**furnishthings-site/index.html** (furnishthings.com, query "furnishing")
- Title, old: `FurnishThings - Quality Furniture for Modern Living` (51)
- Title, new: `Home Furnishings & Furniture for Every Room | FurnishThings` (59)
- Desc, old: `Discover beautiful furniture for every room. Sofas, beds, dining sets, and home décor at competitive prices. Free delivery on orders over $500.`
- Desc, new: `Shop home furnishings for every room: sofas, beds, dining sets and décor at fair prices, with easy financing and free delivery on orders over $500.` (147). Offers (financing, $500 free delivery) are taken from the page's existing copy.
- `meta name="title"`, og and twitter title/description synced. JSON-LD and H1 left alone.

**scripts/script-runner.ps1**: added an active `auto-publish.ps1` entry at the top of the one-shot queue (it comments itself out after running).

Note: viewed from the Linux side, `git diff` on furnishthings shows every line changed because of CRLF/LF line endings already in the working tree. The real change is 7 lines (`git diff --ignore-cr-at-eol`). Git on Windows should show just those 7.

**Not edited (category A, reviewed):**
- **aitsql.com** (33 impr, pos 55.7, "ai sql server optimisation"): the title "AI SQL Optimizer & Query Tool for SQL Server" already matches (Google treats optimisation/optimization as the same). At page 6 this is a ranking problem, not a copy problem.
- **erpize.com** (28 impr, pos 21.2): the top query is still the Dutch "alternatieven voor oracle peoplesoft voor universiteit" long-tail. Rewriting the English homepage won't help (see flags).
- **cosmostheopera.com** (15 impr, pos 11.9, "cosmic opera"): the title already leads with the query, retitled two weeks ago. Stable. Leave it.
- **redomy.com** (13 impr, pos 19.6, "redemy"): a misspelling or a different brand. Not worth targeting.
- **uptownit.com** (10 impr, pos 26.7): retitled last week; impressions up 8 → 10. Give it time.
- **aiunites.com** (9 impr, "gym"): an off-topic query. Leave it.
- **cloudsion.com** (8 impr, pos 7.2, "cloudion"): a misspelling or a different brand. The homepage title is SHORT_TITLE, though: see flags.

**Category B:** no site with traction has WRONG_CANONICAL or NO_DESC on its homepage. The only NO_DESC issues are aiunites' Google verification file and one inthisworld page. THIN_CONTENT persists on gameatica (50/52), inthisworld (25/42), aiunites (8, including `acp*.html` at ~4 words), redomy (7), aibyjob (4), videobate (3), cosmostheopera (2), bodspas (2) and the uptownit homepage.

**Category C (pos 6–15):** inthisworld (6.8), cloudsion (7.2, brand typo), voicestry (9.4: the priority), furnishthings (10.2, edited), cosmostheopera (11.9).

## Flags for Manual Review

1. **voicestry.com `pitch-trainer.html`**: expand the title and description and add 300+ words (how to use it, what pitch accuracy means, exercises). Link to it from the homepage with "pitch trainer" anchor text. Last week's `voice-analyzer.html` retitle (LONG_TITLE, 60+ chars) is also still open.
2. **aibyjob.com, "ai agent brief template"**: build `agents/templates/agent-brief-template.html` (what an agent brief is, a fill-in template, a worked example). The homepage MULTI_H1 is also still open. Position has fallen two weeks running.
3. **erpize.com `compare.html`**: give it real PeopleSoft-alternatives content (cloud ERP options for universities, fit by institution size). A short Dutch-language summary section could capture the query that keeps appearing.
4. **gameatica.com, "best browser games"** (94 impr, pos 27.1): a "Best Browser Games" roundup page linking to each game would target this directly. 50 of 52 pages are thin.
5. **videobate.com**: position for its own brand ("videobate") is 42.8. Check in Search Console which URL ranks for the brand and request indexing of the homepage.
6. **cloudsion.com**: SHORT_TITLE on the homepage, and it sits at pos 7.2. A fuller title (e.g. "Cloudsion — Free Website Hosting, Publish Your Site Instantly") could pick up hosting queries. Not edited because the current query is a typo, not a real target.
7. **aiunites-site `acp.html` / `acp-builder.html`**: still no title and ~4 words. Build them out or noindex them. seo-fix.ps1 hasn't run since Sep 27; consider re-queuing it.
8. **bodspas.com**: still the only site at 0 impressions. Needs internal links from indexed network sites and a URL inspection request in Search Console.

## Next Week Focus

Build out voicestry's `pitch-trainer.html` around "pitch trainer": it's the network's top query by impressions growth, already on page 1, and one strong dedicated page could make VoiceStry the second-biggest click source.
