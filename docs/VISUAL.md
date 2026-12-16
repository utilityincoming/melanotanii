# Tan Lines visual standard

The homepage strand diagram is the master drawing. One origin branches into three histories. Violet follows the unfulfilled photoprotection mission and ends in an open circle. Rust follows the market. Green follows approved medicines. A solid terminal marks an observed endpoint. A strand label accompanies its colour.

The palette lives in [visual.ts](../src/data/visual.ts). Paper carries the page. Ink carries headlines and reading text. Soft ink carries dates, legends and captions. Scientific plates keep a light ground in either theme. The six pigment stops run light to dark in their recorded order.

Spectral sets the masthead, display headings and long-form reading where the template calls for serif text. Archivo sets labels, captions and interface copy. Uppercase belongs to eyebrows and legends. Use sentence case for headings, controls and captions. Use multiples of 8 px for layout spacing, with smaller optical adjustments inside labels. Social cards reserve 58 px at every edge.

| Device | Allowed | Forbidden |
| --- | --- | --- |
| Pigment scale | Full-bleed signature bar, short rule, icon field | Behind body text or used as a clinical severity key |
| Three branching lines | Homepage master, strand navigation, explanatory art about the three histories | Decorative backgrounds behind reporting |
| Open terminal | Unfinished mission, its social card and the closing motif | Filed decisions or approved indications |
| Strand accent | Eyebrow, rule, diagram path and keyed legend | Body paragraphs or colour as the only status label |
| Scientific plate | Evidence figures with named axes or labels, caption and accessible description | Decorative evidence claims |
| Record illustration | Section opener with an observational caption | Within a clinical image series as if it were documentary evidence |

## Data charts

Start a bar at zero. If a different baseline is necessary, explain the choice beside the axis. Name the measured quantity and put its units on the axis. Label each mark with its value once. A common scale lets the reader compare lengths directly.

Put the primary source on its own line in the figure caption and link the document cited in the reporting. Use flat marks on the plate ground. Three-dimensional perspective, gradient fills and shadows distort the comparison.

The [holiday diary chart](../src/content/articles/the-spf-tier-list.md) shows two groups on the same hours-per-day axis. Its caption identifies what the researchers measured.

## Illustration register

Use the [homepage frog and amber vial](../src/pages/index.astro) as the visual references. Draw the contours first. The outlines should distinguish each subject even before colour is added. Keep the ground light in both themes. Use thin washes of fill for pigment, material or shadow. Avoid stock imagery and photorealism.

Commission a drawing when the reader needs to see an object or a spatial relationship. Use a chart for measured trial outcomes. For each new illustration, name and link the source document in the caption, including the relevant section when available. Describe the drawn objects, their positions and visible markings in the alt text.

- **Interpretive illustration.** The frog faces a human profile across twelve years of research. The caption identifies the experiment and states why the result cannot establish sun protection in humans. The [companion studies](proposals/home-graphics.md#companion-illustrations) show how to pair a scene with a specific claim.
- **Record illustration.** The vial caption links section 16 of the FDA’s 2019 Scenesse label. Draw only details supported by the document and disclose material omissions, as in the [TGA alert illustration](../src/content/records/2026-08-17-tga-dosing-alert.md).

## Publication mark

Daybook pairs a sun disc with two open pages. Together they also draw a reader. Use the shared silhouette from [daybook.ts](../src/lib/daybook.ts) beside the Spectral masthead and in the share-card signature. The browser and app icons use paper on ink. Keep the central fold open at tab size and both page tips inside the safe circle on maskable surfaces.

## Figure captions

1. **Kicker.** Use “Interpretive illustration” for a schematic, “Record illustration” for an object drawn from a document, or “Evidence figure” for published observations, data or a comparison of documented requirements.
2. **Claim.** Write one sentence in plain nouns naming what the plate shows. Give a measured result its unit and population.
3. **Limit.** Add one sentence when the material could invite a stronger inference than the evidence supports. A mechanism needs a boundary on clinical inference. For a comparison, state what the columns cannot measure. A dated catalogue of papers can stand alone. A source line gives provenance and cannot substitute for a needed limit.

Keep source lines and links below the claim and limit. Alt text and SVG descriptions describe visible objects, labels and spatial relationships. Put interpretation in the caption. Use EditorialFigure in Astro and the matching figure-label and figure-claim elements in Markdown.
