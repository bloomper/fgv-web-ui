export const SPEXIPEDIA_META = "fgv-spexipedia";

/** Spexipedia's address without a slash at the end ("" in Spexipedia itself), if `SpexipediaAddress` has told the page. */
export function spexipediaUrl(): string | undefined {
  return document.querySelector<HTMLMetaElement>(`meta[name="${SPEXIPEDIA_META}"]`)?.content.replace(/\/+$/, "");
}
