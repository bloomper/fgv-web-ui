"use client";

import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { NextIntlClientProvider } from "next-intl";
import { useRouter } from "next/navigation";
import type { AbstractIntlMessages } from "use-intl/core";
import { withFgvMessages } from "../i18n.js";
import { Toaster } from "../ui/sonner.js";
import { ConsentManager } from "./consent-manager.js";
import { FormValidation } from "./form-validation.js";
import { FgvShellProvider, type SignOut } from "./shell-provider.js";
import { ThemeProvider } from "./theme-provider.js";
import { track } from "./track.js";

/**
 * Everything an FGV application is wrapped in: its texts and switching language, the theme, the cookie notice, the
 * toasts, the translated form messages, and what the shell needs (tracking and signing out). The application's
 * `provider.client.tsx` passes what is its own.
 */
export function AppProvider({
  locale: initialLocale,
  messages: initialMessages,
  loadMessages,
  signOut,
  defaultTheme = "system",
  titleFromMessages = true,
  children,
}: {
  locale: string;
  /** With the shell's own texts (`withFgvMessages`). */
  messages: AbstractIntlMessages;
  /** The application's texts in another language, when the user switches to it. */
  loadMessages: (locale: string) => Promise<AbstractIntlMessages>;
  signOut: SignOut;
  defaultTheme?: "system" | "dark" | "light";
  /** Whether the tab is named by `Meta.title`; false where pages set titles of their own. */
  titleFromMessages?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocale] = useState(initialLocale);
  const [messages, setMessages] = useState(initialMessages);

  const changeLocale = useCallback(
    async (newLocale: string) => {
      document.cookie = `locale=${newLocale}; path=/; max-age=31536000; samesite=lax`;

      const newMessages = withFgvMessages(newLocale, await loadMessages(newLocale));

      setLocale(newLocale);
      setMessages(newMessages);
      router.refresh();
    },
    [router, loadMessages]
  );

  useEffect(() => {
    document.documentElement.lang = locale;

    const title = (messages as { Meta?: { title?: string } }).Meta?.title;

    if (titleFromMessages && title) {
      document.title = title;
    }
  }, [locale, messages, titleFromMessages]);

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone="Europe/Stockholm"
    >
      <FgvShellProvider
        changeLocale={changeLocale}
        track={track}
        signOut={signOut}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme={defaultTheme}
          enableSystem
          disableTransitionOnChange
        >
          <ConsentManager>
            {children}
            <Toaster />
            <FormValidation />
          </ConsentManager>
        </ThemeProvider>
      </FgvShellProvider>
    </NextIntlClientProvider>
  );
}
