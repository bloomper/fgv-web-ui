"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import { useIsClient } from "../hooks/use-is-client.js";
import type { ApplicationId } from "./applications.js";

/*
 * The spex theme's doodles, drawn in lines on a 100 x 100 sheet. They sit behind the page, take no clicks and say
 * nothing to screen readers; where and how they show is in styles/spex.css.
 */
const DOODLES = {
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
} as const;

/** Each application's own doodle, in the bottom corner. */
const SIGNATURES: Record<ApplicationId, React.ReactNode> = {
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

const PLACES: ReadonlyArray<keyof typeof DOODLES> = ["hat", "notes", "masks", "star", "monocle", "moustache", "star"];

function Doodle({ children, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Whether the page is in the spex theme; false on the server, which does not know the theme. */
function useIsSpex() {
  const isClient = useIsClient();
  const { theme } = useTheme();

  return isClient && theme === "spex";
}

/** The stage behind every page in the spex theme. `ThemeProvider` renders it; applications need not. */
export function SpexDecor() {
  if (!useIsSpex()) {
    return null;
  }

  return (
    <div
      data-spex-decor
      aria-hidden="true"
    >
      {PLACES.map((doodle, index) => (
        <Doodle
          key={index}
          data-doodle={index + 1}
        >
          {DOODLES[doodle]}
        </Doodle>
      ))}
    </div>
  );
}

/** The application's own doodle. `SiteHeader` renders it, as it knows which application it is. */
export function SpexSignature({ application }: { application: ApplicationId }) {
  if (!useIsSpex()) {
    return null;
  }

  return createPortal(
    <div
      data-spex-decor="signature"
      aria-hidden="true"
    >
      <Doodle>{SIGNATURES[application]}</Doodle>
    </div>,
    document.body
  );
}
