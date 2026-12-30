import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { build } from "../../spex/build.ts";
import { CATALOGUE } from "../../spex/catalogue.ts";
import { contrast, palette } from "../../spex/colours.ts";
import { type World, WORLDS } from "../../spex/worlds.ts";
import { fgvMessages } from "../i18n.js";
import { isDrawing } from "./spex-drawings.js";
import { SCENES } from "./spex-scenes.js";
import { THEMED_SPEX } from "./themes.js";

describe("the spex themes", () => {
  it("are generated from the catalogue as it is now", () => {
    for (const [file, content] of Object.entries(build())) {
      expect(readFileSync(file, "utf8") === content, `${file}: run npm run spex:build`).toBe(true);
    }
  });

  it("are one for each spex, oldest first", () => {
    const ids = CATALOGUE.map((theme) => theme.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual([...ids].sort());
    expect(THEMED_SPEX.map((spex) => spex.id)).toEqual(ids);
    for (const id of ids) {
      expect(id).toMatch(/^(19|20)\d\d-[a-z0-9-]+$/);
    }
  });

  it.each(CATALOGUE)("$id has colours that can be read, drawings and a scene", (theme) => {
    const c = palette(theme);

    expect(theme.colours).toHaveLength(5);
    expect(theme.props).toHaveLength(4);
    for (const colour of theme.colours) {
      expect(colour).toMatch(/^#[0-9a-f]{6}$/);
    }
    for (const surface of [c.page, c.card, c.muted, c.accent, c.far, c.near]) {
      for (const text of [c.ink, c.soft, c.link, c.bad]) {
        expect(contrast(text, surface), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    for (const [text, surface] of [
      [c["on-bar"], c.bar],
      [c["on-bar"], c["bar-deep"]],
      [c["on-side"], c.side],
      [c["on-side"], c["side-deep"]],
      [c["on-trim"], c.trim],
      [c["on-action"], c.action],
    ]) {
      expect(contrast(text, surface), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(c.line, c.card)).toBeGreaterThanOrEqual(3);
    expect(contrast(c["bar-line"], c.bar)).toBeGreaterThanOrEqual(3);
    for (const name of theme.props) {
      expect(isDrawing(name), name).toBe(true);
    }
    expect(!theme.scene || theme.scene === "none" || theme.scene in SCENES).toBe(true);
  });

  it("do not look the same as another in the same world", () => {
    const marks = CATALOGUE.map((theme) => `${theme.world} ${theme.props[0]}`);

    expect(marks.filter((mark, index) => marks.indexOf(mark) !== index)).toEqual([]);
  });

  it("have worlds with a font, a scene and a name in both languages", () => {
    for (const [name, world] of Object.entries(WORLDS) as [string, World][]) {
      expect(existsSync(`styles/fonts/${world.font[1]}`), world.font[1]).toBe(true);
      expect(!world.scene || world.scene in SCENES, name).toBe(true);
    }
    expect(Object.keys(fgvMessages.sv.spexWorlds).sort()).toEqual(Object.keys(WORLDS).sort());
    expect(Object.keys(fgvMessages.en.spexWorlds).sort()).toEqual(Object.keys(WORLDS).sort());
  });
});
