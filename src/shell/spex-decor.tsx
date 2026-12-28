"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import { useIsClient } from "../hooks/use-is-client.js";
import type { ApplicationId } from "./applications.js";
import { DOODLES, SIGNATURES, THEME_DOODLES } from "./spex-doodles.js";
import { isSpexTheme } from "./themes.js";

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

/** The spex theme the page is in, if any; none on the server, which does not know the theme. */
function useSpexTheme() {
  const isClient = useIsClient();
  const { theme } = useTheme();

  return isClient && isSpexTheme(theme) ? theme : null;
}

/** The stage behind every page in the spex themes. `ThemeProvider` renders it; applications need not. */
export function SpexDecor() {
  const theme = useSpexTheme();

  if (!theme) {
    return null;
  }

  return (
    <div
      data-spex-decor
      aria-hidden="true"
    >
      {THEME_DOODLES[theme].map((doodle, index) => (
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
  if (!useSpexTheme()) {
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
