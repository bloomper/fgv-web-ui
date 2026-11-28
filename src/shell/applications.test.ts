import { describe, expect, it } from "vitest";
import { APPLICATIONS, resolveApplications } from "./applications.js";

const env = {
  SPEXIPEDIA_WEB_URL: "https://spexipedia.example/",
  SPEXIFY_WEB_URL: "https://spexify.example",
  MEMBERSHIP_WEB_URL: "https://membership.example",
};

const allEnv = {
  ...env,
  SPEXGRAM_WEB_URL: "https://spexgram.example",
  SPEXREGISTER_WEB_URL: "https://spexregister.example",
};

const claims = (...clients: string[]) => ({
  resource_access: Object.fromEntries(clients.map((client) => [client, { roles: ["USER"] }])),
});

describe("resolveApplications", () => {
  it("keeps the one order in every application", () => {
    const fromSpexify = resolveApplications("spexify", claims("fgv-membership", "fgv-spexipedia"), env);
    const fromMembership = resolveApplications("membership", claims("fgv-spexify", "fgv-spexipedia"), env);

    expect(fromSpexify.map((application) => application.id)).toEqual(["membership", "spexipedia", "spexify"]);
    expect(fromMembership.map((application) => application.id)).toEqual(["membership", "spexipedia", "spexify"]);
  });

  it("links the current application to its own start page", () => {
    expect(resolveApplications("spexify", {}, env)).toEqual([{ id: "spexify", url: "/", current: true }]);
  });

  it("leaves out applications without the USER role or without an address", () => {
    const applications = resolveApplications("spexify", claims("fgv-spexgram", "fgv-membership"), env);

    expect(applications.map((application) => application.id)).toEqual(["membership", "spexify"]);
  });

  it("opens Spexipedia, Spexgram and Medlemskap through a silent login, without a trailing slash", () => {
    const applications = resolveApplications(
      "spexify",
      claims("fgv-spexipedia", "fgv-spexgram", "fgv-membership"),
      allEnv
    );
    const url = (id: string) => applications.find((application) => application.id === id)?.url;

    expect(url("spexipedia")).toBe("https://spexipedia.example/api/auth/login?silent=1");
    expect(url("spexgram")).toBe("https://spexgram.example/api/auth/login?silent=1");
    expect(url("membership")).toBe("https://membership.example/api/auth/login?silent=1");
  });

  it("opens an application without a visitors' page directly", () => {
    const spexregister = resolveApplications("spexify", claims("fgv-spexregister"), allEnv).find(
      (application) => application.id === "spexregister"
    );

    expect(spexregister?.url).toBe("https://spexregister.example");
  });

  it("lists every FGV application once", () => {
    expect(new Set(APPLICATIONS.map((application) => application.id)).size).toBe(8);
  });
});
