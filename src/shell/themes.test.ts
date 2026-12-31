import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { fgvMessages } from "../i18n.js";
import {
  isThemeChoice,
  resolveTheme,
  spexOf,
  themeBase,
  themeCookieDomain,
  themeFromCookies,
  THEMED_SPEX,
  THEMES,
  wearSpex,
  wornSpex,
} from "./themes.js";

describe("themes", () => {
  it("names every theme in both languages", () => {
    const names = [...THEMES.map((theme) => theme.name), "system", "surprise"].sort();

    expect(Object.keys(fgvMessages.sv.themes).sort()).toEqual(names);
    expect(Object.keys(fgvMessages.en.themes).sort()).toEqual(names);
  });

  it("gives what knows only light and dark the theme's base", () => {
    expect(themeBase("theme-curtain")).toBe("dark");
    expect(themeBase("theme-poster")).toBe("light");
    expect(themeBase("surprise")).toMatch(/^(light|dark)$/);
    expect(themeBase("light")).toBe("light");
    expect(themeBase("system")).toBe("system");
    expect(themeBase("neon")).toBeUndefined();
    expect(themeBase(undefined)).toBeUndefined();
    expect(isThemeChoice("theme-royal")).toBe(true);
    expect(isThemeChoice("neon")).toBe(false);
  });

  it("has another spex each day, and all of them in turn", () => {
    const day = 86_400_000;
    const turn = THEMED_SPEX.map((_, index) => spexOf("surprise", index * day)!);

    // Should this fail, the number of spex has become a multiple of SPEX_STEP: change it to another prime
    expect(new Set(turn).size).toBe(THEMED_SPEX.length);
    expect(spexOf("surprise", day + 5)).toBe(spexOf("surprise", 2 * day - 1));
    expect(resolveTheme("surprise", 0)).toBe(turn[0].theme);
    expect(resolveTheme("dark")).toBe("dark");
  });

  it("knows a chosen spex, and the light or dark theme that wears it", () => {
    expect(isThemeChoice("spex-1997-ali-baba")).toBe(true);
    expect(isThemeChoice("spex-1997-nobody")).toBe(false);
    expect(themeFromCookies("theme=spex-1996-nobel")).toBe("spex-1996-nobel");
    expect(resolveTheme("spex-1997-ali-baba")).toBe("theme-spex-dark");
    expect(themeBase("spex-1997-ali-baba")).toBe("dark");
    expect(themeBase("spex-1996-nobel")).toBe("light");
  });

  it("puts the spex on the root element, and takes it off again", () => {
    const changed = vi.fn();
    const stop = wornSpex.subscribe(changed);

    wearSpex("spex-1997-ali-baba");
    expect(document.documentElement.dataset).toMatchObject({ spex: "1997-ali-baba", spexWorld: "orient" });
    expect(wornSpex.get()).toBe("1997-ali-baba");
    wearSpex("dark");
    expect(document.documentElement.dataset.spex).toBeUndefined();
    expect(document.documentElement.dataset.spexWorld).toBeUndefined();
    expect(changed).toHaveBeenCalledTimes(2);
    stop();
  });

  it("gives every theme a stylesheet that says whether it is light or dark, as the list does", () => {
    const styles = readFileSync("styles/fgv.css", "utf8");

    for (const { name, base } of THEMES.filter((theme) => theme.name.startsWith("theme-"))) {
      const file = `spex/${name.slice(6)}.css`;

      expect(styles).toContain(`@import "./${file}";`);
      const css = readFileSync(`styles/${file}`, "utf8");
      const variant = /@custom-variant dark .*/.exec(styles)![0];

      expect(variant.includes(`.${name}`), `${name} in the dark variant`).toBe(base === "dark");
      expect(css).toContain(`:root.${name} {\n  color-scheme: ${base} !important;`);
      for (const [, font] of css.matchAll(/url\("\.\.\/(fonts\/[^"]+)"\)/g)) {
        expect(existsSync(`styles/${font}`), font).toBe(true);
      }
    }
  });

  it("shares the cookie between the applications' hosts, and nowhere wider", () => {
    expect(themeCookieDomain("spexipedia.fgv.nu")).toBe("fgv.nu");
    expect(themeCookieDomain("spexipedia.fgv.local.nu")).toBe("fgv.local.nu");
    expect(themeCookieDomain("fgv.nu")).toBeUndefined();
    expect(themeCookieDomain("localhost")).toBeUndefined();
    expect(themeCookieDomain("192.168.1.10")).toBeUndefined();
  });

  it("reads the shared cookie rather than an older one of the application's own", () => {
    expect(themeFromCookies("theme=dark; locale=sv; theme=theme-royal")).toBe("theme-royal");
    expect(themeFromCookies("mytheme=dark; locale=sv")).toBeUndefined();
    expect(themeFromCookies("theme=neon")).toBeUndefined();
  });

  it("knows the same paper in the dark variant as in the spex theme", () => {
    const paper = /:root\.theme-curtain\s+:is\(([^)]*\[data-slot="alert"\][^)]*)\)/.exec(
      readFileSync("styles/spex/curtain.css", "utf8")
    )![1];
    const variant = /@custom-variant dark .*?:where\(:not\((.*?)\):not\((.*?)\)/.exec(
      readFileSync("styles/fgv.css", "utf8")
    )!;
    const list = (text: string) => text.split(",").map((selector) => selector.trim());

    expect(list(variant[1])).toEqual(list(paper));
    expect(list(variant[2])).toEqual(list(paper).map((selector) => `${selector} *`));
  });
});
