import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "./theme-provider.js";
import { spexOf, wearSpex } from "./themes.js";

const root = document.documentElement;
const show = () =>
  render(
    <ThemeProvider
      attribute="class"
      enableSystem
    >
      <p>Page</p>
    </ThemeProvider>
  );

describe("ThemeProvider", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addListener() {}, removeListener() {} }));
    localStorage.clear();
    document.cookie = "theme=; Path=/; Max-Age=0";
    wearSpex(undefined);
    root.className = "";
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("never leaves a spex' theme without a spex: the day's, when it is not known which", () => {
    localStorage.setItem("theme", "theme-spex-dark");
    show();

    const today = spexOf("surprise")!;

    expect(root.dataset.spex).toBe(today.id);
    expect(root).toHaveClass(today.theme);
  });

  it("takes on the spex, and takes it off, when the theme is changed in another window", () => {
    show();
    const elsewhere = (choice: string, theme: string) =>
      act(() => {
        document.cookie = `theme=${choice}; Path=/`;
        localStorage.setItem("theme", theme);
        window.dispatchEvent(new StorageEvent("storage", { key: "theme", newValue: theme }));
      });

    elsewhere("spex-1997-ali-baba", "theme-spex-dark");
    expect(root.dataset.spex).toBe("1997-ali-baba");
    expect(root).toHaveClass("theme-spex-dark");

    elsewhere("light", "light");
    expect(root.dataset.spex).toBeUndefined();
  });
});
