# Tan Lines — melanotanii.com

The public masthead is **Tan Lines**. **The Record** is the dated file
(timeline, regulatory watch, articles). The address is melanotanii.com.

History and analysis of Melanotan II, told straight. The site covers the
compound's origin in melanoma-prevention research, the gray market that
formed around it, the receptor science that explains it, and the open
question of whether a legitimate photoprotective agonist ever reaches the
general public (the GLP-1 parallel).

No commerce on this domain, and no dosing, sourcing or usage guidance.
Figures and market facts appear only as attributed record: tied to a named
source, such as a paper or a regulator, or explicitly to "the forums say". They
are never presented as this site's own recommendation, never converted into a
per-person amount, and dosing figures are never offered in FAQPage markup
(`noSchema: true`). The site takes no position on any vendor. Journalism about
the gray market, never a guide to it.

## Editorial pillars

One origin, three strands. Clusters are filing inside a strand.

| Strand | Cluster | Site label | Story |
| ------ | ------- | ---------- | ----- |
| mission | `history` | The History | Origin at U. of Arizona, α-MSH analogs, the original mission |
| mission | `science` | The Science | Melanocortin receptors, why MT-II "did everything" |
| market | `culture` | The Demand | The reward loop, a century of tanning fashion, the market desire built |
| market | `cautionary-tale` | The Cautionary Tale | The gray market, documented harms, regulator warnings |
| approval | `next-agonist` | The Next Agonist | Afamelanotide, trial economics, the GLP-1-style breakout |

Legitimate-drug and status queries get a `kind: query` page (FAQ first, `serpTitle` is the query). Essays keep the economics and the history.

## Stack

- Astro 7 prerenders every route at build time with `output: 'static'`. The Vercel adapter packages the static files. Vercel Web Analytics is the only client script.
- Markdown articles in `src/content/articles/` (schema in `src/content.config.ts`)
- Original inline-SVG scientific figures (site fonts, no JS), embedded per article
- Sitemap + per-article JSON-LD

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Adding an article
The [visual standard](docs/VISUAL.md) covers the palette, typography, figures and social cards.

Bring a draft through the [voice review](docs/VOICE.md) and compare it with the [three published examples](docs/VOICE-EXAMPLES.md).

```yaml
---
title: "..."
description: "..."        # written for the SERP
serpTitle: "..."          # optional; required in spirit for kind: query (max 52)
pubDate: 2026-08-18
cluster: history           # history | cautionary-tale | science | culture | next-agonist
kind: essay                # essay | query  (query pages need an faq)
draft: false
---
```

## Citation integrity and review dates

Run `npm run evidence:check` for the same offline check as CI. For a
repeatable report including undated URLs, use
`npm run --silent evidence:check -- --today=2026-12-28 --json`.

The check reads published Markdown, source overrides and the oral ledger.
Invalid source URLs, missing article source labels, impossible source dates,
inconsistent PubMed IDs and duplicate URLs within a source list, ledger or
override map fail verification. Reusing a citation in prose or on another
page is fine. URL matching follows the public catalog.

Review conflicting dates and unused overrides by hand. A year can agree
with a more precise publication date. The report lists scheduled Records
from 30 days before `checkFrom` in UTC. Calendar changes and metadata
advisories never block publication. The report does not fetch documents,
infer staleness from publication age or update review dates.

### Dating a catalog source

Use `date` in `src/data/source-overrides.json` at the precision the source
supports. Use the cited journal issue, translation or printing for editions,
and the actual First Posted date for a trial registration. Review dates,
updates, estimates and event dates do not establish publication.

When a publication date cannot be verified, record the reason in `dateNote`
and leave `date` absent. The note is for the offline audit only. The JSON
report keeps every gap in `undated`, with explanations in `dateNotes` and
unexplained URLs in `needsDateReview`. Remove the note when adding a date.
The oral ledger maintains its own dates independently of the public catalog.

## Citation availability

The [citation-watch workflow](.github/workflows/citation-watch.yml) runs
Tuesdays at 11:37 UTC or manually from Actions. Download `citation-report`
from a run within 30 days. The JSON lists each canonical URL, referring
files and HTTP hops. Check the final destination of redirects and confirm
404/410 responses by hand before editing a citation. A successful response
can still be a login, bot challenge or unrelated page.

