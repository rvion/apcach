---
name: apcach TypeScript port
years: 2024
kind: fork
blurb: A TypeScript conversion of apcach, an open-source library that picks OKLCH colors for a target APCA or WCAG contrast. The original library is by Anton Lovchikov; this fork is the port.
tags: TypeScript, Bun, esbuild, culori
topics: color, accessibility, type-safety
slug: apcach-typescript
link-github: https://github.com/rvion/apcach
---

apcach computes a color with a given contrast against a background, in the OKLCH color space. In June 2024, while building a component system themed by its context, Rémi converted the JavaScript library to TypeScript over two days (44 commits) and offered the work upstream as a draft pull request. The color algorithms are the original author's; the fork is the port, the tests and the build.

## Worth a look

- **From one file to typed modules.** The single `index.js` was split into modules (calc, contrast, convert, scoring, light, clamp) with named types such as `ContrastModel`, `ColorSpace` and `HueExpr`, which keeps one bundled file as the output.
- **Tests on bun:test.** The test suite was moved to `bun:test` and split by contrast model and color space (APCA and WCAG, sRGB and P3), and esbuild builds the bundle in a few milliseconds.
