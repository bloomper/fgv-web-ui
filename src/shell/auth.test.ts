import { describe, expect, it } from "vitest";
import { appendLogoutParams, loginHref, normalizeTheme, returnPath, silentLoginHref } from "./auth.js";

describe("normalizeTheme", () => {
  it("accepts known themes only", () => {
    expect(normalizeTheme("dark")).toBe("dark");
    expect(normalizeTheme("light")).toBe("light");
    expect(normalizeTheme("system")).toBe("system");
    // Keycloak has no spex themes; it gets the one each is based on
    expect(normalizeTheme("theme-curtain")).toBe("dark");
    expect(normalizeTheme("theme-poster")).toBe("light");
    expect(normalizeTheme("neon")).toBeUndefined();
    expect(normalizeTheme(undefined)).toBeUndefined();
  });
});

describe("appendLogoutParams", () => {
  const endSession = "https://kc.example/realms/r/protocol/openid-connect/logout";

  it("returns the URL untouched when there is nothing to append", () => {
    expect(appendLogoutParams(endSession)).toBe(endSession);
  });

  it("appends locale and theme", () => {
    const url = new URL(appendLogoutParams(endSession, "sv", "dark"));

    expect(url.searchParams.get("ui_locales")).toBe("sv");
    expect(url.searchParams.get("theme")).toBe("dark");
  });

  it("preserves the params Better Auth already put on the URL", () => {
    const withHint = `${endSession}?id_token_hint=abc&post_logout_redirect_uri=https%3A%2F%2Fapp.example`;

    const url = new URL(appendLogoutParams(withHint, "en"));

    expect(url.searchParams.get("id_token_hint")).toBe("abc");
    expect(url.searchParams.get("post_logout_redirect_uri")).toBe("https://app.example");
    expect(url.searchParams.get("ui_locales")).toBe("en");
    expect(url.searchParams.get("theme")).toBeNull();
  });
});

describe("coming back after logging in", () => {
  it("goes to a path in the application, and never to another site", () => {
    expect(returnPath("/spex?year=1984#roller")).toBe("/spex?year=1984#roller");
    for (const bad of [
      null,
      "",
      "spex",
      "//evil.example",
      "/\t/evil.example",
      "/\\evil.example",
      "https://evil.example",
      "/api/auth/logout",
    ]) {
      expect(returnPath(bad), String(bad)).toBe("/");
    }
  });

  it("is in the login addresses only when there is somewhere to come back to", () => {
    expect(loginHref("/")).toBe("/api/auth/login");
    expect(loginHref("/spex")).toBe("/api/auth/login?returnTo=%2Fspex");
    expect(silentLoginHref(null)).toBe("/api/auth/login?silent=1");
    expect(silentLoginHref("/spex")).toBe("/api/auth/login?silent=1&returnTo=%2Fspex");
  });
});
