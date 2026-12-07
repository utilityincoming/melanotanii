# Content plan — melanotanii.com

Working brief for expanding Tan Lines / The Record from its launch set (21 articles,
~400–600 words each, 5 clusters) toward deeper, more durable coverage.

**How to use this:** each proposed article below is a commissioning brief,
not a draft. Hand a brief to a council correspondent, get the substantive
copy back, then it gets edited into house voice and shipped through the
normal frontmatter/PR flow (see README "Adding an article").

## Non-negotiables (carry over from README)

- Dosing and sourcing are now in scope. Numbers are always attributed —
  to a paper, a regulator, or explicitly to "the forums say" — never
  presented as this site's own recommendation.
- No affiliate links, vendor referrals, discount codes, or "researcher
  verification" gates on this domain. Commerce stays off, including when
  it is framed as help. Sourcing is covered as market reporting — by
  category, no vendor named or linked.
- Harms reported plainly; uncertainty stated, not smoothed over.
- The future-agonist thesis is opinion and is labeled as such in-article.
- Every article should survive a regulator, a dermatologist, and a
  skeptical journalist reading it.
- **Do not** stamp `updatedDate` unless the body was genuinely revised with
  new substance. Freshness signals must be real.

## Where coverage stands

| Cluster | Live | Site label | Depth read |
| --- | --- | --- | --- |
| `history` | 6 | The History | Origin, patent/ownership arc, and the pre-receptor discovery-chemistry file all live |
| `cautionary-tale` | 13 | The Cautionary Tale | Enforcement, legality, vial, lab-test, oral-pigment and nasal-spray files live |
| `science` | 12 | The Science | α-MSH hub, potency levers, and the stuck-dial natural experiments are live |
| `culture` | 8 | The Demand | Supply mechanics, oral claims, SPF feedback and the American heirs to ancient sun rituals |
| `next-agonist` | 10 | The Next Agonist | Query pages plus the pipeline snapshot; CUV105 readout still held as a draft |

All five clusters have cleared the original target of ~6 substantive
articles each (46 live as of 15 Nov 2026; one further `next-agonist` piece,
the-vitiligo-readout, is drafted and held at `draft: true` pending its
Dec 2026 catalyst). The launch content plan
(Priority 1 and 2 below) is fully shipped. Further work is now
gap-driven, not count-driven: commission only where a real reader query
or a dated regulatory catalyst has no home, and lean on Priority 3
freshness maintenance for the rest.

**Off-plan commissions since the launch plan** (record, so the plan stays
the source of truth):

- `/articles/the-pipeline-right-now/` (`next-agonist`, PR #32) — a 2026
  snapshot of the melanocortin drugs in real development. Restamp
  `updatedDate` only when a program in the snapshot actually changes phase
  or status.
- `/articles/the-enforcement-map/` (`cautionary-tale`, PR #33) —
  country-by-country enforcement of Melanotan II. Pairs with `/regulatory`;
  restamp only when a jurisdiction materially changes status.
- `/articles/is-melanotan-legal/` (`cautionary-tale`, 9 Nov 2026) — direct
  answer to the site's largest emerging query family ("is melanotan legal",
  "melanotan 2 legal", Deutschland variants; GSC week of 9 Nov 2026: ~90 new
  impressions at positions 56–88). Approved-nowhere headline, verbs by
  country, Schedule 9 possession note, afamelanotide exception, pointers to
  `/regulatory` and `the-enforcement-map` (which forward-links). Restamp only
  when a jurisdiction materially changes status. Same-pass serpTitle fix:
  `not-melatonin` now leads with the query's word order ("Melatonin vs
  Melanotan: …"). Restamp `updatedDate` on neither page — title/meta only,
  no new body substance.

- **The dosing record (23 Nov 2026, `feat/dosing-record`).** Shipped after
  the docs pass on the same branch: a "What people actually do" dosing
  record section in `/articles/the-protocol-illusion/` (Dorr 1996
  0.01–0.03 mg/kg, 0.025 mg/kg/day recommended; Wessells 2000 severe
  nausea 12.9% at 0.025 mg/kg; Nelson 2012 1 mg baseline + 6 mg outcome;
  Gilhooley 2021 regimen genre; Van Hout 2014 practice; Schulze 2014;
  PMID 24355990; Breindahl 2015 vials 4.32–8.84 mg vs "10 mg"; TGA
  22–54 mg); a route dosing table in `/articles/the-nasal-spray-myth/`
  whose finding is that nasal absorption is unquantified — no published
  intranasal dose or bioavailability figure exists; and "Where people
  actually buy it" market sections in `/articles/the-enforcement-map/`
  (UK/US/AU by seller category, no vendors named, no links — BBC 2025
  retail test, CTSI May 2025, CHOICE March 2025, LegitScript Dec 2025,
  Category 2 + PCAC records). New inline citations surface on
  `/sources/` automatically; the nasal page's DHSC claim was corrected
  to the written answer's actual split (injectable = unlicensed
  medicine; claim-free spray outside medicines remit). Affiliate and
  commerce rules unchanged.

## Priority 1 — highest editorial value

