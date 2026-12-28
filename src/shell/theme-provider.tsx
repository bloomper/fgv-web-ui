"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { SpexDecor } from "./spex-decor.js";
import { resolveTheme, SPEX_THEMES, THEME_COOKIE, THEMES, themeFromCookies } from "./themes.js";

const NAMES = THEMES.map((theme) => theme.name);

/*
 * next-themes keeps the choice in the application's local storage, which the other applications cannot see. This runs
 * just before its own script and hands it the choice from the shared cookie, so the page is right from the first paint.
 * next-themes only ever sees real themes: "surprise" becomes the day's here (as in `resolveTheme`), and one that no
 * longer exists is forgotten.
 */
function adoptSharedTheme(cookie: string, names: string[], spex: string[]) {
  try {
    const found = document.cookie
      .split(/;\s*/)
      .filter((part) => part.startsWith(`${cookie}=`))
      .pop();
    let theme = found?.slice(cookie.length + 1) ?? localStorage.getItem("theme") ?? "";

    if (theme === "surprise") {
      theme = spex[Math.floor(Date.now() / 86400000) % spex.length];
    }
    if (names.includes(theme)) {
      localStorage.setItem("theme", theme);
    } else if (!names.includes(localStorage.getItem("theme") ?? "")) {
      localStorage.removeItem("theme");
    }
  } catch {
    // No storage: the application's default theme
  }
}

const ADOPT_SHARED_THEME = `(${adoptSharedTheme.toString()})(${[THEME_COOKIE, [...NAMES, "system"], SPEX_THEMES].map((value) => JSON.stringify(value)).join(",")})`;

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

/** Takes on a theme chosen in another application when the user comes back to this one's tab, and a new day's surprise. */
function FollowSharedTheme() {
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    const follow = () => {
      const choice = themeFromCookies(document.cookie);
      const shared = choice && resolveTheme(choice);

      if (document.visibilityState === "visible" && shared && shared !== theme) {
        setTheme(shared);
      }
    };

    document.addEventListener("visibilitychange", follow);
    return () => document.removeEventListener("visibilitychange", follow);
  }, [theme, setTheme]);

  return null;
}
