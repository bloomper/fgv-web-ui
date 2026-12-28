import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(cleanup);

if (typeof Element !== "undefined") {
  // Menus scroll the highlighted item into view, and Base UI waits out animations. jsdom has neither
  Element.prototype.scrollIntoView = vi.fn();
  Element.prototype.getAnimations = vi.fn(() => []);
}

// Nor ResizeObserver, which Base UI's popups construct on mount
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
  }
);

// jsdom has no matchMedia, which the sidebar's useIsMobile reads
vi.stubGlobal(
  "matchMedia",
  vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
);
