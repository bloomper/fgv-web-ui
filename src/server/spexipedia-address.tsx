import "server-only";

import { connection } from "next/server";
import { SPEXIPEDIA_META } from "../shell/spexipedia.js";

/**
 * Tells the page where Spexipedia is (`SPEXIPEDIA_WEB_URL`), for everyone, logged in or not: the theme menu shows the
 * spex' posters from there and links to their pages. Goes in the root layout, beside `Umami`; Spexipedia itself gives
 * its `url` as "/".
 */
export async function SpexipediaAddress({ url }: { url?: string }) {
  await connection();

  const address = url ?? process.env.SPEXIPEDIA_WEB_URL?.trim();

  return address ? (
    <meta
      name={SPEXIPEDIA_META}
      content={address}
    />
  ) : null;
}
