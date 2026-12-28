import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { withFgvMessages } from "../i18n.js";
import { AboutPage } from "./about-page.js";
import { AppProvider } from "./app-provider.js";
import { ErrorPage } from "./error-page.js";
import { useFgvShell } from "./shell-provider.js";
import { SpexipediaSyncStatus } from "./spexipedia-sync-status.js";
import { SupportPage } from "./support-page.js";

const refresh = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const own = {
  sv: {
    Meta: { title: "Spexipedia" },
    About: { heading: "Om Spexipedia", description: "Uppslagsverket" },
    Support: { description: "Hör av dig" },
  },
  en: {
    Meta: { title: "Spexipedia (en)" },
    About: { heading: "About Spexipedia", description: "The encyclopedia" },
    Support: { description: "Write to us" },
  },
};
const intl = (children: React.ReactNode) => (
  <NextIntlClientProvider
    locale="sv"
    messages={withFgvMessages("sv", own.sv)}
  >
    {children}
  </NextIntlClientProvider>
);

describe("the pages every application has", () => {
  it("say what the application is and where to write", () => {
    render(
      intl(
        <>
          <AboutPage
            feedbackEmail="feedback@example.org"
            contributors={[{ name: "Danne", image: "" }]}
          />
          <SupportPage supportEmail="support@example.org" />
        </>
      )
    );

    expect(screen.getByRole("heading", { name: "Om Spexipedia" })).toBeInTheDocument();
    expect(screen.getByText("Danne")).toBeInTheDocument();
    expect(screen.getByText("Hör av dig")).toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "mailto:feedback@example.org",
      "mailto:support@example.org",
    ]);
  });

  it("offer to try again after an error", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const retry = vi.fn();

    render(
      intl(
        <ErrorPage
          error={new Error("down")}
          retry={retry}
        />
      )
    );
    await userEvent.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("show what was skipped from Spexipedia", () => {
    const skipped = {
      sequence: "7",
      change: "UPDATE",
      kind: "SPEX",
      id: "s1",
      error: "No year",
      skippedAt: "2026-12-01T10:00:00Z",
    };
    const { rerender } = render(intl(<SpexipediaSyncStatus sync={{ skipped: [skipped] }} />));

    expect(screen.getByText("No year")).toBeInTheDocument();
    expect(screen.getByText("Aldrig")).toBeInTheDocument();
    rerender(intl(<SpexipediaSyncStatus sync={null} />));
    expect(screen.queryByText("No year")).not.toBeInTheDocument();
  });
});

describe("AppProvider", () => {
  function Page() {
    const t = useTranslations("About");
    const { changeLocale, signOut } = useFgvShell();

    return (
      <button onClick={() => void changeLocale?.("en")}>
        {t("heading")} {signOut ? "kan logga ut" : ""}
      </button>
    );
  }

  it("switches language with the application's texts, and names the tab", async () => {
    render(
      <AppProvider
        locale="sv"
        messages={withFgvMessages("sv", own.sv)}
        loadMessages={async (locale) => own[locale as "sv" | "en"]}
        signOut={vi.fn()}
      >
        <Page />
      </AppProvider>
    );
    expect(document.title).toBe("Spexipedia");

    await userEvent.click(screen.getByRole("button", { name: "Om Spexipedia kan logga ut" }));
    await waitFor(() => expect(screen.getByRole("button", { name: /About Spexipedia/ })).toBeInTheDocument());
    expect(document.documentElement.lang).toBe("en");
    expect(document.cookie).toContain("locale=en");
    expect(document.title).toBe("Spexipedia (en)");
    expect(refresh).toHaveBeenCalled();
  });
});
