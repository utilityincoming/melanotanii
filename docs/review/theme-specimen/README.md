# Specimen sheet · theme review

> The images below were removed from the working tree. Restore them from commit `0053fce`; see [docs/review/README.md](../README.md).

The headline leads. Moving the existing eyebrow below it keeps all three editorial labels together and gives them a rule between the thesis and the introduction. The hero reaches 4rem at 1280px. The single column becomes two at 768px.

The six pigment swatches run across the viewport just before the closing passage on the homepage, timeline and regulatory page. Elsewhere they end the reading column above the footer. Numbers identify positions in the palette. They carry no clinical meaning. Labels sit on paper, clear of the colour.

| 320px · light | 320px · dark |
| --- | --- |
| ![Light closing scale and open question](horizon-320-light.png) | ![Dark closing scale and open question](horizon-320-dark.png) |

## Full-page comparisons

Chromium 156 at 1×, with reduced motion, loaded fonts and decoded images. Baseline commit `690b63a` used the original Google Fonts stylesheet and its font files cached for the capture. The new build used local fonts under the updated CSP. The images are lossless. The two 390px homepage pairs use PNG because their height exceeds WebP’s limit.

| Page | Viewport | Light | Dark |
| --- | --- | --- | --- |
| `/` | 390 × 844 | [before](home/390-light-before.png) · [after](home/390-light-after.png) | [before](home/390-dark-before.png) · [after](home/390-dark-after.png) |
| `/` | 768 × 1024 | [before](home/768-light-before.webp) · [after](home/768-light-after.webp) | [before](home/768-dark-before.webp) · [after](home/768-dark-after.webp) |
| `/` | 1440 × 960 | [before](home/1440-light-before.webp) · [after](home/1440-light-after.webp) | [before](home/1440-dark-before.webp) · [after](home/1440-dark-after.webp) |
| `/articles/not-melatonin/` | 390 × 844 | [before](article/390-light-before.webp) · [after](article/390-light-after.webp) | [before](article/390-dark-before.webp) · [after](article/390-dark-after.webp) |
| `/articles/not-melatonin/` | 768 × 1024 | [before](article/768-light-before.webp) · [after](article/768-light-after.webp) | [before](article/768-dark-before.webp) · [after](article/768-dark-after.webp) |
| `/articles/not-melatonin/` | 1440 × 960 | [before](article/1440-light-before.webp) · [after](article/1440-light-after.webp) | [before](article/1440-dark-before.webp) · [after](article/1440-dark-after.webp) |
| `/record/2026-08-17-tga-dosing-alert/` | 390 × 844 | [before](record/390-light-before.webp) · [after](record/390-light-after.webp) | [before](record/390-dark-before.webp) · [after](record/390-dark-after.webp) |
| `/record/2026-08-17-tga-dosing-alert/` | 768 × 1024 | [before](record/768-light-before.webp) · [after](record/768-light-after.webp) | [before](record/768-dark-before.webp) · [after](record/768-dark-after.webp) |
| `/record/2026-08-17-tga-dosing-alert/` | 1440 × 960 | [before](record/1440-light-before.webp) · [after](record/1440-light-after.webp) | [before](record/1440-dark-before.webp) · [after](record/1440-dark-after.webp) |
| `/articles/` | 390 × 844 | [before](articles/390-light-before.webp) · [after](articles/390-light-after.webp) | [before](articles/390-dark-before.webp) · [after](articles/390-dark-after.webp) |
| `/articles/` | 768 × 1024 | [before](articles/768-light-before.webp) · [after](articles/768-light-after.webp) | [before](articles/768-dark-before.webp) · [after](articles/768-dark-after.webp) |
| `/articles/` | 1440 × 960 | [before](articles/1440-light-before.webp) · [after](articles/1440-light-after.webp) | [before](articles/1440-dark-before.webp) · [after](articles/1440-dark-after.webp) |

## Contrast

WCAG relative luminance from computed sRGB values in Chromium. Each ratio compares the row foreground with the column background. Paper carries headings, body, captions and scale numbers. Surface covers panels and answer cards. Raised covers the footer and card hover or keyboard focus. The table includes all strand accents on all three backgrounds so either interaction state can be checked. Body and metadata need 4.5∶1, large text 3∶1.

### Light

