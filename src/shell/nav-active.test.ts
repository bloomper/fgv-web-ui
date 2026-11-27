import {describe, expect, it} from "vitest";
import {isWithin} from "./nav-active.js";

describe("isWithin", () => {
    it("matches the page itself and the pages beneath it", () => {
        expect(isWithin("/spexare", "/spexare")).toBe(true);
        expect(isWithin("/spexare/123", "/spexare")).toBe(true);
        expect(isWithin("/spexare/123/edit", "/spexare/")).toBe(true);
    });

    it("does not match a page that only starts with the same letters", () => {
        expect(isWithin("/spexarekort", "/spexare")).toBe(false);
    });

    it("matches the start page only on itself", () => {
        expect(isWithin("/", "/")).toBe(true);
        expect(isWithin("/spexare", "/")).toBe(false);
    });
});
