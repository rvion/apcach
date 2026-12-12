# rvlib-apcach

Compose colors with a target contrast. You ask for a contrast (APCA or WCAG 2) against a background, a chroma and a hue, and it finds the lightness in OKLCH that meets it, in sRGB or Display P3.

This is a TypeScript port of [apcach](https://github.com/antiflasher/apcach), with the same API and the same results:

- **Types** on every function, from the source itself.
- **culori 4.** Its test suite passes against the original's results on culori 4, value for value.
- **One fix:** `setContrast()` returns a new color and leaves the color it was given as it was (the original changed its contrast in place).

## Install

```bash
bun add rvlib-apcach
# or: npm install rvlib-apcach
```

Bun loads the TypeScript source; other runtimes and bundlers load the built ESM in `dist/`.

## API

<img src="https://raw.githubusercontent.com/antiflasher/apcach/main/img/api-composing.png" alt="composing colors using apcach">

### Color on a white background

For composing a color that you are going to use as a foreground color (for text or icons) on white background, use a short notation:

```js
import { apcach } from "rvlib-apcach";
apcach(60, 0.2, 145); // oklch(62.52% 0.2 145)
```

Parameters are:

- desired contrast ratio (the same with APCA 0...108)
- chroma (the same with oklch 0...0.37)
- hue (the same with oklch 0...360)

(Follow to [Apcach color conversion to CSS](#apcach-color-conversion-to-CSS) section to see how to convert apcach to a CSS color)

> BEWARE: apcach always returns a result even if the color doesn't exist in any color spaces. Use [maxChroma(capValue)](#maximum-chroma) if you need to be sure the returned result is a real color.

### Color on a black background

For composing a foreground color on black background, use `crToBlack()` function:

```js
import { apcach, crToBgBlack } from "rvlib-apcach";
apcach(crToBgBlack(60), 0.2, 145); // oklch(73.83% 0.2 145)
```

### Color on a custom background

For custom composing a foreground color on a custom background, use `crToBg()` function:

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#E8E8E8", 60), 0.2, 145); // oklch(52.64% 0.2 145)
```

Parameters in `crToBg()` function are:

- background color (opaque colors only in one of these formats: `oklch`, `oklab`, `display-p3`, `lch`, `lab`, `hex`, `rgb`, `hsl`, `p3`)
- desired contrast ratio (the same with APCA 0...108)

> Pro tip: When working in Figma with `display-p3` profile, use colors in `display-p3` format instead of `hex`.

### Background color

APCA calculates contrast differently depending on color position – on the background or in the foreground. So if you want to compose a color and use in on background, use `crToFg()` function:

```js
import { apcach, crToFg } from "rvlib-apcach";
apcach(crToFg("white", 60), 0.2, 145); // oklch(66.03% 0.2 145)
```

Parameters in `crToFg()` function are:

- foreground color (opaque colors only in one of these formats: `oklch`, `oklab`, `display-p3`, `lch`, `lab`, `hex`, `rgb`, `hsl`, `p3`)
- desired contrast ratio (the same with APCA 0...108)

> Pro tip: When working in Figma with `display-p3` profile, use colors in `display-p3` format instead of `hex`.

### Maximum chroma

Use `maxChroma()` function instead of a static value for finding the most saturated color with given hue and contrast ratio:

```js
import { apcach, maxChroma } from "rvlib-apcach";
apcach(crToFg("white", 60), maxChroma(), 145); // oklch(65.04% 0.28 145)
```

The `maxChroma()` accepts a value for limiting the highest possible value:

```js
import { apcach, maxChroma } from "rvlib-apcach";
apcach(crToFg("white", 60), maxChroma(0.25), 145); // oklch(65.43% 0.25 145)
apcach(crToFg("white", 60), maxChroma(0.25), 200); // oklch(66.11% 0.15 200)
```

### Color manipulations

Having a color in apcach format, you can adjust its contrast, chroma, or hue by using these functions:

**Contrast**

```js
import { apcach, setContrast } from "rvlib-apcach";
let color = apcach(60, 0.2, 145); // oklch(62.52% 0.2 145)
// Absolute value
setContrast(color, 70); // oklch(55.43% 0.2 145)
// Relative value
setContrast(color, (cr) => cr + 10); // oklch(55.43% 0.2 145)
```

Parameters in `setContrast()` function are:

- color you want to adjust
- contrast value:
  - Absolute: `Number` 0...108
  - Relative: `cr => cr + DELTA`. The resulting value will be auto-clipped by range 0...108

**Chroma**

```js
import { apcach, setChroma } from "rvlib-apcach";
let color = apcach(60, 0.2, 145); // oklch(62.52% 0.2 145)
// Absolute value
setChroma(color, 0.1); // oklch(63.64% 0.1 145)
// Relative value
setChroma(color, (c) => c - 0.1); // oklch(63.64% 0.1 145)
```

Parameters in `setChroma()` function are:

- color you want to adjust
- chroma value:
  - Absolute: `Number` 0...0.37
  - Relative: `c => c + DELTA`. The resulting value will be auto-clipped by range 0...0.37

**Hue**

```js
import { apcach, setHue } from "rvlib-apcach";
let color = apcach(60, 0.2, 145); // oklch(62.52% 0.2 145)
// Absolute value
setHue(color, 300); // oklch(66.6% 0.2 300)
// Relative value
setHue(color, (h) => h + 155); // oklch(66.6% 0.2 300)
```

Parameters in `setHue()` function are:

- color you want to adjust
- hue value
  - Absolute: `Number` 0...360
  - Relative: `h => h + DELTA`. The resulting value will be auto-clipped by range 0...360

### apcach color conversion to CSS

Once the color is composed, convert it into one of the CSS formats and use it as usual:

```js
import { apcach, apcachToCss } from "rvlib-apcach";
let color = apcach(60, 0.2, 145);
apcachToCss(color, "oklch"); // oklch(62.52% 0.2 145)
apcachToCss(color, "hex"); // #00a529
apcachToCss(color, "p3"); // color(display-p3 0.2789 0.6356 0.24)
apcachToCss(color, "figma-p3"); // #47a23d
```

Parameters in `apcachToCss()` function are:

- color in the apcach format you want to convert
- format (supported: `oklch`, `rgb`, `hex`, `p3`, `figma-p3`)

> Pro tip: When working in Figma with `display-p3` profile convert apcach to `figma-p3` which basically is `hex` stretch to p3 space.

### CSS color conversion to apcach

The apcach format can be restored from color in CSS format using the function `cssToApcach()`:

```js
import { apcach, cssToApcach } from "rvlib-apcach";
let cssColor = "oklch(70% 0.1 200)";
let comparingColor = "#fff";
let apcachColor = cssToApcach(cssColor, { bg: comparingColor });
apcachToCss(apcachColor, "oklch"); // oklch(69.92% 0.1 200)
```

Parameters in `cssToApcach()` function are:

- color in CSS format that you want to convert to apcach format
- commaring color:
  - if it's on the background position: `bg : comparingColor` (supported formats: `oklch`, `oklab`, `display-p3`, `lch`, `lab`, `hex`, `rgb`, `hsl`, `p3`)
  - if it's in the foreground position: `fg : comparingColor`

### APCA vs WCAG

All contrast functions accept the contrast model as a parameter. When not specified, APCA is used. Use this parameter to specify the contrast model that apcach will use for color composition.

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#E8E8E8", 60, "apca"), 0.2, 145); // oklch(52.64% 0.2 145)
```

So if you need a color calculated based on WCAG, use `wcag` keyword:

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#E8E8E8", 4.5, "wcag"), 0.2, 145); // oklch(49.64% 0.2 145)
```

Supported values: `apca`, `wcag`

> Pro tip: Don't forget to adjust the contrast amount. APCA's scale goes from 8 to 108, and WCAG scale goes from 1 to 21

### Search direction

You can specify if you need a color lighter or darker than the comparing one (bg or fg color you provide for calculation). The default value is `auto` which means apcach will try to find either darker or lighter color with the desired contrast ratio.

Lighter color search:

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#00A3FF", 40, "apca", "lighter"), 0.2, 145, 100, "p3"); // oklch(89.63% 0.2 145)
```

Darker color search:

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#00A3FF", 40, "apca", "darker"), 0.2, 145, 100, "p3"); // oklch(34.59% 0.2 145)
```

Supported values: `lighter`, `darker`, `auto`

### SRGB vs P3 colors

You can specify if you need a color in `P3` or `SRGB` color space. The default value is `p3`.

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("color(display-p3 0.000 0.639 1.000)", 40), 0.1, 145, 100, "p3"); // oklch(35.73% 0.1 145)
```

```js
import { apcach, crToBg } from "rvlib-apcach";
apcach(crToBg("#00A3FF", 40), 0.1, 145, 100, "srgb"); // oklch(35.78% 0.1 145)
```

> Pro tip: When working in Figma with `display-p3` profile, use colors in `display-p3` format instead of `hex`.

## Licences

- rvlib-apcach is MIT, as the original apcach: the original copyright notice stays in [LICENSE](LICENSE).
- It depends on [culori](https://github.com/Evercoder/culori) (MIT), [wcag-contrast](https://github.com/tmcw/wcag-contrast) (BSD-2-Clause) and [apca-w3](https://github.com/Myndex/apca-w3). apca-w3 has its own licence, the « Limited W3 License »: it is free of royalty to predict the contrast of web content, under the terms of [its LICENSE.md](https://github.com/Myndex/apca-w3/blob/master/LICENSE.md). Read it before you use APCA for something else.
