import { describe, expect, it } from "vitest";
import { formatInstant } from "./format.js";

describe("formatInstant", () => {
  it("shows an instant in Swedish time, summer and winter", () => {
    expect(formatInstant("2026-07-01T10:00:00Z")).toBe("2026-07-01 12:00");
    expect(formatInstant(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01 00:30");
  });

  it("gives nothing for nothing, and leaves what is not a time as it is", () => {
    expect(formatInstant(null)).toBeNull();
    expect(formatInstant("snart")).toBe("snart");
  });
});
