import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { fgvMessages } from "../i18n.js";
import { AppSwitcher } from "./app-switcher.js";
import { DataEmpty } from "./data-empty.js";
import { PageHeader } from "./page-header.js";

const withIntl = (children: React.ReactNode) => (
  <NextIntlClientProvider
    locale="sv"
    messages={{ FgvUi: fgvMessages.sv }}
  >
    {children}
  </NextIntlClientProvider>
);

describe("shell", () => {
  it("names the current application when there is nothing to switch to", () => {
    render(withIntl(<AppSwitcher applications={[{ id: "archive", url: "/", current: true }]} />));

    expect(screen.getByText("Spexarkiv")).toBeDefined();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("offers a menu when there are other applications", () => {
    render(
      withIntl(
        <AppSwitcher
          title="Spexify"
          applications={[
            { id: "spexify", url: "/", current: true },
            { id: "spexflix", url: "https://spexflix.example", current: false },
          ]}
        />
      )
    );

    expect(screen.getByRole("button", { name: /Spexify/ })).toBeDefined();
  });

  it("sets the page title as the one h1", () => {
    render(
      <PageHeader
        title="Spexare"
        description="Alla som varit med."
      />
    );

    expect(screen.getByRole("heading", { level: 1, name: "Spexare" })).toBeDefined();
  });

  it("leaves out the empty state's description on null", () => {
    render(
      withIntl(
        <DataEmpty
          title="Inga träffar"
          description={null}
        />
      )
    );

    expect(screen.getByText("Inga träffar")).toBeDefined();
    expect(screen.queryByText(fgvMessages.sv.noDataDescription)).toBeNull();
  });
});
