/**
 * The addresses and names of signing in and out with Keycloak, the same in every application. No server is needed; what
 * a user may do is each application's own (`utils/auth.ts`).
 */
import { themeBase } from "./themes.js";

/**
 * Set for a minute when the app has asked Keycloak whether the user is already logged in to another FGV application.
 */
export const SSO_CHECKED_COOKIE = "sso_checked";

/**
 * The page a request is for, which the proxy hands to the layout so that a login can come back to it.
 */
export const RETURN_TO_HEADER = "x-fgv-return-to";

/** The theme as Keycloak's pages know it: they are light or dark, so a spex theme is the one it is based on. */
export const normalizeTheme = themeBase;

/**
 * The Keycloak logout address with the user's language and theme, so the logout page matches the application.
 */
export const appendLogoutParams = (logoutUrl: string, locale?: string, theme?: "light" | "dark" | "system"): string => {
  if (!locale && !theme) {
    return logoutUrl;
  }

  const separator = logoutUrl.includes("?") ? "&" : "?";
  const urlParams = new URLSearchParams();

  if (locale) {
    urlParams.append("ui_locales", locale);
  }
  if (theme) {
    urlParams.append("theme", theme);
  }

  return `${logoutUrl}${separator}${urlParams.toString()}`;
};

/**
 * Where to come back to after logging in: a path in this application, never another site.
 */
export function returnPath(value: string | null): string {
  // Browsers drop tabs and newlines from addresses, so "/\t/evil.example" would become "//evil.example": refuse
  // whitespace, control characters and backslashes anywhere, not only after the first slash
  if (!value || !/^\/(?!\/)/.test(value) || /[\s\\\u0000-\u001f\u007f]/.test(value)) {
    return "/";
  }
  try {
    const url = new URL(value, "http://return.invalid");

    return url.origin === "http://return.invalid" && !url.pathname.startsWith("/api/")
      ? `${url.pathname}${url.search}${url.hash}`
      : "/";
  } catch {
    return "/";
  }
}

/**
 * The login address that comes back to the path afterwards.
 */
export function loginHref(path: string | null | undefined): string {
  const back = returnPath(path ?? null);

  return back === "/" ? "/api/auth/login" : `/api/auth/login?returnTo=${encodeURIComponent(back)}`;
}

/**
 * The address that asks Keycloak, without showing it, whether the user is logged in to another FGV application, and
 * comes back to the path either way.
 */
export function silentLoginHref(path: string | null | undefined): string {
  const back = returnPath(path ?? null);

  return back === "/" ? "/api/auth/login?silent=1" : `/api/auth/login?silent=1&returnTo=${encodeURIComponent(back)}`;
}
