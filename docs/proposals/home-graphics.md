# Homepage graphics

**Local rollout.** The [homepage](../../src/pages/index.astro) now uses the frog. The [timeline](../../src/pages/timeline.astro) and three essays carry the four companion illustrations. The original inventory and candidate rankings below refer to the site before integration.

[Five homepage candidates](#what-the-homepage-already-says) · [Four companion illustrations](#companion-illustrations) · [Where to expand](#where-to-expand)

**Selected design · [The frog and the sun](home-graphics/before-the-receptor.svg)**

![A frog on a lily pad faces a human profile. The 1980 report of Melanotan I darkening frog skin preceded the 1992 report of cloning the human pigment receptor gene by 12 years.](home-graphics/before-the-receptor.svg)

**Before Melanotan II, the Arizona team tested Melanotan I on frog skin.**<br>
The frog assay cannot establish sun protection in humans.<br>
[Sawyer (1980)](https://pubmed.ncbi.nlm.nih.gov/6777774/) · [Mountjoy (1992)](https://pubmed.ncbi.nlm.nih.gov/1325670/)

**Weakest original slot — the hero.** The skin section showed where pigment sits. Beside “Start with the timeline,” the frog gives readers a moment in the Arizona story and a reason to keep reading. How did the team test a peptide before scientists could clone its receptor?

## What the homepage already says

Line references use [index.astro at 6d492e9](https://github.com/utilityincoming/melanotanii/blob/6d492e91a3ff11c1039329418e8f629ed6b138f1/src/pages/index.astro). The shared [layout](../../src/layouts/Base.astro) adds the Daybook mark (sun and open pages identify the publication) and the 6px pigment bar (a light-to-dark signature). Neither encodes clinical data.

| Graphic | Claim already visible |
| --- | --- |
| Hero, lines 48–64 | The skin section locates pigment granules among upper skin cells. It cannot show UV protection. |
| [StrandDiagram](../../src/components/StrandDiagram.astro), line 67 | The common stem connects the Arizona program to three histories. Violet ends open because general photoprotection remains unresolved. Rust splits into multiple outlets as unapproved tanning products spread. Green combines a solid square for a specific approval with a dashed branch for ongoing research. The links name all three. |
| Record, lines 78–84 | The amber vial contains one pale Scenesse implant, as described in section 16 of the label. The illustration documents packaging. |
| Strand cards and closer, lines 96 and 119 | Card borders repeat the navigation categories. The 5px pigment rule reprises the masthead signature without assigning values to skin colours. |

[LightAndPigment](../../src/components/LightAndPigment.astro) is absent from this page. Its converging UV and afamelanotide paths already explain a shared eumelanin response elsewhere.

## Rules for all five

Use [EditorialFigure](../../src/components/EditorialFigure.astro) with the claim as its description. Put the limit first in the note and the linked sources on a separate line below it. Keep source links outside the SVG. Use the [site tokens](../../src/data/visual.ts) on a fixed `--brand-paper` ground in both themes. The alternate receptor map places its labels in a dark sky. Use `--brand-ink` and `--brand-soft` for text on paper. Use Spectral for headings and Archivo for labels. Name categories in words. Pigment numbers below denote ordered `--pigment-N` stops.

Each inline SVG has one `role="img"` with a title referenced by `aria-labelledby` and a description referenced by `aria-describedby`. Hide drawing groups with `aria-hidden="true"`. No motion, scripts, fetched assets or CSP changes. For scrolling, use a named, keyboard-focusable overflow wrapper inside the figure, with the caption outside it. Apply the minimum widths explicitly because the existing article scroll rule is scoped to `.prose`. Costs include copy and layout checks.

## 1. The frog and the sun

[Open the prototype](home-graphics/before-the-receptor.svg) · Interpretive illustration

**Slot** — Replace the skin section and its caption at [index.astro lines 48–64](https://github.com/utilityincoming/melanotanii/blob/6d492e91a3ff11c1039329418e8f629ed6b138f1/src/pages/index.astro#L48-L64). Keep the headline and the buttons (lines 43–46) in their current column. Below 45rem the figure follows the buttons. Leave the strand navigation intact.

**Claim** — Before Melanotan II, the Arizona team tested Melanotan I on frog skin.

**Limit** — The frog assay cannot establish sun protection in humans.

**Construction** — Inline SVG, `0 0 600 478`, five layers. The reeds frame the left edge. A rayed sun opens a space between the two profiles. A human face emerges from the hair and flowers on the right. The pond brings the frog level with the face. The last layer puts the frog over 1980 and the human profile over 1992, with twelve equal year intervals between them. “12 years” gives the distance at a glance. The star marks the midpoint only.

Use an Art Nouveau book illustration for the scene. The two figures stand for the subjects of the papers. The setting, species and face are imagined. Use `--tone-darkPaper` and `--brand-ink` for contours, mission violet and market rust for the hair and water, approval green and `--tone-darkApproval` for the leaves and frog. Those colours depict the scene and carry no regulatory status. Pigments 1–3 grade the sunlight. Pigment 4 draws the flat time scale on paper. Set the years in soft ink and Spectral, the two events in ink and Archivo.

Below 40rem keep both dates in view and each event on two lines. The minimum width is 272px, with local scrolling below it. The 25-unit labels measure 11.3px at that minimum and 13.3px at 320px of figure width. Keep the peptide names together with nonbreaking spaces in the caption.

**Alt text** — A spotted frog on a lily pad faces a human profile across a pool of light. In 1980, researchers reported that Melanotan I darkened frog skin. Twelve years later, in 1992, scientists reported cloning the human pigment receptor gene, MC1R.

**Note sources** — [Sawyer (1980)](https://pubmed.ncbi.nlm.nih.gov/6777774/) · [Mountjoy (1992)](https://pubmed.ncbi.nlm.nih.gov/1325670/)

The interval is the difference between publication years. Sawyer and colleagues tested NDP-MSH, later called Melanotan I. The frog assay measured darkening as pigment granules dispersed. Mountjoy and colleagues reported cloning the gene for the human pigment receptor. The [Arizona history](../../src/content/articles/before-the-receptor.md) and [peptide comparison](../../src/content/articles/melanotan-1-vs-melanotan-2.md) give the naming context.

**Cost** — Half a day for integration, a caption review and performance checks. New copy consists of the two events, interval, caption, note and accessible text. Replace the eager `fetchpriority="high"` raster entirely. The prototype adds 20,894 raw bytes of inline HTML (5,756 bytes gzipped alone). Budget about 21.6 KB raw with the figure wrapper, caption and links before subtracting the old markup. Identify the new LCP element and measure its timing after integration.

### Does it earn the hero?

Cover the caption for four seconds. Can a reader tell which came first, the skin response or the cloning of the human receptor, and by how long? If the reader remembers only the frog, the illustration fails.

A forty-year spine would connect the Arizona work to Scenesse approval, Category 2 and a scheduled committee meeting. At this width, those events need more room to distinguish an approval from a compounding decision and a future agenda item. Keep the longer sequence on the [timeline](../../src/pages/timeline.astro). The two publications give the hero one comparison that stays legible on a phone.

In a temporary Chromium mockup with the site grid and fonts, the bottom of the CTA row moved from 710px to 716px at a 1280px viewport. At 320px the buttons stayed in place and the figure with caption grew from 338px to 420px. That pushes the strand links 82px further down. Both colour schemes and standalone fallback fonts passed the text fit check. These are layout checks only. Reader comprehension and live LCP remain untested.

## 2. One sun, four receptors

Interpretive illustration · Alternative hero

This answers the lead’s question about side effects, but asks a new reader to learn five receptor names. The [receptor article](../../src/content/articles/one-hormone-five-receptors.md) already carries the detailed mechanism.

**Slot** — Replace the pigment study at [index.astro lines 48–64](https://github.com/utilityincoming/melanotanii/blob/6d492e91a3ff11c1039329418e8f629ed6b138f1/src/pages/index.astro#L48-L64). A visitor reads the question about protecting skin on the left and sees a path to pigment plus three paths beyond it on the right. Keep both CTAs at lines 43–46. Below the existing 45rem breakpoint, the scene follows the buttons. The strand links stay in place.

**Claim** — Melanotan II activates four of the five melanocortin receptors.

**Limit** — The map cannot predict which effects a person will experience.

**Construction** — Inline SVG, `0 0 480 396`. Five drawing groups cover the sky, paths and stars, sun, canyon and labels. A person on the rim looks across the river at the rising sun. Seven beads in the disc sketch the peptide, with six joined in a loop. The four arrows start at the same disc. Only stars with an arrow and a receptor name count as targets. A crescent below the canyon separates MC2R from the active paths. The full scene fits in one frame without a table or a separate legend.

Use `--brand-ink` and `--brand-mission` for dusk. The canyon uses `--brand-market` for rust rock and ordered pigment stops 1–3 for the changing light. These are landscape colours. Set receptor names in pigment 2, functions in paper and the peptide name in ink on the pale disc. Keep the four paths identical in colour and weight. Distinguish the exception by its position, shape and explicit wording. Paths show receptor activity and labels name selected receptor functions. The diagram gives no potency ranking and assigns nausea to no single receptor.

Below 40rem keep the single view. Allow scrolling inside the figure only below 272px of available width. The 20-unit labels render at 11.3px at that minimum and 13.3px at 320px. Both site fonts and the standalone fallback stacks fit in Chromium. The SVG makes no font requests.

**Alt text** — A figure on a canyon rim faces a sun labelled Melanotan II. Seven beads inside the sun form a loop with one bead outside it. Four arrows point to stars labelled MC1R for pigment, MC3R for energy balance, MC4R for appetite and arousal, and MC5R for oil glands. A separate crescent below reads “MC2R is largely spared”.

**Note sources** — [Doedens et al., Table 2, receptor activation](https://pmc.ncbi.nlm.nih.gov/articles/PMC2895553/#T2) · [Yang et al., MC2R selectivity](https://pubmed.ncbi.nlm.nih.gov/31866318/) · [Dorr et al., peptide structure](https://pubmed.ncbi.nlm.nih.gov/8637402/) · [Receptor guide, functions and exceptions](../../src/content/articles/one-hormone-five-receptors.md).

Use “Doedens”, “Yang”, “Dorr” and “Receptor guide” as the visible links, with the descriptive names above as their accessible labels. The first paper uses MT-II as a reference agonist. The second explains the special role of ACTH at MC2R. The receptor guide’s detailed discussion distinguishes MC2R from the four targets. The illustration cannot establish protection from UV damage.

**Cost** — Half a day to integrate the earlier design, review the receptor labels and check performance. New labels, claim, limit and sources only. The earlier draft added 11,473 raw bytes (about 3.8 KB gzipped alone), roughly 12.3 KB raw including the caption and links before subtracting the old markup. Retire the eager, high-priority raster in this slot. Check the actual LCP element and timing after integration.

## 3. Who took the research out of the lab?

**Slot** — At line 67 substitute a single full-width map for the three miniature glyphs. Keep the existing strand links and keyboard order below it.

**Claim** — EpiTan and Palatin licensed different uses of Arizona’s research, while gray-market sellers could read the published chemistry without either licence.

**Limit** — The patent record cannot establish how a particular supplier obtained its formula or whether a product is safe.

**Construction** — Interpretive illustration, inline SVG, `0 0 760 312`, five layers for paper, common stem, paths, terminals and names. Start at the Arizona patent portfolio. Trace the green licensed routes through EpiTan (later Clinuvel) and Palatin. Trace a separate rust path from public disclosure to gray-market supply. Keep the mission’s violet open circle beside the original research question. Below 40rem scroll at 608px minimum with 16-unit labels (12.8px). Keep the links outside the scroll region.

**Alt text** — An Arizona patent portfolio branches to EpiTan for Melanotan I and Palatin for sexual dysfunction research. A third path follows published chemistry to unlicensed sellers. A violet open circle marks the unresolved sun protection question.

**Note sources** — [Arizona cyclic analogue patent](https://patents.google.com/patent/US5674839A/en) · [Licensing history and company names](../../src/content/articles/who-owned-melanotan.md).

**Cost** — One to two days to adapt the patent diagram, check company records and shorten the navigation copy. Enlarging the existing glyphs alone would repeat the three histories. Naming who licensed what adds a reason for the fork.

## 4. What the label can tell you

**Slot** — Replace the Record plate at lines 78–84 beside the section head. Replace the packaging sentence at line 72 with a link to the Scenesse prescribing information. Keep both Record CTAs.

**Claim** — A seller can print a peptide name and amount on a vial, while the Scenesse prescribing information also specifies a sterile formulation, a clinical dose and an approved use.

**Limit** — Neither document independently verifies the identity, purity or sterility of an individual sample.

**Construction** — Evidence figure, inline SVG, `0 0 576 352`, four layers for ground, row rules, strand header strokes and text. Set “Seller’s vial” in a rust-keyed column and “Scenesse label” in a green-keyed column. Read across identity, purity, sterility, dose and indication. Separate claimed amount from prescribed dose. Below 40rem scroll at 480px minimum with 16-unit labels (13.3px). Keep row names attached to each pair.

**Alt text** — The seller’s column lists Melanotan II by name, no verified purity or sterility, a claimed amount and no approved indication. The Scenesse column lists afamelanotide, no batch purity result, a sterile implant, a prescribed dose and adult EPP.

**Note sources** — [Internet vial analyses, Breindahl et al.](https://pubmed.ncbi.nlm.nih.gov/24771717/) · [Scenesse label, sections 1, 2, 11 and 16](https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/210797s000lbl.pdf).

**Cost** — One day for new comparison copy, label checks and the revised introduction. It answers a practical question but shifts the Record opener away from the history. Use a documented seller example and identify it in the note.

## 5. Where a pigment signal can fail

**Slot** — Inside the closer after line 127, before the final CTAs. Remove the local rule at line 119 if this plate runs. Keep the masthead signature.

**Claim** — Some MC1R variants leave fewer receptors at the cell surface, while others reach the surface and transmit a weaker signal.

**Limit** — These mechanisms cannot predict an individual’s skin colour, response to an agonist or protection from UV damage.

**Construction** — Interpretive illustration, inline SVG, `0 0 480 280`, four layers for paper, membrane, receptor and signal paths, then text. Use pigments 1, 3 and 5 in order for arrival, binding and signalling. Put the mission accent on the labelled agonist only. Reject a genotype scale on the six pigment swatches because it would imply a calibrated skin response. Below 40rem keep two stacked examples at 352px minimum with horizontal scroll and 16-unit labels (11.7px).

**Alt text** — In the upper row, labelled R151C, a receptor remains inside the cell, beyond the external agonist’s reach. In the lower row, labelled D294H, the receptor reaches the membrane and a broken line inside the cell marks weak signalling.

**Note source** — [MC1R variants, trafficking and coupling](../../src/content/articles/mc1r-variants-not-universal.md).

**Cost** — One day for the schematic, new labels and caption, plus review of the variant examples. Rank it last because readers must learn two molecular terms just before the closing links.

## Companion illustrations

These four plates extend the approved homepage direction to other pages. They are separate from the five homepage candidates. The suggested order follows the reader from the main timeline into individual essays.

### Arizona stars

![A coyote looks up at two constellations. Melanotan I has thirteen amino acids in an open chain. Melanotan II has seven, six of them joined in a ring.](home-graphics/arizona-stars.svg)

**Melanotan I forms an open chain of thirteen amino acids. Melanotan II has seven, with six joined in a ring.**<br>
The constellations show connectivity only. They cannot establish relative potency or safety.<br>
[Scenesse prescribing information, section 11](https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/210797s000lbl.pdf) · [Dorr et al., structure of Melanotan II](https://pubmed.ncbi.nlm.nih.gov/8637402/)

Place [the desert plate](home-graphics/arizona-stars.svg) immediately after the body of “Two peptides, one number apart” inside the [chronological list](../../src/pages/timeline.astro#L175-L197). Keep the strand overview above it compact. The frog gives the reader a date, then the coyote looks up at what the Arizona project produced. Count only the points joined by lines. One point sits outside the loop to show that only part of the peptide closes into a ring.

### Names in the dark

![A moth spans a crescent moon and a sun. Beneath the moon, melatonin is a sleep hormone. Beneath the sun, Melanotan II is a synthetic peptide that can stimulate pigment production.](home-graphics/names-in-the-dark.svg)

**Melatonin helps regulate sleep. Melanotan II is an unapproved synthetic peptide that can darken skin.**<br>
The light and dark halves distinguish the names. They give no guidance on exposure, timing or use.<br>
[NCCIH on melatonin](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) · [Dorr et al., pilot study](https://pubmed.ncbi.nlm.nih.gov/8637402/) · [TGA warning](https://www.tga.gov.au/news/blog/dont-risk-using-tanning-products-containing-melanotan)

Place [the moth](home-graphics/names-in-the-dark.svg) after the [opening sentence about supplement labels](../../src/content/articles/not-melatonin.md#L21). The matching profiles make the names look like twins. The two halves of the moth lead to different labels. Keep the article’s receptor comparison with “The abbreviation trap” so the second figure answers a different question.

### The winter library

![An imagined reader holds an open scroll beside a cupboard full of rolled books. Low sunlight enters through an arch above the sea and falls across the reading ledge.](home-graphics/winter-library.svg)

**Pliny the Younger kept favourite books in a room whose windows followed the winter sun.**<br>
The letter describes the windows and book cupboard. The reader, arch, view and furnishings are imagined.<br>
[Pliny the Younger, Letters 2.17, §§7–8 and 20](https://lingualatina.github.io/texts/browsable/pliny/2.17/)

Place [the library](home-graphics/winter-library.svg) after [the tour of the villa](../../src/content/articles/oil-sand-and-a-room-that-faced-the-sun.md#L19-L23). The sunlight reaches an open scroll. It gives readers a way to recognise the pleasure of sitting in winter light without assuming that Pliny set out to get a tan. Retain the later object diagram for the scraper and oil flask.

### From field to shore

![A broad straw hat spans a wheat field and a seaside resort. Wheat stalks fill the left foreground. The wearer looks toward sailboats, villas and striped parasols on the right.](home-graphics/from-field-to-shore.svg)

**A tan could signal a day in the fields or the freedom to spend it at the seaside.**<br>
The imagined resort and sitter cannot establish when or how widely that change in fashion took hold.<br>
[Martin et al., study of fashion magazines](https://pubmed.ncbi.nlm.nih.gov/19846688/) · [The fashion press and the Riviera](../../src/content/articles/how-a-suntan-became-desirable.md#L336-L351)

Place [the straw hat](home-graphics/from-field-to-shore.svg) after the essay’s [opening question about the market for a tan](../../src/content/articles/how-a-suntan-became-desirable.md#L21-L24). The brim joins wheat and beach umbrellas in one continuous landscape. The sitter is fictional, and her skin tone stays the same across the scene. Leave the dates to the existing chronology. For publication, link the original fashion coverage if a dated claim is added.

### Where to expand

| Page | Editorial choice |
| --- | --- |
| Homepage and timeline | Pair the frog with the coyote first. The primary link leads from an experiment to the two molecules. Keep each drawing on its own page. |
| Science and name-confusion articles | Use the moth when names collide. For the receptor essay, retain its labelled mechanism diagram. A decorative version would make the MC2R exception harder to find. |
| History and culture essays | Use the room or the beach where a place carries the argument. Let these wide scenes run to the edges of the text column with the note immediately below. |
| Article index and strand navigation | Keep the text lists and the three working glyphs. If a featured essay gets a cover, show one complete plate with its title and destination. Avoid cutting the illustration into small thumbnails. |
| Regulatory notices, case reports and product records | Keep dates, source documents, specimen descriptions and limitations prominent. Leave invented people and landscapes out of evidence slots. |

**Next commissions.** For [the history index](../../src/pages/history.astro), draw the transition from the Arizona bench to the published patent, with an actual patent page as the source. For [the vial investigation](../../src/content/articles/whats-in-the-vial.md), show the label separating from the tested contents using the paper’s sample identifiers. Keep that comparison on a light evidence plate and distinguish unknowns from measured results.

### Production notes

Each file is self-contained. Inline only the plate used on the page. Keep the nearby source links and limit in the figure caption. The drawings use shared palette tokens, Spectral and Archivo with site fallbacks, and local SVG references. The animal scenes put the comparison on paper. The wide scenes rely on objects and posture, with no text inside the drawing.

| Plate | ViewBox | Layers | Raw SVG | Gzipped alone |
| --- | --- | ---: | ---: | ---: |
| The frog and the sun | `0 0 600 478` | 5 | 20,894 B | 5,756 B |
| Arizona stars | `0 0 640 420` | 5 | 20,361 B | 4,065 B |
| Names in the dark | `0 0 640 398` | 5 | 20,115 B | 4,161 B |
| The winter library | `0 0 740 424` | 6 | 31,335 B | 6,055 B |
| From field to shore | `0 0 740 394` | 5 | 19,790 B | 4,328 B |

Below 40rem use the figure’s own scroll area for the labelled plates. The timeline has a narrower column beside its spine. The desert uses a 256px minimum and the moth a 264px minimum. Their 28-unit labels measure 11.2px and 11.55px respectively at those widths. The frog keeps its 272px minimum. The two text-free scenes scale to the column. Use the SVG descriptions as alt text when displaying the files outside the page.

### Local build checks

The homepage and timeline load their SVG sources from [the editorial assets](../../src/assets/editorial/) at build time. Each essay includes its SVG in the Markdown alongside its caption. The files in this proposal preserve the review copies. Edit the site sources for future publication changes.

The built homepage gained 20,058 bytes of HTML, or 5,688 bytes when comparing the two gzip-compressed HTML files. The eager skin image request is gone. Chromium identified the headline as the final largest contentful paint element in the local build at 1280px. Local tests used locally supplied fonts and cannot predict public network timing.

At 320px the smallest new labels measured 11.9px on the homepage, 11.4px on the timeline and 12.5px in the melatonin essay. The other two scenes have no internal labels. The five pages fit in light and dark modes at 320, 390, 640, 720, 721, 1024 and 1440px.