```bash
npm run --silent citations:watch -- --dry-run   # inventory only, no requests
npm run --silent citations:watch                # live scan, JSON to stdout
```

Only published citations and the oral ledger are queried. The monitor sends
one HTTPS GET at a time to public IPv4 destinations on the default port,
allows ten seconds per request and follows up to five redirects. A chain
that changes only trailing slashes and ends successfully is `normalized`.
Changes to the host, path or query remain `redirected`. The monitor checks
up to 8 KiB of successful HTML for known browser challenges and labels
these and federal access checks `restricted`. No bodies are retained.

Timeouts, connection resets, temporary DNS failures and HTTP 408, 500,
502, 503 or 504 get one retry after two seconds, limited to 12 extra
requests per scan. The report records the retry host and cause. Responses
with Retry-After are never retried. A 429 pauses that host for the run.
Certificate errors and access restrictions receive no retries.

Each artifact also includes two files. `citation-history.json` carries
the latest 12 scans forward. `citation-changes.json` lists new and repeat
404/410 findings, unresolved checks, recoveries and URLs removed from the
inventory. A direct success or a successful trailing-slash change clears a
missing finding. Other redirects and inconclusive checks keep it pending.

Actions warns once per new missing URL, including first observations on
a fresh baseline. Only successful scheduled or manual default-branch scans
supply history. A missing or expired artifact starts a new baseline.
To compare downloaded reports locally, run
`node /path/to/scripts/citation-history.mjs /path/to/prior` from the
directory containing the current `citation-report.json`.

The workflow reports findings without editing content or opening
issues. Builds and pull requests never run the live scan.

## Scheduled Record entries

A `status: scheduled` entry needs a `checkFrom` date: the first day the event
could plausibly land, which is often earlier than `eventDate`.

```bash
npm run records:check                          # entries due a manual check today
npm run records:check -- --today=2027-03-01    # the same, for another date
```

The [record-watch workflow](.github/workflows/record-watch.yml) runs this daily
and keeps one GitHub issue listing what is due. It never edits content. To clear
an entry, file the result, or move `checkFrom` to the next date worth checking.

Distribution notes for dated corrections live in
`docs/DISTRIBUTION-FEB-2027.md` (dersimelagon) and
`docs/DISTRIBUTION-PCAC-FEB-2027.md` (the February compounding committee
meeting). Neither is a new essay.

## Content rules (non-negotiable)

- No dosing, sourcing or usage guidance. Figures and market facts appear
  only as attributed record: tied to a named source, such as a paper or a
  regulator, or explicitly to "the forums say". They are never this site's
  own recommendation and never worked out for a body weight. FAQ answers that
  quote dosing figures carry `noSchema: true`.
- No affiliate links, vendor referrals, discount codes, or researcher
  gates on this domain, whatever they are called.
- Harms reported plainly; uncertainty stated, not smoothed over.
- The future-agonist thesis is opinion and is labeled as such in-article.
- Every article should survive a regulator, a dermatologist, and a
  skeptical journalist reading it.

## Deploy

Live at **https://melanotanii.com**, hosted on Vercel (static Astro
output) with auto-deploy on push to `main`. Privacy-friendly Vercel Web
Analytics only; no other client JS.

## Roadmap

- [x] Fill pillars to 4 articles each before launch — launched with 21 articles across 5 clusters
- [x] Timeline page (1980s Arizona → Scenesse FDA 2019 → today)
- [x] Regulator-warning tracker page (`/regulatory`)
- [x] RSS feed, sitemap, robots.txt
- [x] Branded OG image + favicon/PWA icon pack
- [x] Per-article JSON-LD + SERP-tuned meta descriptions
- [x] Keep melanotanii.com editorially independent of melanocortin.com — no reciprocal cross-links
- [x] Author block — masthead byline on every article (`src/components/Byline.astro`). Article JSON-LD names the publication as author and publisher. No `reviewedBy`: there is no separate reviewer (see `/standards/`)
- [x] Expand thin clusters toward 6 articles as topics warrant — all five cleared (57 articles live as of 25 December 2026)
- [x] Keep melanotanii.com editorially independent of peptidehormone.com — no network cross-links
