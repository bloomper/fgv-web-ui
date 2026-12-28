import "server-only";

import Script from "next/script";
import { connection } from "next/server";

const CLIENT_IP_HEADERS = ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"];

/**
 * The address of a path on the Umami analytics server, or null when Umami is not configured.
 */
function umamiUrl(path: string) {
  const base = process.env.UMAMI_URL;

  return base ? `${base.replace(/\/$/, "")}${path}` : null;
}

/**
 * The headers to pass on to Umami: the ones it reads, and the client's address from the first proxy header that has it.
 */
function forwardedHeaders(request: Request) {
  const headers = new Headers();

  for (const name of ["content-type", "user-agent", "accept-language", "x-umami-cache"]) {
    const value = request.headers.get(name);

    if (value) {
      headers.set(name, value);
    }
  }

  const clientIp = CLIENT_IP_HEADERS.map((name) => request.headers.get(name)).find(Boolean);

  if (clientIp) {
    headers.set("x-forwarded-for", clientIp);
  }

  return headers;
}

/**
 * Loads the tracking script from the application's own origin, when Umami is configured. Goes in the root layout.
 */
// Query strings are dropped: searches and filters may hold names and personnummer
export async function Umami() {
  await connection();

  const websiteId = process.env.UMAMI_WEBSITE_ID;

  if (!process.env.UMAMI_URL || !websiteId) {
    return null;
  }

  return (
    <Script
      src="/stats/script.js"
      data-website-id={websiteId}
      data-exclude-search="true"
      data-do-not-track="true"
      data-performance="true"
      data-fetch-credentials="same-origin"
      strategy="afterInteractive"
    />
  );
}

/** For `app/stats/script.js/route.ts`: Umami's tracking script, cached for an hour. */
export async function umamiScript() {
  await connection();

  const url = umamiUrl("/script.js");

  if (!url) {
    return new Response(null, { status: 404 });
  }

  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      return new Response(null, { status: 502 });
    }

    return new Response(await response.text(), {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Error proxying Umami script:", error);

    return new Response(null, { status: 502 });
  }
}

// An Umami event is well under a kilobyte; anyone may post here, so nothing larger is forwarded
const MAX_BODY = 16 * 1024;

/**
 * For `app/stats/api/send/route.ts`: passes Umami events on from the browser, so analytics is served from the
 * application's own origin. Bodies over 16 KB are refused, and those `ignore` is true for are dropped.
 */
export async function sendUmamiEvent(request: Request, ignore?: (body: string) => boolean) {
  const url = umamiUrl("/api/send");

  if (!url) {
    return new Response(null, { status: 404 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) {
    return new Response(null, { status: 413 });
  }

  const body = await request.text();

  if (body.length > MAX_BODY) {
    return new Response(null, { status: 413 });
  }

  if (ignore?.(body)) {
    return new Response(null, { status: 204 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: forwardedHeaders(request),
      body,
      cache: "no-store",
    });

    return new Response(await response.text(), {
      status: response.status,
      headers: { "Content-Type": response.headers.get("content-type") ?? "application/json" },
    });
  } catch (error) {
    console.error("Error proxying Umami event:", error);

    return new Response(null, { status: 502 });
  }
}
