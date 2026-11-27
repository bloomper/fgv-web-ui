import sv from "./messages/sv.json" with { type: "json" };
import en from "./messages/en.json" with { type: "json" };

/** The shell's own texts per locale. The keys are the same in every locale. */
export const fgvMessages = { sv, en } satisfies Record<string, typeof sv>;

export type FgvLocale = keyof typeof fgvMessages;

/**
 * Adds the shell's texts to an application's messages under `FgvUi`, for next-intl's `getRequestConfig`:
 *
 *     messages: withFgvMessages(locale, (await import(`../../messages/${locale}.json`)).default)
 *
 * A locale the shell does not have falls back to Swedish.
 */
export function withFgvMessages<M extends Record<string, unknown>>(
  locale: string,
  messages: M
): M & { FgvUi: typeof sv } {
  const own = locale in fgvMessages ? fgvMessages[locale as FgvLocale] : fgvMessages.sv;

  return { ...messages, FgvUi: own };
}
