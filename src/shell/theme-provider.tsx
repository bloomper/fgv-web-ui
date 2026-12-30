"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { SpexDecor } from "./spex-decor.js";
import { SPEX_INDEX } from "./spex-index.generated.js";
import {
  resolveTheme,
  SPEX_STEP,
  spexOf,
  THEME_COOKIE,
  THEMES,
  themeFromCookies,
  wearSpex,
  wornSpex,
} from "./themes.js";

const NAMES: string[] = [...THEMES.map((theme) => theme.name), "theme-spex-light", "theme-spex-dark"];

/*
 * next-themes keeps the choice in the application's local storage, which the other applications cannot see. This runs
 * just before its own script and hands it the choice from the shared cookie, so the page is right from the first paint.
 * next-themes only ever sees real themes: a spex, chosen or the day's (as in `spexOf`), becomes the light or dark theme
 * that wears it, and the spex goes on the root element. A theme that no longer exists is forgotten.
 */
function adoptSharedTheme(cookie: string, names: string[], index: string, step: number) {
  try {
    const found = document.cookie
      .split(/;\s*/)
      .filter((part) => part.startsWith(`${cookie}=`))
      .pop();
    const spex = index.split(" ");
    let theme = found?.slice(cookie.length + 1) ?? localStorage.getItem("theme") ?? "";
    let worn: string | undefined;

    if (theme.startsWith("spex-")) {
      worn = spex.find((entry) => entry.startsWith(`${theme.slice(5)}:`));
    } else if (theme === "surprise" || theme.startsWith("theme-spex-")) {
      worn = spex[(Math.floor(Date.now() / 86400000) * step) % spex.length];
    }
    if (worn) {
      const [id, world, base] = worn.split(":");

      theme = base === "d" ? "theme-spex-dark" : "theme-spex-light";
      document.documentElement.dataset.spex = id;
      document.documentElement.dataset.spexWorld = world;
    }
    if (names.includes(theme)) {
      localStorage.setItem("theme", theme);
    } else if (!names.includes(localStorage.getItem("theme") ?? "")) {
      localStorage.removeItem("theme");
    } else if (localStorage.getItem("theme")?.startsWith("theme-spex-")) {
      // A spex this version does not know, chosen in an application with a later one
      localStorage.removeItem("theme");
    }
  } catch {
    // No storage: the application's default theme
  }
}

const ADOPT_SHARED_THEME = `(${adoptSharedTheme.toString()})(${[THEME_COOKIE, [...NAMES, "system"], SPEX_INDEX, SPEX_STEP].map((value) => JSON.stringify(value)).join(",")})`;

/** The themes of every FGV application (`themes.ts`), and what the spex themes draw behind the page. */
export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <>
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: ADOPT_SHARED_THEME }}
      />
      <NextThemesProvider
        themes={NAMES}
        {...props}
      >
        <FollowSharedTheme />
        <SpexDecor />
        {children}
      </NextThemesProvider>
    </>
  );
}

/** Takes on a theme chosen in another application when the user comes back to this one's tab, and a new day's spex. */
function FollowSharedTheme() {
  const { theme, setTheme } = useTheme();

  // next-themes also takes on a theme chosen in another window, from the storage they share, but knows nothing of the
  // spex: without one, the themes that wear a spex have no colours
  React.useLayoutEffect(() => {
    if (theme?.startsWith("theme-spex-")) {
      const choice = themeFromCookies(document.cookie);
      const spex = choice && spexOf(choice);

      if (spex?.theme === theme) {
        wearSpex(choice);
      } else if (!wornSpex.get()) {
        const today = spexOf("surprise")!;

        wearSpex("surprise");
        setTheme(today.theme);
      }
    } else if (theme) {
      wearSpex(undefined);
    }
  }, [theme, setTheme]);

  React.useEffect(() => {
    const follow = () => {
      const choice = themeFromCookies(document.cookie);
      const shared = choice && resolveTheme(choice);

      if (document.visibilityState !== "visible" || !shared) {
        return;
      }
      if (spexOf(choice)?.id !== wornSpex.get()) {
        wearSpex(choice);
      }
      if (shared !== theme) {
        setTheme(shared);
      }
    };

    document.addEventListener("visibilitychange", follow);
    return () => document.removeEventListener("visibilitychange", follow);
  }, [theme, setTheme]);

  return null;
}
