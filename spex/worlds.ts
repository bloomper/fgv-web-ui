/**
 * The worlds the spex themes are set in. A world gives the lettering, the edge that hangs from the header, the pattern
 * behind the page and the shapes; a spex (catalogue.ts) gives the colours and the drawings. `npm run spex:build` turns
 * both into CSS.
 */
export type World = {
  /** Family and file in styles/fonts/ of the headings' font, and the generic family after it. */
  font: readonly [family: string, file: string, fallback?: "serif" | "sans-serif" | "cursive"];
  /**
   * The header's edge: the size of one repeat, the part in the header's colour and the part in the trim's colour (SVG
   * path data; the trim lies on top). A path that starts with "~" is stroked instead of filled.
   */
  edge: { width: number; height: number; bar: string; trim: string };
  /** One repeat of the pattern behind the page: its size and stroked path data. It is drawn very faintly. */
  pattern?: readonly [size: number, path: string];
  /** What stands at the foot of the page, one of SCENES in src/shell/spex-scenes.ts; a spex can name another. */
  scene?: string;
  radius: string;
  button: string;
  /** Extra declarations for h1, and for cards. */
  title?: string;
  card?: string;
};

export const WORLDS = {
  orient: {
    font: ["Aladin", "aladin-latin.woff2"],
    edge: {
      width: 72,
      height: 34,
      bar: "M0-2h72v5Q66 22 36 22 6 22 0 3Z",
      trim: "M0 3q6 19 36 19t36-19v3q-6 19-36 19T0 6ZM-4 1h8v8l3 15H-7L-4 9ZM68 1h8v8l3 15H65l3-15Z",
    },
    pattern: [56, "M14 14h28v28H14ZM28 8l20 20-20 20L8 28Z"],
    scene: "dunes",
    radius: "1rem",
    button: "15px 5px",
  },
  antique: {
    font: ["Caesar Dressing", "caesar-dressing-latin.woff2"],
    edge: {
      width: 28,
      height: 24,
      bar: "M0-1h28v23H0Z",
      trim: "M0 0h28v2.500H0ZM0 20h28v2.500H0ZM0 5h24v12H9v-7h7v2.500h-4.500v2H21.500v-7H2.500V18H0ZM24 15.500h4V18h-4Z",
    },
    pattern: [40, "M0 40V26h26V12H12v8M40 40H26"],
    scene: "columns",
    radius: "0.25rem",
    button: "2px",
  },
  egypt: {
    font: ["Original Surfer", "original-surfer-latin.woff2", "sans-serif"],
    edge: {
      width: 32,
      height: 28,
      bar: "M0-1h32v5L16 26 0 4Z",
      trim: "M0 4l16 22L32 4v-3L16 20 0 1ZM16 5l5 6-5 6-5-6Z",
    },
    pattern: [48, "M8 40 24 12l16 28ZM24 12v28M4 6h6M38 6h6"],
    scene: "pyramids",
    radius: "0.375rem",
    button: "4px 4px 14px 14px",
  },
  sun: {
    font: ["Caesar Dressing", "caesar-dressing-latin.woff2"],
    edge: {
      width: 40,
      height: 28,
      bar: "M0-1h40v7h-6v7h-6v7h-6v6h-4v-6h-6v-7H6V6H0Z",
      trim: "M0 6h6v7h6v7h6v6h4v-6h6v-7h6V6h6v-3h-9v7h-6v7h-6v6h-2v-6h-6v-7H9V3H0ZM17 4h6v6h-6Z",
    },
    pattern: [48, "M4 44V28h8V16h12V4M44 44V28h-8V16H24M18 34h12v10"],
    scene: "stepped",
    radius: "0",
    button: "0",
  },
  medieval: {
    font: ["MedievalSharp", "medievalsharp-latin.woff2"],
    edge: {
      width: 48,
      height: 30,
      bar: "M0-1h48v4H44v14L34 28 24 17 14 28 4 17V3H0Z",
      trim: "M0 0h48v2.500H0ZM4 17l10 11 10-11 10 11 10-11v-4L34 24 24 13 14 24 4 13ZM14 5l4 5-4 5-4-5ZM34 5l4 5-4 5-4-5Z",
    },
    pattern: [
      52,
      "M26 6c5 5 5 9 0 14-5-5-5-9 0-14ZM26 20c-4-4-10-3-12 1 4 2 8 2 12-1ZM26 20c4-4 10-3 12 1-4 2-8 2-12-1ZM26 20v8M20 25h12",
    ],
    scene: "castle",
    radius: "0.25rem",
    button: "3px 10px",
  },
  viking: {
    font: ["Uncial Antiqua", "uncial-antiqua-latin.woff2"],
    edge: {
      width: 40,
      height: 26,
      bar: "M0-1h40v23H0Z",
      trim: "~M0 21h40M0 1h40M0 6c10 0 10 10 20 10S30 6 40 6M0 16c10 0 10-10 20-10s10 10 20 10M20 6v10",
    },
    pattern: [56, "M8 28c0-16 20-16 20 0s20 16 20 0-20-16-20 0-20 16-20 0Z"],
    scene: "forest",
    radius: "0.5rem",
    button: "14px 4px",
  },
  court: {
    font: ["Berkshire Swash", "berkshire-swash-latin.woff2"],
    edge: {
      width: 44,
      height: 32,
      bar: "M0-1h44v7c-3 0-5 3-5 7 0 6-7 9-17 9S5 19 5 13c0-4-2-7-5-7Z",
      trim: "M0 6c3 0 5 3 5 7 0 6 7 9 17 9s17-3 17-9c0-4 2-7 5-7v2.500c-2 0-3 2-3 5 0 7-8 11-19 11S3 20.500 3 13.500c0-3-1-5-3-5ZM22 24l3 3-3 5-3-5ZM22 5l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z",
    },
    pattern: [
      64,
      "M32 8c10 8 10 16 0 24-10-8-10-16 0-24ZM32 32c-8-4-16 0-18 8 8 2 14 0 18-8ZM32 32c8-4 16 0 18 8-8 2-14 0-18-8ZM32 32v22",
    ],
    radius: "0.75rem",
    button: "99px",
  },
  sea: {
    font: ["Pirata One", "pirata-one-latin.woff2"],
    edge: {
      width: 60,
      height: 28,
      bar: "M0-1h60v13c-6 0-8 4-6 10-10 2-20-10-28-10-6 0-6 6-2 10C14 24 6 14 0 12Z",
      trim: "M0 12c6 2 14 12 24 10-4-4-4-10 2-10 8 0 18 12 28 10-2-6 0-10 6-10v3c-3 0-4 3-2 9-12 4-22-8-31-9-3 0-2 4 3 9C18 28 6 18 0 15Z",
    },
    pattern: [
      60,
      "M4 20c6-6 12-6 18 0s12 6 18 0 12-6 18 0M-26 48c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 18 0 12-6 18 0",
    ],
    scene: "sea",
    radius: "0.375rem",
    button: "4px 12px",
  },
  western: {
    font: ["Rye", "rye-latin.woff2"],
    edge: {
      width: 24,
      height: 30,
      bar: "M0-1h24v9h-1v20h-4V10h-2v14h-4V10h-2v18H7V10H5v14H1V8H0Z",
      trim: "M0 5h24v2.500H0ZM0 0h24v1.500H0Z",
    },
    pattern: [44, "M10 34 22 10l12 24ZM16 34l6-12 6 12M4 8h4M36 8h4"],
    scene: "mountains",
    radius: "0.25rem",
    button: "4px",
  },
  russia: {
    font: ["Ruslan Display", "ruslan-display-latin.woff2"],
    edge: {
      width: 40,
      height: 34,
      bar: "M0-1h40v5C36 14 26 16 20 32 14 16 4 14 0 4Z",
      trim: "M0 4c4 10 14 12 20 28C26 16 36 14 40 4v4C36 16 27 19 20 34 13 19 4 16 0 8ZM20 4c4 5 7 6 3 11h-6c-4-5-1-6 3-11Z",
    },
    pattern: [48, "M24 6l6 6-6 6-6-6ZM24 30l6 6-6 6-6-6ZM6 18l6 6-6 6-6-6ZM42 18l6 6-6 6-6-6ZM12 24h24"],
    scene: "domes",
    radius: "0.625rem",
    button: "14px 14px 4px 4px",
  },
  jazz: {
    font: ["Limelight", "limelight-latin.woff2"],
    edge: {
      width: 48,
      height: 28,
      bar: "M0-1h48v5C46 16 36 26 24 26S2 16 0 4Z",
      trim: "M0 4c2 12 12 22 24 22S46 16 48 4v-3h-2C44 14 34 23 24 23S4 14 2 1H0ZM23 2h2v18h-2ZM12 2l2-.500 7 17-2 .500ZM36 2l-2-.500-7 17 2 .500Z",
    },
    pattern: [
      48,
      "M0 48a24 24 0 0 1 48 0M8 48a16 16 0 0 1 32 0M16 48a8 8 0 0 1 16 0M-24 24a24 24 0 0 1 48 0 24 24 0 0 1 48 0",
    ],
    scene: "skyline",
    radius: "0.125rem",
    button: "2px",
  },
  space: {
    font: ["Audiowide", "audiowide-latin.woff2", "sans-serif"],
    edge: {
      width: 90,
      height: 26,
      bar: "M0-1h90v7H60L50 18H40L30 6H0Z",
      trim: "M0 6h30l10 12h10L60 6h30v2.500H61l-10 12H39L29 8.500H0ZM42 9h6v3h-6ZM8 1h4v2H8ZM78 1h4v2h-4Z",
    },
    pattern: [120, "M20 30h1M70 14h1M100 60h1M44 84h1M88 104h1M14 100h1M60 50l2-5 2 5 5 2-5 2-2 5-2-5-5-2Z"],
    scene: "planet",
    radius: "0.75rem",
    button: "99px 6px 99px 99px",
  },
  gothic: {
    font: ["Jolly Lodger", "jolly-lodger-latin.woff2"],
    edge: {
      width: 64,
      height: 32,
      bar: "M0-1h64v5c-4 0-5 4-5 8s-6 4-6 0-4-5-6 0v14c0 5-7 5-7 0V14c0-6-6-6-7-1v6c0 4-6 4-6 0v-6c0-5-7-5-7 2v8c0 5-7 5-7 0V12C13 6 4 4 0 4Z",
      trim: "M0 0h64v1.500H0Z",
    },
    pattern: [80, "M14 20c4-4 6-4 8 0 2-4 4-4 8 0M54 58c4-4 6-4 8 0 2-4 4-4 8 0"],
    scene: "rooftops",
    radius: "0.375rem",
    button: "10px 3px",
  },
  east: {
    font: ["Macondo Swash Caps", "macondo-swash-caps-latin.woff2"],
    edge: {
      width: 52,
      height: 28,
      bar: "M0-1h52v7c0 8-8 10-13 6-3 12-20 12-26 1C7 16 0 14 0 6Z",
      trim: "M0 6c0 8 7 10 13 7 6 11 23 11 26-1 5 4 13 2 13-6v3c0 8-7 10-11 7-5 12-22 12-29 1C5 19 0 17 0 9ZM26 6c5 0 6 7 1 7-3 0-4-3-2-4",
    },
    pattern: [
      48,
      "M0 48a24 24 0 0 1 48 0M12 48a12 12 0 0 1 24 0M-24 24a24 24 0 0 1 48 0 24 24 0 0 1 48 0M-12 24a12 12 0 0 1 24 0M36 24a12 12 0 0 1 24 0",
    ],
    scene: "mountains",
    radius: "0.75rem",
    button: "12px 4px 12px 4px",
  },
  stage: {
    font: ["Ribeye", "ribeye-latin.woff2"],
    edge: {
      width: 64,
      height: 30,
      bar: "M0-1h64v6C60 20 48 26 32 26S4 20 0 5Z",
      trim: "M0 5c4 15 16 21 32 21s28-6 32-21v3c-4 16-17 21-32 21S4 24 0 8ZM10 1h1.500q6 14 20.500 14T52.500 1H54Q48 17 32 17T10 1Z",
    },
    pattern: [56, "M12 4l24 24-24 24M44 4 20 28l24 24"],
    scene: "stage",
    radius: "0.875rem",
    button: "225px 15px 255px 15px / 15px 255px 15px 225px",
  },
  invention: {
    font: ["Cinzel", "cinzel-latin.woff2"],
    edge: {
      width: 24,
      height: 24,
      bar: "M0-1h24v4H0Z",
      trim: "~M0 2h24M0 11q6-5 12 0t12 0M0 16q6-5 12 0t12 0M3 9.500v5M9 10v5M15 12v5M21 12v5",
    },
    pattern: [28, "M0 .500h28M.500 0v28"],
    scene: "works",
    radius: "0.125rem",
    button: "99px",
    title: "font-weight: 600",
    card: "border: 3px double var(--spex-frame)",
  },
  workshop: {
    font: ["Fondamento", "fondamento-latin.woff2"],
    edge: {
      width: 50,
      height: 24,
      bar: "M0-1h50v21H0Z",
      trim: "M0 19h50v2.500H0ZM0 8h2v12H0ZM10 14h1.500v6H10ZM20 14h1.500v6H20ZM30 14h1.500v6H30ZM40 14h1.500v6H40ZM24.500 11h1.500v9h-1.500Z",
    },
    pattern: [96, "M48 8a40 40 0 1 0 .010 0M14 14h68v68H14ZM48 8v80M8 48h80M14 14l68 68M82 14 14 82"],
    scene: "hills",
    radius: "0.25rem",
    button: "6px 12px 5px 14px",
  },
  nature: {
    font: ["Elsie Swash Caps", "elsie-swash-caps-latin.woff2"],
    edge: {
      width: 56,
      height: 30,
      bar: "M0-1h56v5H0ZM14 3c10 6 10 16 0 25C4 19 4 9 14 3ZM42 3c8 4 8 12 0 19-8-7-8-15 0-19Z",
      trim: "M0 3h56v1.500H0ZM13.300 4h1.400v19h-1.400ZM41.300 4h1.400v13h-1.400Z",
    },
    pattern: [72, "M36 60V20M36 44c-10 0-16-6-16-14 10 0 16 6 16 14ZM36 34c8 0 14-6 14-14-8 0-14 6-14 14Z"],
    scene: "forest",
    radius: "0.875rem",
    button: "4px 16px",
  },
  print: {
    font: ["Alfa Slab One", "alfa-slab-one-latin.woff2"],
    edge: {
      width: 24,
      height: 16,
      bar: "M0-1h24v3L12 14 0 2Z",
      trim: "M0 2l12 12L24 2V-1L12 10 0-1Z",
    },
    pattern: [11, "M5 5h.010"],
    radius: "0.125rem",
    button: "2px",
    title: "border-block: 5px double currentColor; padding-block: 0.15em; display: inline-block; max-width: 100%",
  },
} as const satisfies Record<string, World>;

export type WorldName = keyof typeof WORLDS;
