import type * as React from "react";
import type { ApplicationId } from "./applications.js";
import type { SpexThemeName } from "./themes.js";

/*
 * The spex themes' doodles, drawn in lines on a 100 x 100 sheet. They sit behind the page, take no clicks and say
 * nothing to screen readers; where and how they show is in styles/spex/base.css.
 */
export const DOODLES = {
  moustache: (
    <path d="M50 46c-6-12-20-13-27-3-4 6-10 9-17 7 4 14 24 19 35 8 4-4 7-7 9-7s5 3 9 7c11 11 31 6 35-8-7 2-13-1-17-7-7-10-21-9-27 3Z" />
  ),
  hat: (
    <>
      <path d="M28 68 24 22c14-6 38-6 52 0l-4 46" />
      <path d="M8 66c14 14 70 14 84 0-6-4-12-4-20 2-12 5-32 5-44 0-8-6-14-6-20-2Z" />
      <path d="M27 54c14 6 32 6 46 0" />
    </>
  ),
  masks: (
    <>
      <path d="M8 24c14 5 26 5 40-2 4 28-2 46-16 50C18 70 9 52 8 24Z" />
      <path d="M17 40c3-4 7-4 10-1M34 37c3-4 7-4 9-2M19 52c7 9 17 8 22-3" />
      <path d="M54 34c13 6 25 7 38 3 0 28-9 46-24 47-9-2-15-9-17-19" />
      <path d="M61 51c3 3 7 3 9 1M77 53c3 3 6 3 9 1M62 72c5-8 14-9 19-2" />
    </>
  ),
  star: <path d="m50 10 11 27 29 2-22 19 7 29-25-16-25 16 7-29-22-19 29-2Z" />,
  notes: (
    <>
      <path d="M34 74V24l44-10v50" />
      <path d="M34 38l44-10" />
      <ellipse
        cx="25"
        cy="75"
        rx="10"
        ry="8"
      />
      <ellipse
        cx="69"
        cy="65"
        rx="10"
        ry="8"
      />
    </>
  ),
  monocle: (
    <>
      <circle
        cx="42"
        cy="36"
        r="24"
      />
      <path d="M30 32c3-7 8-10 15-10M64 46c10 8 4 18 10 24s10 8 6 20" />
    </>
  ),
  hand: (
    <>
      <path d="M6 38h34c4-10 10-14 14-12 3 2 0 8-3 13h38c7 0 7 10 0 10H62" />
      <path d="M62 49c6 1 6 9 0 10 5 2 4 9-2 9 3 3 1 8-5 8H34c-8 0-10-6-14-8H6" />
      <path d="M6 32v42" />
    </>
  ),
  flourish: (
    <>
      <path d="M50 50C40 26 14 26 12 46c-1 14 18 16 20 4 1-8-9-9-10-3" />
      <path d="M50 50c10-24 36-24 38-4 1 14-18 16-20 4-1-8 9-9 10-3" />
      <path d="m50 38 7 12-7 12-7-12Z" />
    </>
  ),
  megaphone: (
    <>
      <path d="M14 42v18l14 2 48 20V18L28 40Z" />
      <path d="M28 40v22M32 63l6 21h10l-5-17" />
      <path d="M84 38c5 7 5 17 0 24" />
    </>
  ),
  camera: (
    <>
      <path d="M22 34h42v28H22ZM64 42l16-8v28l-16-8" />
      <circle
        cx="33"
        cy="22"
        r="11"
      />
      <circle
        cx="56"
        cy="22"
        r="11"
      />
      <path d="M42 62 24 92M44 62v30M46 62l18 30" />
    </>
  ),
  film: (
    <>
      <path d="M12 26h76v48H12Z" />
      <path d="M12 36h76M12 64h76M37 36v28M63 36v28" />
      <path d="M20 31h4M34 31h4M48 31h4M62 31h4M76 31h4M20 69h4M34 69h4M48 69h4M62 69h4M76 69h4" />
    </>
  ),
  bowler: (
    <>
      <path d="M26 56c0-34 48-34 48 0" />
      <path d="M10 56c12 12 68 12 80 0-8-4-12-2-16 0-14 5-34 5-48 0-4-2-8-4-16 0Z" />
      <path d="M27 48c14 5 32 5 46 0" />
      <path d="M50 74c-4-5-12-5-16 0 6 6 12 5 16 0 4 5 10 6 16 0-4-5-12-5-16 0Z" />
    </>
  ),
  iris: (
    <>
      <circle
        cx="50"
        cy="50"
        r="38"
      />
      <circle
        cx="50"
        cy="50"
        r="14"
      />
      <path d="M50 36 84 32M62 43l20 28M64 56 50 88M50 64 16 68M38 57 18 29M36 44l14-32" />
    </>
  ),
  lamp: (
    <>
      <path d="M20 52c4 20 44 24 54 4 6-12 12-14 20-14-8-8-20-4-26 6-14-8-34-8-48-4-10-10-22 6-10 14 4 2 8 1 12-2" />
      <path d="M38 70l-6 12h30l-6-12M38 42c4-10 18-10 22 1M49 34v-6" />
      <path d="M94 38c-6-8 4-12-2-22" />
    </>
  ),
  crescent: (
    <>
      <path d="M62 12c-34 0-50 28-38 54s46 28 60 6C54 80 36 44 62 12Z" />
      <path d="m76 28 3 8 9 1-7 5 3 9-8-5-7 5 2-9-7-5 9-1Z" />
    </>
  ),
  carpet: (
    <>
      <path d="M10 56c14-12 26 8 40-2s26-10 40 0L78 76c-10-8-20-4-30 2S26 66 20 74Z" />
      <path d="M22 62c10-6 18 8 28 1s20-7 28-1" />
      <path d="m10 56-6 4M12 62l-6 5M90 54l6 3M87 62l6 4M30 90c10-4 16 2 24-2" />
    </>
  ),
  dome: (
    <>
      <path d="M30 58c-14-18 14-24 20-40 6 16 34 22 20 40Z" />
      <path d="M26 58h48v30H26ZM50 18V8M42 88V76c0-10 16-10 16 0v12" />
      <path d="M12 88V50l5-8 5 8v38M78 88V50l5-8 5 8v38M8 88h84" />
    </>
  ),
  crown: (
    <>
      <path d="M16 74 10 32l22 18 18-30 18 30 22-18-6 42Z" />
      <path d="M16 82h68" />
      <circle
        cx="10"
        cy="28"
        r="4"
      />
      <circle
        cx="50"
        cy="16"
        r="4"
      />
      <circle
        cx="90"
        cy="28"
        r="4"
      />
      <circle
        cx="50"
        cy="62"
        r="5"
      />
    </>
  ),
  shield: (
    <>
      <path d="M16 16h68v34c0 22-16 32-34 40-18-8-34-18-34-40Z" />
      <path d="M50 16v74M16 48h68" />
      <path d="m33 24 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1ZM60 60h14M59 68h10" />
    </>
  ),
  seal: (
    <>
      <circle
        cx="50"
        cy="38"
        r="26"
      />
      <circle
        cx="50"
        cy="38"
        r="18"
      />
      <path d="M40 62 30 92l12-6 6 8 5-28M60 62l10 30-12-6-6 8" />
      <path d="M42 44V32l8 6 8-6v12Z" />
    </>
  ),
  goblet: (
    <>
      <path d="M28 14h44c2 30-8 42-22 42S26 44 28 14Z" />
      <path d="M50 56v24M32 88c4-10 32-10 36 0ZM29 28h42" />
      <path d="M28 20c-16-2-16 22 3 22M72 20c16-2 16 22-3 22" />
    </>
  ),
  cactus: (
    <>
      <path d="M42 90V22c0-12 16-12 16 0v68" />
      <path d="M42 60H30c-8 0-12-4-12-12V36c0-7 10-7 10 0v10c0 3 1 4 4 4h10M58 70h12c8 0 12-4 12-12V44c0-7-10-7-10 0v12c0 3-1 4-4 4H58" />
      <path d="M22 90h56M50 30v8M50 48v8M50 66v8" />
    </>
  ),
  horseshoe: (
    <>
      <path d="M22 84C4 40 20 12 50 12s46 28 28 72H66c14-38 6-56-16-56S20 46 34 84Z" />
      <path d="M22 40h4M26 26l3 3M50 18v4M74 26l-3 3M78 40h-4M24 58h4M76 58h-4" />
    </>
  ),
  stetson: (
    <>
      <path d="M30 58c-4-16 0-36 10-36 5 0 6 5 10 5s5-5 10-5c10 0 14 20 10 36" />
      <path d="M6 50c8 20 80 20 88 0-6 2-14 8-24 9-14 3-26 3-40 0-10-1-18-7-24-9Z" />
      <path d="M29 50c14 4 28 4 42 0" />
    </>
  ),
  boot: (
    <>
      <path d="M34 10h28l-2 40c12 8 30 8 30 22v8H46l-4-6-2 10H28c2-26 8-50 6-74Z" />
      <path d="M34 10c8 6 20 6 28 0M42 74h48M40 30c6 6 10 6 14 0" />
      <circle
        cx="22"
        cy="72"
        r="6"
      />
    </>
  ),
  cup: (
    <>
      <circle
        cx="50"
        cy="50"
        r="34"
      />
      <path d="M50 12c26 2 40 24 34 46M24 24C8 42 12 72 34 84" />
      <circle
        cx="82"
        cy="86"
        r="3"
      />
      <circle
        cx="92"
        cy="74"
        r="2"
      />
    </>
  ),
  clip: (
    <>
      <path d="M34 30v38c0 22 32 22 32 0V26c0-16-22-16-22 0v40c0 8 12 8 12 0V34" />
    </>
  ),
  pencil: (
    <>
      <path d="m16 84 6-22L70 14c4-4 18 10 14 14L36 78Z" />
      <path d="m22 62 14 16M62 22l14 14M18 76l5 6" />
      <path d="M48 90c10-6 14 4 22-1s12 0 18-2" />
    </>
  ),
  scribble: (
    <>
      <path d="M8 34h60M8 50h76M8 66h48" />
      <path d="M6 58c10-20 16-2 24-18s14 6 24-8 14 8 26-10" />
      <path d="M66 70c6-4 12 0 8 8M88 64l-4 18M83 88v2" />
    </>
  ),
} as const;

