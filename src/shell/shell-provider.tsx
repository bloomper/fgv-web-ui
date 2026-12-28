"use client";

import * as React from "react";

export type TrackEvent = (event: string, data?: Record<string, string | number | boolean>) => void;

/** Better Auth's `signOut`; it answers with Keycloak's logout address. */
export type SignOut = (options: { disableRedirect: boolean }) => Promise<{ data?: { url?: string | null } | null }>;

/**
 * What the shared shell needs from the application it runs in: how to switch locale, how to record an event in the
 * application's analytics (Umami), and how to sign out. All are optional; without them the language menu, tracking and
 * the logout buttons do nothing.
 */
export type FgvShell = {
  changeLocale?: (locale: string) => void | Promise<void>;
  track?: TrackEvent;
  signOut?: SignOut;
};

const ShellContext = React.createContext<FgvShell>({});

/** Put it around the application, inside the next-intl provider, so the shell components can reach it. */
export function FgvShellProvider({ children, ...shell }: FgvShell & { children: React.ReactNode }) {
  const { changeLocale, track, signOut } = shell;
  const value = React.useMemo(() => ({ changeLocale, track, signOut }), [changeLocale, track, signOut]);

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useFgvShell(): FgvShell {
  return React.useContext(ShellContext);
}
