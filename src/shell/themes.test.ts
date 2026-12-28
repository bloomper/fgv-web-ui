import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { fgvMessages } from "../i18n.js";
import { isThemeChoice, themeBase, themeCookieDomain, themeFromCookies, THEMES } from "./themes.js";

describe("themes", () => {
  it("names every theme in both languages", () => {
    const names = [...THEMES.map((theme) => theme.name), "system"].sort();

    expect(Object.keys(fgvMessages.sv.themes).sort()).toEqual(names);
    expect(Object.keys(fgvMessages.en.themes).sort()).toEqual(names);
  });

  it("gives what knows only light and dark the theme's base", () => {
    expect(themeBase("spex")).toBe("dark");
    expect(themeBase("light")).toBe("light");
    expect(themeBase("system")).toBe("system");
    expect(themeBase("neon")).toBeUndefined();
    expect(themeBase(undefined)).toBeUndefined();
    expect(isThemeChoice("spex")).toBe(true);
    expect(isThemeChoice("neon")).toBe(false);
  });

  it("shares the cookie between the applications' hosts, and nowhere wider", () => {
    expect(themeCookieDomain("spexipedia.fgv.nu")).toBe("fgv.nu");
    expect(themeCookieDomain("spexipedia.fgv.local.nu")).toBe("fgv.local.nu");
    expect(themeCookieDomain("fgv.nu")).toBeUndefined();
    expect(themeCookieDomain("localhost")).toBeUndefined();
    expect(themeCookieDomain("192.168.1.10")).toBeUndefined();
  });

  it("reads the shared cookie rather than an older one of the application's own", () => {
    expect(themeFromCookies("theme=dark; locale=sv; theme=spex")).toBe("spex");
    expect(themeFromCookies("mytheme=dark; locale=sv")).toBeUndefined();
    expect(themeFromCookies("theme=neon")).toBeUndefined();
  });

  it("knows the same paper in the dark variant as in the spex theme", () => {
    const paper = /:root\.spex\s+:is\(([^)]*\[data-slot="alert"\][^)]*)\)/.exec(
      readFileSync("styles/spex.css", "utf8")
    )![1];
    const variant = /@custom-variant dark .*?:not\((.*?)\):not\((.*?)\)/.exec(readFileSync("styles/fgv.css", "utf8"))!;
    const list = (text: string) => text.split(",").map((selector) => selector.trim());

    expect(list(variant[1])).toEqual(list(paper));
    expect(list(variant[2])).toEqual(list(paper).map((selector) => `${selector} *`));
  });
});