/** What each theme draws behind the page: seven places, the odd ones on phones too. */
export const THEME_DOODLES: Record<SpexThemeName, ReadonlyArray<keyof typeof DOODLES>> = {
  "theme-curtain": ["hat", "notes", "masks", "star", "monocle", "moustache", "star"],
  "theme-poster": ["hand", "star", "flourish", "star", "megaphone", "moustache", "star"],
  "theme-silent": ["camera", "bowler", "film", "star", "iris", "moustache", "star"],
  "theme-nights": ["crescent", "lamp", "carpet", "star", "dome", "lamp", "star"],
  "theme-royal": ["crown", "goblet", "shield", "star", "seal", "crown", "star"],
  "theme-western": ["stetson", "horseshoe", "cactus", "star", "boot", "horseshoe", "star"],
  "theme-script": ["cup", "clip", "scribble", "star", "pencil", "cup", "clip"],
};

/** Each application's own doodle, in the bottom corner. */
export const SIGNATURES: Record<ApplicationId, React.ReactNode> = {
  // A book with a moustache
  spexipedia: (
    <>
      <path d="M50 26C38 16 22 15 8 19v58c14-4 30-3 42 7 12-10 28-11 42-7V19c-14-4-30-3-42 7Z" />
      <path d="M50 26v12M50 66v18" />
      <path d="M50 50c-4-7-12-8-17-2-3 4-6 5-10 4 3 9 15 11 21 5 3-3 4-4 6-4s3 1 6 4c6 6 18 4 21-5-4 1-7 0-10-4-5-6-13-5-17 2Z" />
    </>
  ),
  // A film reel
  spexflix: (
    <>
      <circle
        cx="46"
        cy="46"
        r="36"
      />
      <circle
        cx="46"
        cy="46"
        r="5"
      />
      <circle
        cx="46"
        cy="25"
        r="8"
      />
      <circle
        cx="46"
        cy="67"
        r="8"
      />
      <circle
        cx="25"
        cy="46"
        r="8"
      />
      <circle
        cx="67"
        cy="46"
        r="8"
      />
      <path d="M46 82c16 6 32 6 48 0" />
    </>
  ),
  // A gramophone
  spexify: (
    <>
      <path d="M18 72h52v16H18ZM12 88h64" />
      <path d="M44 72c-2-14 4-22 14-26" />
      <path d="M58 46C52 30 58 14 74 8c14 12 20 28 14 44-10 4-22 2-30-6Z" />
      <path d="M58 46c8-12 12-24 16-38" />
    </>
  ),
  // A camera
  spexgram: (
    <>
      <path d="M10 32h20l7-12h26l7 12h20v48H10Z" />
      <circle
        cx="50"
        cy="55"
        r="17"
      />
      <circle
        cx="50"
        cy="55"
        r="8"
      />
      <path d="M76 42h6" />
    </>
  ),
  // A card index
  spexregister: (
    <>
      <path d="M10 48h80v38H10ZM40 64h20v8H40Z" />
      <path d="M18 48V34h64v14M24 34V22h52v12M30 22V12h40v10" />
    </>
  ),
  revival: DOODLES.masks,
  // A chest of papers
  archive: (
    <>
      <path d="M12 46h76v40H12ZM8 32h84v14H8Z" />
      <path d="M38 58h24M26 32l6-20 30 8-4 12M62 20l14-4 4 16" />
    </>
  ),
  // A member's card, with a top hat
  membership: (
    <>
      <path d="M8 24h84v54H8Z" />
      <path d="M20 66c2-12 24-12 26 0M58 42h24M58 53h24M58 64h14" />
      <circle
        cx="33"
        cy="48"
        r="7"
      />
      <path d="M22 41h22M26 41V30h14v11" />
    </>
  ),
};
