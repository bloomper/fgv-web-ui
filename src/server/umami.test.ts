// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendUmamiEvent as POST, Umami, umamiScript as GET } from "./umami.js";

vi.mock("next/server", async (importOriginal) => ({ ...(await importOriginal<object>()), connection: vi.fn() }));

const fetchMock = vi.fn();

const makeRequest = (headers: Record<string, string>) =>
  new Request("http://localhost/stats/api/send", { method: "POST", body: '{"type":"event"}', headers });

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubEnv("UMAMI_URL", "http://umami-server:3000/");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("stats send POST", () => {
  it("returns 404 when Umami is not configured", async () => {
    vi.stubEnv("UMAMI_URL", "");

    const res = await POST(makeRequest({}));

    expect(res.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("forwards the event with the visitor's address and browser", async () => {
    fetchMock.mockResolvedValue(new Response('{"cache":"abc"}', { headers: { "content-type": "application/json" } }));

    const res = await POST(
      makeRequest({
        "content-type": "application/json",
        "user-agent": "Mozilla/5.0",
        "x-umami-cache": "abc",
        "cf-connecting-ip": "203.0.113.7",
        "x-forwarded-for": "10.0.0.1",
        cookie: "better-auth.session_data=secret",
      })
    );

    const [url, init] = fetchMock.mock.calls[0];
    const headers = init.headers as Headers;

    expect(url).toBe("http://umami-server:3000/api/send");
    expect(init.body).toBe('{"type":"event"}');
    expect(headers.get("x-forwarded-for")).toBe("203.0.113.7");
    expect(headers.get("user-agent")).toBe("Mozilla/5.0");
    expect(headers.get("x-umami-cache")).toBe("abc");
    expect(headers.get("cookie")).toBeNull();
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ cache: "abc" });
  });

  it("falls back to x-forwarded-for without Cloudflare", async () => {
    fetchMock.mockResolvedValue(new Response("{}"));

    await POST(makeRequest({ "x-forwarded-for": "198.51.100.2, 10.0.0.1" }));

    expect((fetchMock.mock.calls[0][1].headers as Headers).get("x-forwarded-for")).toBe("198.51.100.2, 10.0.0.1");
  });

  it("returns 502 when Umami is unreachable", async () => {
    fetchMock.mockRejectedValue(new Error("ECONNREFUSED"));

    const res = await POST(makeRequest({}));

    expect(res.status).toBe(502);
  });

  it("refuses a body larger than an event", async () => {
    const large = new Request("http://localhost/stats/api/send", { method: "POST", body: "x".repeat(16 * 1024 + 1) });

    expect((await POST(large)).status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops what the application ignores", async () => {
    const res = await POST(makeRequest({}), (body) => body.includes("event"));

    expect(res.status).toBe(204);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("the tracking script", () => {
  it("serves Umami's tracker from this origin, cached for an hour", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response("(()=>{})()", { status: 200 }));

    vi.stubGlobal("fetch", fetch);

    const response = await GET();

    expect(fetch).toHaveBeenCalledWith("http://umami-server:3000/script.js", { cache: "no-store" });
    expect(response.headers.get("content-type")).toContain("javascript");
    expect(response.headers.get("cache-control")).toBe("public, max-age=3600");
    expect(await response.text()).toBe("(()=>{})()");
  });

  it("is not found without Umami and a bad gateway when Umami fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(new Response(null, { status: 500 }))
        .mockRejectedValueOnce(new Error("down"))
    );

    expect((await GET()).status).toBe(502);
    expect((await GET()).status).toBe(502);

    vi.stubEnv("UMAMI_URL", "");
    expect((await GET()).status).toBe(404);
  });

  it("is loaded by the page only when Umami is configured", async () => {
    vi.stubEnv("UMAMI_WEBSITE_ID", "");
    expect(await Umami()).toBeNull();

    vi.stubEnv("UMAMI_WEBSITE_ID", "w1");
    expect((await Umami())?.props).toMatchObject({ src: "/stats/script.js", "data-website-id": "w1" });
  });
});
