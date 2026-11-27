import {vi} from "vitest";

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
    })),
);
