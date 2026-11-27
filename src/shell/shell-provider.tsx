"use client";

import * as React from "react";

export type TrackEvent = (event: string, data?: Record<string, string | number | boolean>) => void;

/**
 * What the shared shell needs from the application it runs in: how to switch locale, and how to record an event in
 * the application's analytics (Umami). Both are optional; without them the language menu and tracking do nothing.
 */
export type FgvShell = {
    changeLocale?: (locale: string) => void | Promise<void>;
    track?: TrackEvent;
};

const ShellContext = React.createContext<FgvShell>({});

/** Put it around the application, inside the next-intl provider, so the shell components can reach it. */
export function FgvShellProvider({children, ...shell}: FgvShell & { children: React.ReactNode }) {
    const {changeLocale, track} = shell;
    const value = React.useMemo(() => ({changeLocale, track}), [changeLocale, track]);

    return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useFgvShell(): FgvShell {
    return React.useContext(ShellContext);
}
