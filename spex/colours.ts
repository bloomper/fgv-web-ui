/** Colours for the spex themes: sRGB hex in and out, reckoned in OKLab. */
import type { SpexTheme } from "./catalogue.ts";

type Triple = readonly [number, number, number];

const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const channels = (hex: string) => [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));

function toLab(hex: string): Triple {
  const [r, g, b] = channels(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459075 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function toHex([lightness, a, b]: Triple): string {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return `#${[
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
    .map((c) =>
      Math.round(255 * gamma(Math.min(1, Math.max(0, c))))
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;
}

const luminance = (hex: string) => {
  const [r, g, b] = channels(hex);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG's contrast ratio. */
export function contrast(one: string, other: string): number {
  const [low, high] = [luminance(one), luminance(other)].sort((a, b) => a - b);

  return (high + 0.05) / (low + 0.05);
}

/** `share` of the first colour and the rest of the second, as `color-mix(in oklab, …)`. */
export function mix(one: string, other: string, share: number): string {
  const [a, b] = [toLab(one), toLab(other)];

  return toHex([0, 1, 2].map((i) => a[i] * share + b[i] * (1 - share)) as unknown as Triple);
}

/** The colour, made lighter or darker until it stands out enough from every one of the others. */
function readable(hex: string, against: string[], ratio: number, lighter: boolean): string {
  let [l, a, b] = toLab(hex);
  let result = hex;

  while (against.some((other) => contrast(result, other) < ratio) && l > 0 && l < 1) {
    l += lighter ? 0.01 : -0.01;
    if (l > 0.9 || l < 0.25) {
      a *= 0.96;
      b *= 0.96;
    }
    result = toHex([l, a, b]);
  }
  return result;
}

const PAPER = "#fffaf0";
const INK = "#17130f";
const on = (hex: string) => (contrast(hex, PAPER) >= contrast(hex, INK) ? PAPER : INK);

/** The colour, a little darker or lighter if text on it would be hard to read. */
const ground = (hex: string) => readable(hex, [on(hex)], 4.6, on(hex) === INK);

/** What is hovered or chosen on the colour: a shade of it further from its text, so that is still read. */
const deeper = (hex: string) => mix(hex, on(hex) === PAPER ? INK : PAPER, 0.78);

export const isDark = ({ colours: [page] }: SpexTheme) => luminance(page) < 0.18;

/** Every colour of a theme. The keys become `--sx-…` in the CSS. */
export function palette(theme: SpexTheme) {
  const [page] = theme.colours;
  const [bar, side, trim, action] = theme.colours.slice(1).map(ground);
  const dark = isDark(theme);
  const ink = dark ? mix(PAPER, page, 0.96) : mix(INK, page, 0.93);
  const card = dark ? mix(page, "#ffffff", 0.91) : mix(page, "#ffffff", 0.35);
  const muted = dark ? mix(page, "#ffffff", 0.86) : mix(page, INK, 0.94);
  const accent = mix(card, trim, dark ? 0.8 : 0.76);
  // What stands at the foot of the page, close to the page's own colour as text lies on it
  const shade = dark ? mix("#ffffff", trim, 0.6) : mix(trim, side, 0.6);
  const far = mix(page, shade, dark ? 0.9 : 0.87);
  const near = mix(page, shade, dark ? 0.84 : 0.79);
  const surfaces = [page, card, muted, accent, far, near];

  return {
    page,
    ink,
    card,
    muted,
    accent,
    soft: readable(mix(ink, page, 0.72), surfaces, 4.6, dark),
    link: readable(dark ? trim : action, surfaces, 4.6, dark),
    bad: readable(dark ? "#ff9c8f" : "#a31a17", surfaces, 4.6, dark),
    // Frames of fields and buttons, which must be seen
    line: readable(trim, [page, card], 3.1, dark),
    bar,
    "on-bar": on(bar),
    "bar-deep": deeper(bar),
    side,
    "side-deep": deeper(side),
    "on-side": on(side),
    trim,
    "on-trim": on(trim),
    action,
    "on-action": on(action),
    // The trim on the header and in the sidebar
    "bar-line": readable(trim, [bar], 3.1, on(bar) === PAPER),
    far,
    near,
  };
}

export type Palette = ReturnType<typeof palette>;
