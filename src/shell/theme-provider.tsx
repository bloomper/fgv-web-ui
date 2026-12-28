"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { SpexDecor } from "./spex-decor.js";
import { THEME_COOKIE, THEMES, themeFromCookies } from "./themes.js";

const NAMES = THEMES.map((theme) => theme.name);

/*
 * next-themes keeps the choice in the application's local storage, which the other applications cannot see. This runs
 * just before its own script and hands it the choice from the shared cookie, so the page is right from the first paint.
 */
const ADOPT_SHARED_THEME = `try{var v=document.cookie.split(/;\\s*/).filter(function(c){return c.indexOf("${THEME_COOKIE}=")===0}).pop();v=v&&v.slice(${THEME_COOKIE.length + 1});if(${JSON.stringify([...NAMES, "system"])}.indexOf(v)>=0)localStorage.setItem("theme",v)}catch(e){}`;

/** The themes of every FGV application (`themes.ts`), and what the spex theme draws behind the page. */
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

/** Takes on a theme chosen in another application when the user comes back to this one's tab. */
function FollowSharedTheme() {
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    const follow = () => {
      const shared = themeFromCookies(document.cookie);

      if (document.visibilityState === "visible" && shared && shared !== theme) {
        setTheme(shared);
      }
    };

    document.addEventListener("visibilitychange", follow);
    return () => document.removeEventListener("visibilitychange", follow);
  }, [theme, setTheme]);

  return null;
}
