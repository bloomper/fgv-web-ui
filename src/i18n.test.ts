import {describe, expect, it} from "vitest";
import {fgvMessages, withFgvMessages} from "./i18n.js";

const keys = (value: unknown, prefix = ""): string[] =>
    typeof value === "object" && value !== null
        ? Object.entries(value).flatMap(([key, inner]) => keys(inner, `${prefix}${key}.`))
        : [prefix.slice(0, -1)];

describe("fgvMessages", () => {
    it("has the same keys in Swedish and English", () => {
        expect(keys(fgvMessages.en).sort()).toEqual(keys(fgvMessages.sv).sort());
    });

    it("adds the shell's texts under FgvUi and keeps the application's own", () => {
        const messages = withFgvMessages("en", {Meta: {title: "Spexify"}});

        expect(messages.Meta.title).toBe("Spexify");
        expect(messages.FgvUi.close).toBe("Close");
    });

    it("falls back to Swedish for a locale it does not have", () => {
        expect(withFgvMessages("de", {}).FgvUi.close).toBe("Stäng");
    });
});
