/**
 * Whether `pathname` is the page at `url` or a page beneath it, so that an entry stays highlighted on its subpages,
 * e.g. "Spexare" on `/spexare/123`. The start page `/` matches only itself.
 */
export function isWithin(pathname: string, url: string): boolean {
    if (url === "/") {
        return pathname === "/";
    }

    const base = url.replace(/\/+$/, "");

    return pathname === base || pathname.startsWith(`${base}/`);
}