| Text | Paper `#FBFAF7` | Surface `#fff` | Raised `#efeae2` |
| --- | ---: | ---: | ---: |
| Ink `#201d29` | 15.85∶1 | 16.55∶1 | 13.82∶1 |
| Soft ink `#57525d` | 7.26∶1 | 7.58∶1 | 6.33∶1 |
| Mission `#414077` | 9.04∶1 | 9.44∶1 | 7.88∶1 |
| Market `#8e472f` | 6.51∶1 | 6.79∶1 | 5.67∶1 |
| Approval `#2f6256` | 6.70∶1 | 6.99∶1 | 5.84∶1 |

Primary button text uses paper on ink at 15.85∶1 and paper on soft ink at 7.26∶1 on hover.

### Dark

| Text | Paper `#191823` | Surface `#232230` | Raised `#2d2b3b` |
| --- | ---: | ---: | ---: |
| Ink `#f6f1e8` | 15.60∶1 | 13.90∶1 | 12.28∶1 |
| Soft ink `#c4bcc8` | 9.51∶1 | 8.47∶1 | 7.48∶1 |
| Mission `#c4bafa` | 9.82∶1 | 8.75∶1 | 7.73∶1 |
| Market `#f2a98c` | 9.05∶1 | 8.06∶1 | 7.12∶1 |
| Approval `#9bd4c1` | 10.52∶1 | 9.37∶1 | 8.28∶1 |

Primary button text uses paper on ink at 15.60∶1 and paper on soft ink at 9.51∶1 on hover.

The rust text passes on every light surface, including hover. The light-ground scientific illustrations retain their original pigments in both themes. The scale alone raises the dark floor from `#241A12` (1.03∶1) to `#99673F` (3.65∶1) against `#191823`.

| Swatch | Light | Dark | Dark swatch against paper |
| --- | --- | --- | ---: |
| 01 | `#F3DCC8` | `#F3DCC8` | 13.28∶1 |
| 02 | `#E4B98F` | `#EAC39E` | 10.70∶1 |
| 03 | `#C08A5A` | `#DAAA7E` | 8.39∶1 |
| 04 | `#8A5A34` | `#C79263` | 6.45∶1 |
| 05 | `#55351D` | `#B47C50` | 4.97∶1 |
| 06 | `#241A12` | `#99673F` | 3.65∶1 |

## Layout and keyboard checks

- At 320px each step occupies one sixth of the viewport. The 13px labels and centre ticks fit without horizontal scrolling. At larger text sizes the strip can scroll independently.
- Swept the 98 built HTML pages at 320, 768 and 1440px for page overflow, heading tracking, scale width and duplicate font preloads. Checked the homepage in both schemes at 320, 390, 767, 768, 1024, 1280 and 1440px. The homepage H1 measures 37.3, 38.4 and 64px at the three review widths. The diagram heading measures 28, 28 and 36px. The Record and strand section headings measure 30, 30 and 40px.
- Tab reaches the skip link and the timeline CTA. The square 2px outline has 3px of separation. The ordering switches expose focus on the selected label and follow the arrow keys. See the [light](focus-1440-light.webp) and [dark](focus-1440-dark.webp) keyboard captures.
- All four WOFF2 faces loaded locally. Only Spectral Semibold is preloaded. Spectral Regular and Semibold derive from the repository faces, [Spectral Italic](https://fonts.gstatic.com/s/spectral/v15/rnCt-xNNww_2s0amA9M8kn0.ttf) from the previous stylesheet and [Archivo](https://github.com/google/fonts/tree/main/ofl/archivo) from the variable font at normal width, weights 400–700. Both OFL notices are in [the font directory](../../../src/assets/fonts/).
- Compared rendered copy, titles, descriptions and JSON-LD with the baseline on every page, allowing only the moved eyebrow and the six scale values. Build, SEO, voice, title checks and all five regression tests passed.

## Future hero study

The current hero is already an inline SVG. The amber vial in the Record section is the raster. For a future replacement, try a two-panel specimen sheet with the frog assay on the left and the human receptor study on the right. Draw the pond surface straight through the gutter into the second panel as the date rule. Keep the existing dates and citations, with a visible break between the experiments. The break matters because neither experiment established human sun protection. Leave both current assets in place for this pass.
