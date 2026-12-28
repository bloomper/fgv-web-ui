/**
 * The themes every FGV application offers, in the order the theme menu lists them (it adds "system" last).
 *
 * `base` says whether a theme is a light or a dark one, for what only knows those two: the toasts, Keycloak's login
 * page. To add a theme: an entry here, its icon in `toggles.tsx`, its name in `messages/` (`themes.<name>`), and a
 * stylesheet in `styles/` with its tokens under `:root.<name>`.
 */
export const THEMES = [
  { name: "light", base: "light" },
  { name: "dark", base: "dark" },
  { name: "spex", base: "dark" },
] as const;

export type ThemeName = (typeof THEMES)[number]["name"];
export type ThemeChoice = ThemeName | "system";

export const THEME_COOKIE = "theme";

export function isThemeChoice(value: unknown): value is ThemeChoice {
  return value === "system" || THEMES.some((theme) => theme.name === value);
}

/** The choice as light, dark or system, for what knows no other themes; undefined when it is not a theme. */
export function themeBase(value: string | null | undefined): "light" | "dark" | "system" | undefined {
  return value === "system" ? value : THEMES.find((theme) => theme.name === value)?.base;
}

/**
 * The domain the theme cookie is set on, so the choice follows the user between the applications: the one above the
 * application's own (`fgv.nu` for `spexipedia.fgv.nu`). None for localhost and addresses, where the applications
 * share the host already.
 */
export function themeCookieDomain(hostname: string): string | undefined {
  const labels = hostname.split(".");

  return labels.length < 3 || /^[\d.]+$/.test(hostname) || hostname.includes(":")
    ? undefined
    : labels.slice(1).join(".");
}

/** The theme in a cookie header. The last one counts: a cookie of the application's own, from before, comes first. */
export function themeFromCookies(cookies: string): ThemeChoice | undefined {
  const value = cookies
    .split(/;\s*/)
    .filter((cookie) => cookie.startsWith(`${THEME_COOKIE}=`))
    .at(-1)
    ?.slice(THEME_COOKIE.length + 1);

  return isThemeChoice(value) ? value : undefined;
}

/** Remembers the choice for a year, in every FGV application. */
export function rememberTheme(theme: ThemeChoice) {
  const domain = themeCookieDomain(window.location.hostname);

  if (domain) {
    // One of the application's own, from before the choice was shared, would shadow the shared one
    document.cookie = `${THEME_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  }
  document.cookie = `${THEME_COOKIE}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${domain ? `; Domain=${domain}` : ""}`;
}
