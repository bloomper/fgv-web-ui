import { SPEX_INDEX } from "./spex-index.generated.js";

/**
 * The themes every FGV application offers, in the order the theme menu lists them.
 *
 * `base` says whether a theme is a light or a dark one, for what only knows those two: the toasts, Keycloak's login
 * page. The playful ones are called `theme-…`; the menu keeps them in a group of their own, and `styles/spex/base.css`
 * goes by the name. To add one: an entry here, its icon in `toggles.tsx`, its name in `messages/` (`themes.<name>`),
 * its doodles in `spex-doodles.tsx`, and `styles/spex/<name>.css`, imported by `fgv.css`.
 */
export const THEMES = [
  { name: "light", base: "light" },
  { name: "dark", base: "dark" },
  { name: "theme-curtain", base: "dark" },
  { name: "theme-poster", base: "light" },
  { name: "theme-silent", base: "dark" },
  { name: "theme-nights", base: "dark" },
  { name: "theme-royal", base: "light" },
  { name: "theme-western", base: "light" },
  { name: "theme-script", base: "light" },
] as const;

export type ThemeName = (typeof THEMES)[number]["name"];
export type SpexThemeName = Extract<ThemeName, `theme-${string}`>;
/** The themes of the spex themselves, as next-themes and the CSS know them; which spex it is, is beside them. */
export type SpexOwnThemeName = "theme-spex-light" | "theme-spex-dark";
/** What a user can choose: a theme, the device's light or dark one, a spex (`spex-<slug>`), or the spex of the day. */
export type ThemeChoice = ThemeName | "system" | "surprise" | `spex-${string}`;

/** A spex with a theme of its own. They are made in `spex/catalogue.ts`; the slug is Spexipedia's. */
export type ThemedSpex = { id: string; year: string; world: string; theme: SpexOwnThemeName };

export const THEMED_SPEX: ReadonlyArray<ThemedSpex> = SPEX_INDEX.split(" ").map((entry) => {
  const [id, world, base] = entry.split(":");

  return { id, year: id.slice(0, 4), world, theme: base === "d" ? "theme-spex-dark" : "theme-spex-light" };
});

/** How far apart in the list two days' spex are, so that they do not come in the order of their years. */
export const SPEX_STEP = 37;

/** The spex a choice stands for: the chosen one, or for "surprise" the day's, the same in every application. */
export function spexOf(choice: ThemeChoice | undefined, now: number = Date.now()): ThemedSpex | undefined {
  // ThemeProvider's inline script does the same sum
  return choice === "surprise"
    ? THEMED_SPEX[(Math.floor(now / 86_400_000) * SPEX_STEP) % THEMED_SPEX.length]
    : choice?.startsWith("spex-")
      ? THEMED_SPEX.find((spex) => spex.id === choice.slice(5))
      : undefined;
}

export const THEME_COOKIE = "theme";

export function isSpexTheme(value: unknown): value is SpexThemeName {
  return typeof value === "string" && value.startsWith("theme-") && THEMES.some((theme) => theme.name === value);
}

export const SPEX_THEMES: ReadonlyArray<SpexThemeName> = THEMES.map((theme) => theme.name).filter(isSpexTheme);

export function isThemeChoice(value: unknown): value is ThemeChoice {
  return (
    value === "system" ||
    value === "surprise" ||
    THEMES.some((theme) => theme.name === value) ||
    (typeof value === "string" && value.startsWith("spex-") && !!spexOf(value as ThemeChoice))
  );
}

/** The theme a choice stands for: itself, or the light or dark one that wears the chosen spex' or the day's colours. */
export function resolveTheme(choice: ThemeChoice, now: number = Date.now()): ThemeName | SpexOwnThemeName | "system" {
  return spexOf(choice, now)?.theme ?? (choice as ThemeName | "system");
}

const SPEX_CHANGE = "fgv-spex-change";

/** Puts the choice's spex on the root element, where the CSS finds it; none for the other themes. */
export function wearSpex(choice: ThemeChoice | undefined) {
  const spex = spexOf(choice);
  const { dataset } = document.documentElement;

  if (dataset.spex === spex?.id) {
    return;
  }
  if (spex) {
    dataset.spex = spex.id;
    dataset.spexWorld = spex.world;
  } else {
    delete dataset.spex;
    delete dataset.spexWorld;
  }
  window.dispatchEvent(new Event(SPEX_CHANGE));
}

/** For `useSyncExternalStore`: the id of the spex the page wears. */
export const wornSpex = {
  subscribe(onChange: () => void) {
    window.addEventListener(SPEX_CHANGE, onChange);
    return () => window.removeEventListener(SPEX_CHANGE, onChange);
  },
  get: () => document.documentElement.dataset.spex,
};

/** The choice as light, dark or system, for what knows no other themes; undefined when it is not a theme. */
export function themeBase(value: string | null | undefined): "light" | "dark" | "system" | undefined {
  if (!isThemeChoice(value)) {
    return undefined;
  }
  const name = resolveTheme(value);

  return name === "system"
    ? name
    : name.startsWith("theme-spex-")
      ? (name.slice(11) as "light" | "dark")
      : THEMES.find((theme) => theme.name === name)?.base;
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

/** The choice in a cookie header. The last one counts: a cookie of the application's own, from before, comes first. */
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
