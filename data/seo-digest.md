# AIUNITES SEO Digest — December 5, 2026

> Data is fresh: `seo-report.json` (Dec 5 07:01) and `gsc-stats.json` (Dec 5 07:00, range Nov 7 – Dec 5). `seo-fix.log` last ran Sep 27 (no new fixer changes). Today's weekly auto-publish already ran before this digest, so a separate publish has been queued for this run's edit.

## Summary

- Sites with GSC traction (impressions > 0): **17** of 18 (bizstry.com got its first impression)
- Sites with 0 impressions: **1** (bodspas.com)
- Sites with clicks: **5** (inthisworld 50, aizines 37, voicestry 15, gameatica 1, videobate 1). Network total: 104 clicks, up from 78.
- Files edited this run: **1** (uptownit-site/index.html); auto-publish queued in script-runner.ps1

## Top Opportunities This Week

1. **voicestry.com (219 impr, 15 clicks, pos 9.8, "voice resonance analyzer")**: the biggest mover. Impressions nearly quadrupled (57 → 219) and position crossed onto page 1 (16.3 → 9.8). No page uses the exact phrase: `voice-analyzer.html` is titled "VRN Live Analyzer — Sing and See Your Resonance in Real Time" (LONG_TITLE). Retitling it to something like `Voice Resonance Analyzer — See Your Resonance Live | VoiceStry` (60) and putting the phrase in its H1 and description is the highest-leverage single edit in the network. Expected impact: top-5 position for the query and a steady click lift. (Not edited automatically: this run only rewrites homepages of zero-click sites. See flags.)
2. **inthisworld.com (248 impr, 50 clicks, pos 8.4)**: clicks nearly doubled (27 → 50), but average position slipped from 5.0 to 8.4 as impressions widened. 24 of 39 pages are still THIN_CONTENT and 22 lack schema/GA4. Expanding the room and game pages is what keeps it on page 1 as it ranks for broader queries.
3. **aibyjob.com (55 impr, 0 clicks, pos 35.6, "ai agent brief template")**: impressions are up (39 → 55) but position fell back (21.5 → 35.6) and the top query moved to "ai agent brief template". No page on the site is a brief template (agents/ has leadfinder, marketing, webbuilder etc.), so a homepage rewrite won't match it. A dedicated "AI agent brief template" page is the fix. MULTI_H1 on index.html and 4 thin pages remain.
4. **uptownit.com (8 impr, 0 clicks, pos 22.3, "business it solutions uptown")**: the title said "Professional IT Services & Support" and never used "business IT solutions". Retitled and rewrote the description around the query (see Changes Made). Expected impact: better relevance and snippet match. The homepage is still THIN_CONTENT (~166 words), which caps how far it can climb.
5. **cosmostheopera.com (14 impr, 0 clicks, pos 11.6, "cosmic opera")**: last week's "cosmic opera" retitle nudged position from 12.6 to 11.6. It's one step from page 1; the 2 thin pages and 6 long titles on the site are the next lever. Leave the homepage copy alone another week.

## Changes Made

**uptownit-site/index.html** (uptownit.com, query "business it solutions uptown")
- Title, old: `UptownIT - Professional IT Services & Support` (45)
- Title, new: `Business IT Solutions & Managed IT Support | UptownIT` (53)
- Desc, old: `Professional IT services for businesses. Managed IT, cybersecurity, cloud solutions, and 24/7 support to keep your business running smoothly.`
- Desc, new: `Business IT solutions from UptownIT: managed IT, cybersecurity, cloud services and 24/7 support, so your team spends less time on tech and more on growth.` (154)
- `meta name="title"`, og:title/og:description and twitter:title/twitter:description were synced to the new copy. The JSON-LD schema description was left as it was.

**scripts/script-runner.ps1**: added an active `auto-publish.ps1` entry at the top of the one-shot queue (it auto-comments itself after running).

**Not edited (category A, reviewed):**
- **aitsql.com** (31 impr, pos 63.4, "ai sql optimizer"): the title and description already lead with "AI SQL Optimizer". Copy matches the query; the problem is ranking (page 7), which needs content depth and links, not a rewrite.
- **erpise.com** (13 impr, pos 31.3): retitled last week; impressions doubled (6 → 13) and the top query moved from the brand name to "education erp consulting", which the current "ERP & SIS Consulting for Continuing & Higher Ed" title already covers. Give it another week.
- **cosmostheopera.com**: retitled last week and improving. Leave it.
- **erpize.com** (14 impr, pos 21): top query is a Dutch long-tail ("alternatieven voor oracle peoplesoft voor universiteit"). Not a homepage-copy problem (see flags). Impressions fell from 44 to 14 as last week's English query dropped out.
- **aiunites.com** (6 impr, pos 5.8, "gym"): an off-topic query, probably a stray match. Rewriting the AI consulting homepage for "gym" would be wrong.

**Category B:** no site with traction has WRONG_CANONICAL or NO_DESC on its homepage (the only NO_DESC is aiunites' Google verification file). THIN_CONTENT persists on gameatica (50/52), inthisworld (24/39), aiunites (8, including `acp*.html` at ~4 words), redomy (7), aibyjob (4), videobate (3), cosmostheopera (2), bodspas (2) and uptownit (homepage).

**Category C (pos 6–15):** voicestry (9.8, 219 impr: the clear priority, see #1), inthisworld (8.4), redomy (8, "redomybk", 4 impr), cosmostheopera (11.6), furnishthings (11.7, "furnishing", 3 impr). Only voicestry, inthisworld and cosmostheopera have meaningful volume.

## Flags for Manual Review

1. **voicestry.com `voice-analyzer.html`**: retitle toward "Voice Resonance Analyzer" (suggested: `Voice Resonance Analyzer — See Your Resonance Live | VoiceStry`) and match the H1 and meta description. Consider linking to it from the homepage with that exact anchor text. Left for review because the site is getting clicks and the page isn't the homepage.
2. **aibyjob.com, "ai agent brief template"**: build `agents/templates/agent-brief-template.html` (300+ words: what an agent brief is, a fill-in template, an example). Also fix the homepage MULTI_H1.
3. **videobate.com**: the top query is now the brand ("videobate") but average position is 42.6. Google isn't treating the homepage as the brand result. Check in Search Console which URL ranks for "videobate" and request indexing of the homepage; consider putting "VideoBate" earlier in the title. Last week's "nirvana fallacy" page idea still stands.
4. **erpize.com**: the Dutch PeopleSoft-alternatives query suggests the comparison angle is what draws traffic. compare.html should get real content (PeopleSoft alternatives, cloud ERP fit by college size) in place of the `#` placeholders.
5. **gameatica.com, "best browser games"** (72 impr, pos 23.5): a "Best Browser Games" roundup page linking to each game would target this directly. 50 of 52 pages are thin.
6. **aiunites-site `acp.html` / `acp-builder.html`**: still no title and ~4 words. Build them out or noindex them. seo-fix.ps1 hasn't run since Sep 27.
7. **bodspas.com**: the only site left at 0 impressions. Needs internal links from indexed network sites (inthisworld has a gym room that fits) and a URL inspection request in Search Console.

## Next Week Focus

Retitle voicestry's `voice-analyzer.html` to "Voice Resonance Analyzer": it's already on page 1 with 219 impressions for that exact query, so one page edit could turn it into the network's second-biggest click source.
