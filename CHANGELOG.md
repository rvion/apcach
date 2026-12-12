# Changelog

## 0.7.0

The first release as rvlib-apcach: a TypeScript port of [apcach](https://github.com/antiflasher/apcach) 0.6.4, with the same API.

- **TypeScript source with types** on every function. Bun loads the source; `dist/index.js` is the built ESM for other runtimes.
- **culori 4** (was 3). The test suite now pins the original's results on culori 4, and it passes against the original's code too. culori 4 moves a few results a little (about 0.0003 in lightness), and one contrast in the suite by 0.34 Lc.
- **Same results as the original, closer than before.** A color given as a string stays in its own mode until it is measured, and a color out of P3 is rounded before it is mapped, as in the original. Before, a round trip through OKLCH could send the lightness search down another branch.
- **Fix:** `setContrast()` no longer changes the contrast of the color it was given.
- **Fix:** `apcachToCss()` returns a `string` and throws when culori cannot format the color, where it returned `undefined`.
- The README examples show what this version computes. The README names the licence of apca-w3, which is not MIT.
