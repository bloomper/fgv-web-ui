import {describe, expect, it} from "vitest";
import {APPLICATIONS, resolveApplications} from "./applications.js";

const env = {
    SPEXIPEDIA_WEB_URL: "https://spexipedia.example/",
    SPEXIFY_WEB_URL: "https://spexify.example",
    MEMBERSHIP_WEB_URL: "https://membership.example",
};

const claims = (...clients: string[]) => ({
    resource_access: Object.fromEntries(clients.map(client => [client, {roles: ["USER"]}])),
});

describe("resolveApplications", () => {
    it("keeps the one order in every application", () => {
        const fromSpexify = resolveApplications("spexify", claims("fgv-membership", "fgv-spexipedia"), env);
        const fromMembership = resolveApplications("membership", claims("fgv-spexify", "fgv-spexipedia"), env);

        expect(fromSpexify.map(application => application.id)).toEqual(["membership", "spexipedia", "spexify"]);
        expect(fromMembership.map(application => application.id)).toEqual(["membership", "spexipedia", "spexify"]);
    });

    it("links the current application to its own start page", () => {
        expect(resolveApplications("spexify", {}, env)).toEqual([{id: "spexify", url: "/", current: true}]);
    });

    it("leaves out applications without the USER role or without an address", () => {
        const applications = resolveApplications("spexify", claims("fgv-spexgram", "fgv-membership"), env);

        expect(applications.map(application => application.id)).toEqual(["membership", "spexify"]);
    });

    it("opens Spexipedia and Spexgram through a silent login, without a trailing slash", () => {
        const spexipedia = resolveApplications("spexify", claims("fgv-spexipedia"), env)[0];

        expect(spexipedia.url).toBe("https://spexipedia.example/api/auth/login?silent=1");
    });

    it("lists every FGV application once", () => {
        expect(new Set(APPLICATIONS.map(application => application.id)).size).toBe(8);
    });
});
