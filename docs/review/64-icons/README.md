# Daybook at 16 px

> The images below were removed from the working tree. Restore them from commit `0053fce`; see [docs/review/README.md](../README.md).

Chromium at 1×, from left to right — SVG, ICO, Apple touch, 192 px, 512 px and maskable 512 px. Each strip shows the browser render above a fivefold nearest-neighbour enlargement of the same pixels.

## Before cropping

![Six square icons with enlarged pixels](icons-before.png)

## After circular cropping

![Six circular icons with enlarged pixels](icons-after.png)

The disc and page fold remain distinguishable at tab size. The maskable mark reaches 34.7% of the canvas width from the centre, within the 40% safe radius. Both page tips survive the crop. The artwork is unchanged.
