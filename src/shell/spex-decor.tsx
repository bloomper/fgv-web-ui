"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import { useIsClient } from "../hooks/use-is-client.js";
import type { ApplicationId } from "./applications.js";
import { isSpexTheme, wornSpex } from "./themes.js";

// Fetched when a spex theme is on, not with every page
const ThemeDecor = React.lazy(() => import("./spex-stage.js").then((stage) => ({ default: stage.ThemeDecor })));
const SpexDecorOf = React.lazy(() => import("./spex-stage.js").then((stage) => ({ default: stage.SpexDecorOf })));
const Signature = React.lazy(() => import("./spex-stage.js").then((stage) => ({ default: stage.Signature })));

/** The id of the spex whose own theme the page is in, if any. */
export function useWornSpex(): string | undefined {
  return React.useSyncExternalStore(wornSpex.subscribe, wornSpex.get, () => undefined);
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
  const spex = useWornSpex();

  if (!theme && !spex) {
    return null;
  }

  return (
    <div
      data-spex-decor
      aria-hidden="true"
    >
      <React.Suspense fallback={null}>
        {spex ? <SpexDecorOf id={spex} /> : theme && <ThemeDecor theme={theme} />}
      </React.Suspense>
    </div>
  );
}

/**
 * The drawing in the bottom corner: the application's own, or the spex' in a spex' own theme. `SiteHeader` renders it, as
 * it knows which application it is.
 */
export function SpexSignature({ application }: { application: ApplicationId }) {
  const theme = useSpexTheme();
  const spex = useWornSpex();

  if (!theme && !spex) {
    return null;
  }

  return createPortal(
    <div
      data-spex-decor="signature"
      aria-hidden="true"
    >
      <React.Suspense fallback={null}>
        <Signature
          application={application}
          spex={spex}
        />
      </React.Suspense>
    </div>,
    document.body
  );
}