### `history` — "The two men and the molecule: Hruby, Hadley, and the patent trail"
**Shipped 26 Aug 2026** as `/articles/who-owned-melanotan/` (PR #10).
Covers the licensing of Melanotan I, how Clinuvel ended up with
afamelanotide, and how MT-II's structure entered the public domain.
Do not restamp `updatedDate` unless a filing or assignment materially
changes the ownership story.

### `science` — "Why the same peptide tans, sickens, and arouses: the PK story"
**Shipped 26 Aug 2026** as `/articles/a-drug-with-no-address/` (PR #12).
Pharmacokinetics, lack of receptor selectivity, half-life — why one
injected dose hits every receptor, and why that non-selectivity is
exactly what a real drug would need to fix. Do not restamp
`updatedDate` unless new primary PK literature lands.

### `cautionary-tale` — "What the warnings actually did: a decade of enforcement"
**Shipped 26 Aug 2026** as `/articles/what-the-warnings-actually-did/`.
Pairs with `/regulatory` (TGA lab test 17 Aug 2026; UK DHSC nasal-spray
answer 1 Dec 2025). Do not restamp `updatedDate` unless a new jurisdiction
materially changes the file.

## Priority 2 — rounds out the clusters

### `culture` — "How it's sold now: from forums to DTC and social commerce"
**Shipped 26 Aug 2026** as `/articles/how-its-sold-now/`. The five-layer
supply stack (research-chemical storefronts, hashtag word games, affiliate
salesforce, salon counters, payment camouflage), anchored on LegitScript's
Dec 2025 cross-platform dataset and CHOICE's market reconnaissance.
Journalism about the market, never a buyer's guide. Do not restamp
`updatedDate` unless the market's mechanics materially shift again.

### `next-agonist` — "Who would pay for the trial: the sponsor problem"
**Shipped 26 Aug 2026** as `/articles/who-would-pay-for-the-trial/`.
Clinuvel's rare-disease P&L vs Novo-scale outcomes trials; reimbursement
is where the GLP-1 parallel breaks. Do not restamp unless a sponsor
actually announces a general-public program.

### `science` — "MC1R variants: why the tanning response isn't universal"
**Shipped 26 Aug 2026** as `/articles/mc1r-variants-not-universal/`.
Companion to `why-redheads-burn-mc1r`: R vs r, heterozygotes, geography,
trafficking vs coupling, pharmacogenetic ceiling for a future agonist.

### `cautionary-tale` — "The third rebrand: a gray-market tan on the wellness menu"
**Shipped 30 Aug 2026** as `/articles/the-wellness-menu/`. The market's
longevity-wellness rebrand: MT-II listed among anti-aging/metabolic
peptides on clinic menus. Anchored on Böhm et al. 2024 (JEADV) chronic
MC1R activation review, the Vyleesi/Scenesse/Imcivree approvals, and the
TGA 22–54 mg label variance. Cover the claim as market reporting. Attribute every number to a paper, a regulator, or explicitly “the forums say”. Never present a number as this site’s recommendation.
Do not restamp `updatedDate` unless a regulator or major trial materially
changes the record on chronic melanocortin agonism.

### `cautionary-tale` — "The protocol illusion: why dosing math can't fix a vial nobody tested"
**Shipped 30 Aug 2026** as `/articles/the-protocol-illusion/`. Companion to
`whats-in-the-vial` (which now forward-links). Journalism about the forum
dosing-guide genre itself — structure, conventions, why the arithmetic
cannot survive the label — anchored on Gilhooley et al. 2021 (Dermatology)
and the TGA 22–54 mg finding. Do not restamp `updatedDate` unless a regulator
publishes a new quantitative label-variance finding.

### `cautionary-tale` — "The attribution gap: why 'no deaths reported' isn't a safety record"
**Shipped 14 Sep 2026** as `/articles/safety-by-numbers/`. Off-plan commission
from the Sep 2026 claim sweep (survival-bias genre: "millions of users, twenty
years, no deaths"). Anchors: Evans-Brown et al. 2009 BMJ ("the prevalence of
the use of these drugs is unknown"); the 2013 Bolton inquest (BBC court
reporting; the pathologist's "insufficient information" quote); Australia's
FOI disclosure of selected suspected reactions across several peptides, already on `/regulatory`; the 1,247-woman pivotal
population in the 2019 Vyleesi label. Predecessors `the-side-effect-ledger` and
`whats-in-the-vial` now forward-link. Do not restamp `updatedDate` unless a
court or regulator's finding actually attributes a death to MT-II — that would
materially change the piece's premise.

### AEO shorts — "One letter, two different molecules" / "The pill that wasn't"
**Shipped 30 Aug 2026** as `/articles/not-melatonin/` (science) and
`/articles/the-pill-that-wasnt/` (culture). Direct-answer explainers for
the melatonin name-confusion query and the oral/gummy Melanotan scam
(peptide digestion chemistry; canthaxanthin-pill history). Keep both
shorts short. Expand the oral-scam file if new primary testing or regulator action changes the evidence. Describe products by category. Attribute every number to a paper, a regulator, or explicitly “the forums say”. Never present a number as this site’s recommendation.

### `science` — "The natural fallacy: what your body actually does with α-MSH"
**Shipped 30 Aug 2026** as `/articles/the-natural-fallacy/`. Companion to
`a-drug-with-no-address`: answers the market's "it's natural, your body
makes it" pitch with the pharmacology — local vs systemic, minutes vs
hours, analog edits vs the hormone. TGA blog citation anchors the claim
genre. Do not restamp `updatedDate` unless a regulator materially engages
the naturalness argument in a new way.

### `science` — "The prevention claim, misread: what the trials showed, what the captions say"
**Shipped 30 Aug 2026** as `/articles/the-prevention-claim-misread/`.
Companion to `the-prevention-trial-problem` (which now forward-links):
answers "Melanotan prevents skin cancer" with the record — prevention was
the 1980s hypothesis, never tested; afamelanotide's trials measured
pain-free light exposure, not cancer; Böhm 2024 ("may reduce … does not
prevent melanoma"); CRUK's tan-doesn't-protect line; Skin Cancer
Foundation warning of 7 Jul 2026 (dated catalyst). Do not restamp
`updatedDate` unless a cancer-endpoint trial is announced or completed.

### `history` — "A drug before its receptor: how the Arizona team built Melanotan in the dark"
**Shipped 25 Sep 2026** as `/articles/before-the-receptor/` (PR #27) — this
filled the sixth `history` slot and closed the launch content plan. The
brief below is preserved as the commissioning record; do not restamp
`updatedDate` unless new primary literature on the discovery chemistry
itself lands.

Fills the sixth `history` slot with the discovery chemistry itself — the one
part of the origin story no live article owns. `where-melanotan-came-from`
names Hruby and Hadley and the analog program in passing; `who-owned-melanotan`
follows the patents; `one-hormone-five-receptors` (science) explains the
receptors. None of them tells *how* a peptide becomes a drug when the target
hasn't been discovered yet.

The brief: natural α-MSH is a 13-amino-acid linear peptide that is useless as a
medicine — serum proteases degrade it in minutes. The Arizona team's problem was
pure medicinal chemistry: stabilize it, potentiate it, keep it from wandering.
Their instrument was a bioassay, not a receptor — the frog-skin (and lizard-skin)
melanophore assay, in which α-MSH disperses pigment granules and darkens the skin.
From that bench came NDP-MSH ([Nle⁴, D-Phe⁷]α-MSH — Sawyer et al., *PNAS* 1980):
two substitutions (norleucine for methionine at 4, D-phenylalanine for
L-phenylalanine at 7) that made a "superpotent, ultralong" melanotropin, 26×
α-MSH in the adenylate-cyclase assay and active at 1/1000 the dose. The
His–Phe–Arg–Trp message sequence was the pharmacophore being amplified; cyclization
and further design produced the cyclic analogs that became Melanotan II. Only in
1992 — Mountjoy et al., *Science* — were the melanocortin receptors (MC1R/MC2R)
cloned, revealing, a dozen years late, what the bioassay had been reading all along.

Constraints: history, not a tutorial — keep receptor science to what the chemists
knew at the time (almost nothing). Do not re-explain MC1R signaling (owned by
`one-hormone-five-receptors`). The erection accident and the gray market are
downstream chapters other articles already own; reference, don't retell. Do not
restamp `updatedDate` unless new primary literature on the discovery chemistry
itself lands.

## Next wave — gap-driven briefs (launch plan is complete)

The launch plan (Priority 1–2) is fully shipped and every cluster has
cleared its target. These are the genuine gaps that remain — a
high-volume reader query with no dedicated home, and a dated regulatory
catalyst worth pre-writing. Commission only when a correspondent can
source the copy; do not pad. Each ships through the normal
frontmatter/PR flow, obeys every non-negotiable, and forward-links from
the predecessors named.

### `cautionary-tale` — "The nasal-spray myth: why needle-free isn't safer"
**Shipped 29 Sep 2026** as `/articles/the-nasal-spray-myth/` (PR #35). The one
route claim that had no dedicated page; `the-pill-that-wasnt` and `whats-in-the-vial`
now forward-link. Journalism about the claim genre, never a comparison of routes
for use: changing the route changes neither the compound, its unapproved status,
nor the documented harms; it only removes the one thing an injection gives you — a
Anchored on the UK DHSC nasal-spray answer of 15 Dec 2025 (on
`/regulatory`) and the peptide chemistry that makes trans-mucosal delivery
erratic. Do not restamp
`updatedDate` unless a regulator publishes a new route-specific finding.

### `next-agonist` — "The vitiligo readout: what CUV105 does and doesn't settle"
**Drafted and held** as `/articles/the-vitiligo-readout/` (`draft: true`,
pre-write). Dated catalyst: `/regulatory` and `the-pipeline-right-now` both flag
the CUV105 Phase III vitiligo readout due **Dec 2026**. When it lands it is the
year's biggest melanocortin-agonist data event, and the market will read it as
proof a tanning drug is coming. The draft answers that misreading in advance: a
vitiligo repigmentation endpoint is not a photoprotection endpoint and not a
general-public tanning indication — it is another narrow, reimbursable
rare-disease use, exactly the pattern `the-beachhead-indications` and
`who-would-pay-for-the-trial` describe. **To ship:** replace the two
`[[READOUT: …]]` placeholders in the body with the actual reported result, set
`pubDate` to the date the readout became public (not the placeholder), flip
`draft: false`, and restamp `the-pipeline-right-now` / `/regulatory` if the
program changed phase or status. Companion to both named predecessors, which
forward-link on ship.

## Next wave — the α-MSH understanding cluster (briefs, 13 Nov 2026)

Audit finding (13 Nov 2026): α-MSH is named in ~15 live articles but is at
home in none. It appears only as the foil for Melanotan II — the natural
signal the analog was built to out-do — and no page explains the hormone on
its own terms. The science-cluster blurb promises "Melanocortin receptors,
α-MSH, and how the tanning signal really works," yet the gateway
(`one-hormone-five-receptors`) names α-MSH once. The analog is better
explained than the original: `before-the-receptor` covers what the chemists
did *to* α-MSH, `a-drug-with-no-address` covers how the copy misbehaves, but
nothing covers the molecule they started from.

The through-line for all three briefs is **potency, and why potency is the
whole story of tanning pharmacology**. Natural α-MSH is a weak, short-lived,
locally-released signal — the body's design, not a flaw. The Arizona program's
achievement was *super-potency*: NDP-MSH ran ~26× α-MSH in the
adenylate-cyclase assay and was active at ~1/1000 the dose
(Sawyer et al., *PNAS* 1980), and the cyclic analogs that became Melanotan II
carried that potency into a molecule that resists breakdown. So "a tan from a
peptide" is not a story about a new signal — it is a story about taking the
body's deliberately-feeble signal and making it relentless. That reframing is
what these three pieces teach, and it reinforces every cautionary page from the
biology side: the harms are not a side effect of potency, they *are* the
potency, arriving at receptors the local signal was never meant to reach.

Commission only when a correspondent can source the copy; each claim below
needs a primary citation (the pharmacology here is editorial recall, not
sourced in the audit). Each ships through the normal frontmatter/PR flow,
obeys every non-negotiable,
and forward-links from the predecessors named.

### `science` — "The misnamed hormone: what α-MSH actually is" (pillar)
**Shipped 14 Nov 2026** as `/articles/the-misnamed-hormone/`. The hub is
live; `the-natural-fallacy` and `one-hormone-five-receptors` now forward-link
to it (one-line inbound links only — no `updatedDate` restamp). Sourced to
Lerner & Lee (hog-pituitary MSH isolation, 1956), the *Rana pipiens* frog-skin
message-sequence work (His-Phe-Arg-Trp), the p53→POMC→α-MSH UV pathway
(Cui/Fisher lab), and Mountjoy et al. (*Science* 1992, receptor cloning).
The remaining two briefs (potency explainer, "too much, too little") still link
here as their hub. Do not restamp `updatedDate` unless new primary literature
materially changes a claim. The brief below is kept as the commissioning record.

The entity page the cluster lacks. Target the "what is α-MSH / alpha-MSH /
melanocyte-stimulating hormone" query family head-on (serpTitle candidate:
"What is α-MSH? Alpha-melanocyte-stimulating hormone, explained").

The teaching insight: **the name misleads, and the potency gap is why.**
"Melanocyte-stimulating hormone" was named for what pituitary extract did to
frog and lizard skin in the assay era — a dramatic, visible pigment response
in cold-blooded skin. In adult humans the same peptide behaves less like a
circulating hormone and more like a *local* message: keratinocytes and
melanocytes make α-MSH on the spot after UV damage (POMC cleavage, driven by
p53), it acts over microns, and plasma enzymes clear it within minutes. It is
a 13-amino-acid linear peptide built around the His-Phe-Arg-Trp message
sequence — the pharmacophore every Melanotan amplified. The body keeps this
signal weak and brief *on purpose*; that is the control system, not a
limitation to be engineered away. Set up the potency frame the whole cluster
pays off: a natural agonist this transient is why a super-potent, protease-
resistant analog does "everything at once" — same keyhole, incomparable key.
Keep receptor-signalling detail light (owned by `one-hormone-five-receptors`,
which should forward-link) and the analog chemistry light (owned by
`before-the-receptor`). This is the hub: retrofit the ~15 passing α-MSH
mentions to link here instead of re-defining the hormone each time.

### `science` — "Potent, super-potent, relentless: the three words that explain a peptide tan"
**Shipped 15 Nov 2026** as `/articles/potent-superpotent-relentless/`.
Assay comparisons (Sawyer et al., *PNAS* 1980; Mountjoy et al.,
*Science* 1992). `a-drug-with-no-address`,
`what-a-safe-tanning-drug-requires`, and `the-misnamed-hormone` forward-link.
Do not restamp `updatedDate` unless a primary potency paper materially
changes the 26× cyclase comparison. The brief below is the commissioning record.

The pharmacology explainer that makes "super-potent agonist" legible to a lay
reader — the concept the audit found the site uses (`before-the-receptor`
says "superpotent") but never defines. Target the comprehension gap behind
"how does Melanotan work / why is it so strong."

The teaching insight: tanning pharmacology turns on three distinct levers,
and the gray-market pitch blurs them. **Potency** — how little it takes to
fire MC1R (the His-Phe-Arg-Trp message, and why D-Phe⁷ locks the active
shape). **Super-potency** — NDP-MSH's ~26× / ~1000× jump over α-MSH, what an
EC₅₀ and an adenylate-cyclase readout actually mean, and why the frog-skin
bioassay could measure this a decade before the receptor was cloned
(Mountjoy et al., *Science* 1992). **Duration/relentlessness** — the swaps
(Nle⁴ for the oxidation-prone methionine; D-Phe⁷ against proteases) and
cyclization that convert a minutes-long signal into an hours-long one, so the
real variable isn't strength per dose but *exposure over time*. Land the
point that for human tanning, selectivity — not raw potency — is the property
a real drug would need and the gray-market compound conspicuously lacks;
hand that baton to `a-drug-with-no-address` and `what-a-safe-tanning-drug-
requires`, both of which forward-link.

### `science` — "Too much, too little: what α-MSH does when the dial is stuck"
**Shipped 15 Nov 2026** as `/articles/too-much-too-little/`. Addison’s
(high ACTH), Krude et al. 1998 (POMC deficiency), ASIP as the MC1R
antagonist (Lu et al., *Nature* 1994). Setmelanotide stays a pointer to
`the-wellness-menu`. `the-misnamed-hormone`, `why-redheads-burn-mc1r`, and
`mc1r-variants-not-universal` forward-link. Do not
restamp `updatedDate` unless a primary paper changes one of those natural
experiments. The brief below is the commissioning record.

The human-evidence companion — what the melanocortin signal does with no drug
involved, read off natural experiments. Pairs with and forward-links from the
pillar and from `why-redheads-burn-mc1r` / `mc1r-variants-not-universal`.

The teaching insight: you can see the signal's real job by watching bodies
where it is stuck high or absent. **Too much upstream:** in Addison's disease
and other high-ACTH states the shared POMC precursor runs high and skin
*darkens* — proof that melanocortin drive alone tans human skin, exactly the
effect the peptide borrows. **Too little:** congenital POMC deficiency
produces red hair, pale skin, and early-onset obesity — the same MC1R/MC4R
axis the cluster describes, failing from the other direction, and the clinical
reason setmelanotide (Imcivree) exists (already mentioned in 3 articles; this
gives those mentions their physiology). Close the potency loop: these
experiments show the system is built to be *tuned*, not maximized — the body
pairs the α-MSH accelerator with brakes (agouti/ASIP as the endogenous MC1R
antagonist is worth a paragraph), which is the one design principle a
"more agonist, longer" gray-market compound throws away. Physiology and named
clinical conditions only.

**Sequencing note:** ship the pillar first so the other two have a hub to
link to. One hook to verify at commissioning: Aaron Lerner, who isolated
melatonin, also did foundational MSH characterization — if the sourcing holds
it ties the cluster to `not-melatonin`. Do not restamp any predecessor's
`updatedDate` for the forward-link retrofit alone; a one-line internal link is
not new body substance.

## Next wave — shipped query pages (25 Oct 2026)

Three direct-answer pages for legitimate-drug queries the essays
already covered but did not title for. No commerce on any of them.

- `/articles/dersimelagon/` (`next-agonist`) — the oral MC1R agonist
  under FDA priority review. This is the page the February 2027
  decision updates. Do not publish an outcome before it is public.
- `/articles/scenesse/` (`next-agonist`) — Scenesse is the approved
  implant, not a tan. The economics stay in
  `middle-ground-agonist-already-exists`.
- `/articles/pt-141-vs-melanotan-ii/` (`next-agonist`) — Vyleesi is
  the prescription; Melanotan II is not a substitute.

Distribution for the decision week is `docs/DISTRIBUTION-FEB-2027.md`.
It is a correction plus a pitch, not another article.

## Next wave — reader-facing translation and adjacent pitches (14 Nov 2026)

Audit finding: the user arriving with an existing vial and a recent symptom
mostly encountered mechanism or enforcement prose. The additions below put the
useful distinction on the page that already owns the question, rather than
creating a duplicate "Melanotan 2 guide." Reader-facing numbers are
attributed record, never instruction: routes and amounts appear only as
documented practice, each with its source. Still no mixing instructions,
no supplier comparisons, no claim-checking services.

### `science` — `/articles/the-misnamed-hormone/`
**Revised 14 Nov 2026** on `feat/user-insights`. Add the translation between
"α-MSH agonist" and a "protective beautiful tan": activation → pigmentation →
protection are different propositions. A non-selective systemic agonist does
not target an aesthetic pattern or prove UV benefit. Leans on the TGA's
explicit sunscreen distinction; forward-links to
`what-a-safe-tanning-drug-requires`. Revisit only with new photoprotection
evidence, not for ordinary prose tuning.

### `science` — `/articles/the-prevention-claim-misread/`
**Revised 14 Nov 2026** on `feat/user-insights`. New FAQ and body translation
for the assumption "my colour is darker, therefore I can stay out longer."
No study-derived safe UV extension exists; colour cannot show avoided DNA
damage. Primary anchor: TGA's fake-or-real-tan and sunscreen paragraph.

### `cautionary-tale` — `/articles/the-side-effect-ledger/`
**Revised 14 Nov 2026** on `feat/user-insights`. Adds the actual size and
limits of Dorr et al. 1996 (three healthy men, with any dose attributed to the study), the
difference between a familiar effect and a tolerance/all-clear, specific
escalation guidance, and the pregnancy/breastfeeding/interactions evidence blanks.
DermNet, NHS priapism guidance, Dorr 1996, Dreyer et al. 2019 (PMC) and Nelson
et al. 2012 (PubMed). Keep the distinction between case reports and a causal
rate; do not assemble novel symptom algorithms from case reports.

### `cautionary-tale` — `/articles/the-mole-problem/`
**Revised 14 Nov 2026** on `feat/user-insights`. The non-alarmist next step for
a changing mole: prompt dermatology assessment and an honest timeline, not
photo self-clearance as "just peptide pigment." Nail-band changes get the same
treatment. Anchored to The Skin Cancer Foundation's July 2026 surveillance
warning. No promise that a changing mole is or is not malignant.

### `cautionary-tale` — `/articles/whats-in-the-vial/`
**Revised 14 Nov 2026** on `feat/user-insights`. Replaces the categorical
"no laboratory certificate can be trusted" framing with a stronger claim that
survives scrutiny: an assay can apply to a submitted sample; it does not supply
batch-wide identity, content, sterility, sealing and handling for the buyer's
container, and it does not answer the compound's clinical safety. August 2026
TGA seized-bottle finding is used as a specific measurement, not universalized
into "every vial is off by double." `updatedDate` is set only because the body
actually gains substance.

## Next wave — the SPF tier list (brief, 19 Nov 2026)

**Published 6 Dec 2026** as `/articles/the-spf-tier-list/`.

Working headline, deliberately a joke: **"The SPF tier list, ranked by how fast people betray them (SPF 100 is dead last)."** Commission as a `culture` essay. The ranking is a teaching device about feedback speed, not a protection ranking and not a shopping list. If a correspondent cannot hold both of those in the same piece, change the headline.

The teaching insight: **a sunscreen number is a teacher, and the higher the number, the slower the lesson.** People do not betray a bottle by choosing a low factor. They betray it the way the site already describes sunscreen failing — thin film, missed ears and scalp, no reapplication after water, a longer afternoon because the skin has not complained yet. Erythema is the only grade most people ever get. A modest factor hands that grade back the same day, so the habit can be corrected before the holiday is over. SPF 100 suppresses the grade. The user goes home unburned, decides the bottle worked, and repeats the thin coat. Dead last means last to be found out, not least protective.

What the piece has to say out loud, or it does not survive a dermatologist:

- Labeled SPF is a laboratory multiplier measured at 2 mg/cm². Everyday coats are much thinner, and protection does not fall in proportion to how little was put on, so the number on the front is not the number on the skin. Keep this conceptual; no application tutorial and no "use X pumps" arithmetic.
- The filtered-UVB curve is flat at the top. SPF 15, 30, 50, and 100 are separated by a few percentage points of UVB, not by a different kind of product. The jump from 50 to 100 is about one more percent of UVB blocked. That percent is real.
- Say the counter-result in the same breath: Williams et al., *JAAD* 2018, a randomized split-face study in actual outdoor use, found SPF 100+ sunscreens produced less sunburn than SPF 50+. The tier list does not claim high SPF protects less. It claims high SPF is a worse informant.
- The behavioral half is Autier et al., *J Natl Cancer Inst* 1999: in a double-blind trial, people given the higher factor stayed in the sun longer. That is the betrayal the ranking is measuring — duration and skipped reapplication, not the factor itself. FDA's February 2019 proposed sunscreen rule is the regulatory version of the same worry (high labeled values, small incremental benefit, a number that can be read as permission). Quote the proposal; do not narrate it as a final ban on SPF 100.
- Water-resistance times (40 or 80 minutes) are the other clock people ignore. Mention them as the moment the label already admits it will fail. No reapplication protocol.

Shape: five or six tiers, S down to last place, each one a speed. Suggested spine, to be checked against the papers rather than invented around them — a low factor or no product at all (lesson by lunch), SPF 15 (lesson by evening if it was treated as all-day), SPF 30 (the missed stripe), SPF 50 / 50+ (the number people treat as finished; the lesson is the second day), SPF 100 (no lesson at all; the damage that matters is cumulative and invisible). UVA and broad-spectrum belong in the SPF 100 tier: a UVB number can be enormous while the failure mode that does not show as a burn was never on the label.

Where it sits on this site: the Arizona origin (`where-melanotan-came-from`) is the attempt to build the sunscreen you would not have to reapply, precisely because this compliance failure is constant. `how-a-tan-protects-skin` already says an induced tan is low-single-digit SPF and that believing a tan is armor extends exposure. `the-prevention-claim-misread` owns "darker, therefore I can stay out longer." `tanorexia-the-opioid-your-skin-makes` owns why "just wear sunscreen" loses. This essay is the missing page that makes those asides a single argument: the bottle's number and the tan's color fail the same way, by delaying the burn that would have made the person stop. Forward-link from those four. Do not restamp their `updatedDate` for a one-line link.

Constraints: no brand ranking, no "best sunscreen," no affiliate, no instruction a reader could use as a day-at-the-beach protocol. Melanotan appears once, as the historical wrong answer to a real compliance problem, and links out. The joke punches at the number, never at the person who burned.

## Next wave — ancient tan mythology, American heirs (brief, 19 Nov 2026)

**Published 6 Dec 2026** as `/articles/oil-sand-and-a-room-that-faced-the-sun/`.

Working headline: **"Oil, sand, and a room that faced the sun."** Commission as a `culture` essay. The internet tells three ancient tanning rituals. Each one is a misreading, and each misreading has a living American product. Stateside on purpose: `how-a-suntan-became-desirable` already owns Chanel, the Riviera, and the 1920s flip. This piece starts earlier, then lands in Florida, Wisconsin, Cincinnati, and the salon. One sentence may point at that article. Do not retell it.

The teaching insight: **the rituals people cite as ancient beauty strategy were mostly hygiene, architecture, or a later medical fad wearing a classical costume.** Modern beauty keeps the costume and sells the wish — a tan without the burn, a glow without the ultraviolet, sun as a therapy you can buy.

Three movements. A correspondent confirms every ancient passage before it is quoted. If a tidy "Greeks tanned with olive oil and sand" line cannot be sourced to a primary text, the essay says so. That absence is the finding.

1. **The Greek scrape.** Athletes at the gymnasium anointed with olive oil, dusted with sand (*konis*), and had the mixture scraped off with a strigil. The scrapings (*gloios*) were sold as a remedy; Pliny is the usual witness — confirm the passage, do not paraphrase from a beauty blog. This was a bath. It was not a tanning protocol, and it was not sunscreen. Culinary oil is not a filter; the piece must not repeat blog SPF numbers for olive oil, and it must not give anyone a beach recipe. The American heir is the baby-oil tan: oil on the skin as a way to darken faster, sold for decades beside actual sunscreen, now revived as "glowy" body oil in the same aisle. The strategy is identical. Oil changes how skin looks in the sun. It does not do the job of the bottle next to it.

2. **The Roman sun room.** *Solarium* and *heliocaminus* are architecture — a terrace, a room built to catch winter light. Pliny the Younger on his Laurentine villa is the set piece, if the letter checks out (Epistles 2.17 is the usual citation; verify before quoting). Romans also sorted complexion by status and sex, and elite pallor had its own toxic technology (cerussa). They did not run a tanning clinic. Keep Hippocrates and Celsus to a clause. The medical fad people mean by "Roman sun therapy" is two thousand years later: Finsen's concentrated-light work (Nobel, 1903) and Rollier's alpine tuberculosis terraces. Name them as modern, then leave Europe. The stateside translation is the point — John Harvey Kellogg's electric light baths at Battle Creek, and Harry Steenbock at Wisconsin irradiating food to make vitamin D (the mid-1920s patent that went to the Wisconsin Alumni Research Foundation). That is sun-as-medicine turned into an American industry. Today's heir is the red-light panel sold as sunshine: a device marketed for skin and "vitamin D" that does not emit the UVB vitamin D requires. Source an FDA page for the distinction. Describe the category. Do not build the section around a single brand.

3. **The tan you can buy without a burn.** The third ritual is American from the start, which is why it belongs in the mythology rather than as a product roundup. Eva Wittgenstein's observation of dihydroxyacetone staining skin, at Cincinnati Children's in the 1950s, is the origin of the self-tanner — a chemical browning, not a melanin tan, and not photoprotection. Coppertone's Florida advertising taught the other half of the same wish: go out, get the colour, let the lotion ration the burn. Then the indoor lamp, imported at the end of the 1970s, industrialised the exposure, and the Affordable Care Act's 10 percent indoor-tanning excise tax (IRC 5000B, from 2010) is the uniquely American policy reply. Pair it with the Surgeon General's 2014 Call to Action to Prevent Skin Cancer. The salon did not end. It changed costume: spray tan, "clean" Mediterranean oils, a peptide. Melanotan appears once, as the latest costume for this wish, and links to `how-a-suntan-became-desirable` and `where-melanotan-came-from`. Keep the focus on the cultural claim. Attribute every number to a paper, a regulator, or explicitly “the forums say”. Never present a number as this site’s recommendation.

What a dermatologist has to be able to read without flinching: nothing in the ancient kit is protective; a self-tan and a red lamp are not sunscreens; vitamin D is not a reason to burn; heliotherapy for tuberculosis is not evidence for a beach strategy. What a journalist has to be able to read: every ancient sentence has a text, and every modern sentence has a date.

Forward-link from `how-a-suntan-became-desirable` only. Do not restamp `updatedDate` for that one line. No affiliate, no "ancient routine you can try," no lead-cosmetic how-to, no brand ranking.

## Loud packaging, restrained bodies — adjacent pitches, not approved articles

These are deliberately provocative **working headlines**. They punch at the
seller's rhetorical magic trick, never at users' bodies, fertility, trauma or
appearance. Commission only the ones a correspondent can ground in a primary
source; if the provocative framing outruns the evidence spin, change the
headline rather than laundering the claim. None should be an article adjacent
to a seller, coupon, certificate marketplace or dosage calculator.

- **"Your Tan Has No Address: the Peptide That Can't Find Your Beach Body."**
  The whole-body signal story, expanded from `a-drug-with-no-address`. Fix:
  this is a sharper distribution entrance, not a new dosing kinetics claim.
- **"The Mole Raid: a Hundred New Freckles, One Vanishing Warning Sign."**
  Explosive pigment case reports vs. proof of cancer causation, with the
  surveillance loss — not a melanoma diagnosis — as the lead. Toward a
  dermatology case-report read-through, not a repeat of `the-mole-problem`.
- **“Lab Tested” — Tested for What, Exactly? (published).**
  Ship as `/articles/lab-tested-is-not-safe/`; see the live article rather than
  a duplicate pitch here.
- **"The Gummy Bear Is Digesting Your Peptide."** Sequence, acid, peptidases
  and the psychological appeal of the needle-free product. Should be an
  additional oral-scam angle only if new products/regulatory testing make it
  distinct from `the-pill-that-wasnt`. Attribute any numbers to a paper, a regulator,
  or explicitly “the forums say”. Never present them as this site’s recommendation.
- **"A Yawn, a Stretch, an Eight-Hour Problem: the Tan's Receptor Family
  Reunion."** An authored history of the recorded reflex, from Dorr's three-man
  pilot through the case-report priapism record. Do not inflate an eight-hour
  self-experiment anecdote into a formal outcome or repeat anonymous anecdotes
  as clinical rates.
- **"Peach-Flavoured Pharmacology: the Vial Got a Cartoon."** How sweetness,
  emoji palettes and wellness fonts mediate risk perception. Should be anchored
  in platform listings and trading-standards records, not fabricate a flavor as
  evidence of legal noncompliance.
- **"The SPF tier list, ranked by how fast people betray them."** SPF 100 is last because it is last to be found out. Full brief above; culture cluster; not a protection ranking.
- **"Oil, sand, and a room that faced the sun."** Greek scrape, Roman sun room, American heirs. Full brief above. The ancient line is a misreading; do not launder it into a routine.
- **"The Agency Never Approved the Beach Episode."** Contrast FDA-medicine
  pages with the market's appropriation of regulatory vibes. Only with a
  documented agency event; never imply the FDA regulates the gray market's
  beach aesthetics.

**Commission status:** “Lab Tested — Tested for What, Exactly?” is published as
`/articles/lab-tested-is-not-safe/`. See the live file, not this pitch; it
anchors to ICH Q6A, TGA measured-content testing, and clearly labelled analog
studies of different falsified peptide products.

### Shipped investigation — oral pigmentation (14 Nov 2026)

**On `feat/oral-pigmentation`:** `/articles/the-mouth-is-in-the-record/`.
A reader arriving for protective, attractive melanin may also find pigment
where the tan was never meant to go. This is the dedicated case-led record for
"Melanotan II dark gums / mouth pigmentation / dark lips", not a repeat of the
side-effect ledger or the mole article. Inbound links are substantive additions
to `the-side-effect-ledger` and `the-nasal-spray-myth`.

- Primary case: Bonchev A, *Life* 2026, DOI `10.3390/life16020265`, PMC
  `PMC12942211`. Gum and inner-cheek pigmentation, follow-up after stopping,
  with partial rather than uniform resolution. Keep the existing earlier
  pigment, tobacco use and sunbed exposure in view. This is one observed
  patient, not a general recovery timeline.
- That case explicitly found no lip, tongue or palate pigmentation. "Dark
  lips" is a search phrase, not an MT-II effect created by this paper. A new
  lip or oral mark still merits an appropriate clinical assessment.
- Separate case: PMID `40210573`, oral mucosal melanoma in a young woman after
  an MT-II nasal spray. It is a documented case, not proof of causation, an
  incidence rate or evidence of comparative route safety. Brown
  drug-associated pigmentation is not itself a tumour diagnosis.
- Wolk et al. 2025 (PMID `40369390`) supports the broad oral-pigment
  differential and biopsy when indicated. NHS mouth-symptom guidance gives
  explicit escalation wording while noting that common symptoms usually have
  other explanations.
- Accessible SVG timeline, no reproduced patient photographs. No removal
  treatments; the new report explicitly lacks MT-II-specific treatment
  evidence. Route evidence is not compositional or causal evidence: a nasal
  spray-associated mouth mass does not prove a local mechanism; an
  injection-associated pigmentation case does not make injection safer.

## Priority 2.5 — Record format + The Mole Raid (SHIPPED 22 Nov 2026, branch feat/record-format)

- **Record entries — `/record/`.** Deviation 2 shipped: a dedicated `records`
  content collection (title, human-readable date, event date, filed/scheduled
  status, authority, jurisdiction, one primary source). 19 entries — 15 filed,
  4 scheduled — feeding `/record/` (index + entry pages), the RSS feed,
  `llms.txt`, and the `/sources/` page. The tracker cards now point at entries;
  the entries carry the primary source the cards never could.
- **The Mole Raid — `/articles/the-mole-raid/`.** Deviation 3 shipped: the
  flagship investigation — every published mole case in melanotan users, read
  in order against the literature for watching moles (Dorr 1996 → case reports
  → ugly duckling → total-body photography), anchored to `the-mole-problem`.
- **Corrections pass (logged on `/standards#corrections`).** The Schedule 9
  claim removed across 7 articles + the tracker (melanotan II is Schedule 4
  since Apr 2018 — both 2026 Poisons Standard editions confirm); LegitScript
  208% → 308%; DHSC answer dated 15 Dec 2025 (question tabled 3 Dec);
  CUV105 200 → 210 patients; unverified Feb-2026 HHS reshuffle card replaced
  with the verified 15 Apr 2026 Category-2 removals; Feb-2026 S9 card replaced
  with the 6 Jul 2026 FOI 26-3029 release; Apr 2018 Schedule 4 milestone added.

## Priority 3 — freshness & maintenance (ongoing, no new pages)

- **Regulatory tracker upkeep.** `/regulatory` currently maps FDA, EU,
  Australia, Canada, Denmark, Ireland, UK, and carries a "Last reviewed"
  date (added 26 Aug 2026; refreshed 4 Oct 2026; **refreshed 25 Oct 2026**
  to record LEO Pharma's 18 September 2026 close of the dersimelagon
  acquisition and to point at the new query pages). Refresh the date only when a jurisdiction or
  program actually changes status. **15 Nov 2026:** CUV107 did not start.
  The 6 November 2026 AGM (managing director’s address) moved first-patient
  treatment to February 2027 after a three-month protocol-validation delay.
  `/regulatory` and `the-pipeline-right-now` record that; the study is still
  upcoming. Next scheduled restamps: CUV105 readout (Dec 2026), CUV107
  first patient (Feb 2027), dersimelagon decision
  (~end Feb 2027 — a dated correction on `/articles/dersimelagon/`,
  not a new essay; procedure in `docs/DISTRIBUTION-FEB-2027.md`),
  FDA PCAC on MT-II compounding (~Feb 2027).
  **Restamp workflow:** the tracker's freshness is driven by a single
  `lastReviewedISO` constant at the top of `src/pages/regulatory.astro` —
  change that one ISO date and it updates both the visible "Last reviewed"
  label and the page's JSON-LD `dateModified`. In the same pass, add/flip
  the relevant `catalysts[]` entry, and bump the `updatedDate` frontmatter
  of any article whose body genuinely changed with the news (e.g.
  `the-pipeline-right-now`, `dersimelagon`) so the article-level
  freshness signal fires too — never as a mechanical refresh.
- **Timeline extension.** Add entries as afamelanotide indications expand
  and as any MC1R-agonist clinical news lands.
- **Science-article `updatedDate` passes** only when new primary literature
  materially changes a claim — not as a mechanical SEO refresh.

## Publishing checklist (per article)

1. Frontmatter: `title`, SERP-written `description` (≤160 chars), `pubDate`,
   correct `cluster`, `draft: false` when ready.
2. No cross-links to melanocortin.com or peptidehormone.com. This domain
   stays editorially independent.
3. Meta description fits the SERP snippet window (verify built output).
4. One original inline-SVG figure where it earns its place (house style —
   site fonts, no JS).
5. Ship on a branch → PR → merge to `main` (Vercel auto-deploys).
