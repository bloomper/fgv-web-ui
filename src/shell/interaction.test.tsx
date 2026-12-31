import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { fgvMessages } from "../i18n.js";
import { SidebarProvider } from "../ui/sidebar.js";
import { TooltipProvider } from "../ui/tooltip.js";
import { AppSwitcher } from "./app-switcher.js";
import { NavMain } from "./nav-main.js";
import { FgvShellProvider } from "./shell-provider.js";
import { LanguageToggle, ModeToggle } from "./toggles.js";
import { ConfirmButton } from "./confirm-button.js";
import { type Dialogs, DialogsProvider, useDialogs } from "./dialogs.js";
import { SPEX_THEMES, spexOf, THEMED_SPEX, wearSpex } from "./themes.js";
import { SPEXIPEDIA_META } from "./spexipedia.js";
import { Page, PageHeader } from "./page-header.js";

const sv = fgvMessages.sv;
const setTheme = vi.hoisted(() => vi.fn());
let theme: string | undefined;
let pathname = "/";

vi.mock("next-themes", () => ({ useTheme: () => ({ theme, setTheme }) }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children?: ReactNode; href: string }) => (
    <a
      href={href}
      {...props}
    >
      {children}
    </a>
  ),
}));

const track = vi.fn();
const changeLocale = vi.fn();

const withShell = (children: ReactNode) => (
  <NextIntlClientProvider
    locale="sv"
    messages={{ FgvUi: sv }}
  >
    <FgvShellProvider
      changeLocale={changeLocale}
      track={track}
    >
      {children}
    </FgvShellProvider>
  </NextIntlClientProvider>
);

beforeEach(() => {
  vi.clearAllMocks();
  pathname = "/";
  theme = undefined;
  wearSpex(undefined);
  document.head.innerHTML = "";
});

afterEach(cleanup);

describe("the header toggles", () => {
  it("changes the theme, remembers it in a cookie and counts the change", async () => {
    render(withShell(<ModeToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));
    await userEvent.click(await screen.findByRole("menuitem", { name: sv.themes.dark }));

    expect(setTheme).toHaveBeenCalledWith("dark");
    expect(document.cookie).toContain("theme=dark");
    expect(track).toHaveBeenCalledWith("theme-change", { theme: "dark" });
  });

  it("offers the spex themes in a group, and marks the one chosen", async () => {
    render(withShell(<ModeToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));
    await userEvent.click(await screen.findByRole("menuitem", { name: sv.themes["theme-poster"] }));

    expect(setTheme).toHaveBeenCalledWith("theme-poster");
    expect(document.cookie).toContain("theme=theme-poster");

    // The menu that was clicked is gone before it is opened again, or the closing one could be found
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));
    const group = await screen.findByRole("group", { name: sv.spexThemes });
    const chosen = within(group).getByRole("menuitem", { name: sv.themes["theme-poster"] });
    expect(chosen.getAttribute("aria-current")).toBe("true");
  });

  it("shows the chosen spex theme's own icon on the button", () => {
    const icons = SPEX_THEMES.map((name) => {
      theme = name;
      const { unmount } = render(withShell(<ModeToggle />));
      const shown = screen.getByRole("button", { name: sv.toggleTheme }).querySelectorAll("svg");
      const icon = shown[0].innerHTML;

      // Only its own: the sun or the moon would lie on top of it
      expect(shown).toHaveLength(1);
      unmount();
      return icon;
    });

    expect(new Set(icons).size).toBe(SPEX_THEMES.length);
  });

  it("wears the spex of the day, and says which one it is", async () => {
    render(withShell(<ModeToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));

    const today = spexOf("surprise")!;
    const item = await screen.findByRole("menuitem", { name: new RegExp(`${sv.themes.surprise}.*${today.year}`) });

    await userEvent.click(item);

    expect(setTheme).toHaveBeenCalledWith(today.theme);
    expect(document.cookie).toContain("theme=surprise");
    expect(document.documentElement.dataset.spex).toBe(today.id);
  });

  it("lets the user look for a spex and wear it, with the dialog still open", async () => {
    document.head.innerHTML = `<meta name="${SPEXIPEDIA_META}" content="https://spexipedia.example.org/">`;
    render(withShell(<ModeToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));
    await userEvent.click(await screen.findByRole("menuitem", { name: new RegExp(sv.spexPicker.choose) }));

    const dialog = await screen.findByRole("dialog", { name: sv.spexPicker.title });

    expect(within(dialog).getAllByRole("radio")).toHaveLength(THEMED_SPEX.length);

    await userEvent.type(within(dialog).getByRole("searchbox"), "caesarion 1953");
    expect(within(dialog).getAllByRole("radio")).toHaveLength(1);

    await userEvent.clear(within(dialog).getByRole("searchbox"));
    await userEvent.selectOptions(within(dialog).getByRole("combobox"), "Veraspexet");
    expect(within(dialog).getByRole("radio", { name: /Taj Mahal/ })).toBeInTheDocument();
    expect(within(dialog).queryByRole("radio", { name: /Ali Baba/ })).toBeNull();
    await userEvent.selectOptions(within(dialog).getByRole("combobox"), "Gamla Chalmersspexet");
    await userEvent.click(within(dialog).getByRole("radio", { name: /Ali Baba/ }));

    expect(setTheme).toHaveBeenCalledWith("theme-spex-dark");
    expect(document.cookie).toContain("theme=spex-1997-ali-baba");
    expect(document.documentElement.dataset.spex).toBe("1997-ali-baba");
    expect(track).toHaveBeenCalledWith("theme-change", { theme: "spex-1997-ali-baba" });
    expect(within(dialog).getByRole("radio", { name: /Ali Baba/ })).toBeChecked();
    const poster = () =>
      within(dialog)
        .getByRole("radio", { name: /Ali Baba/ })
        .closest("label")!
        .querySelector("img");

    expect(poster()).toHaveAttribute("src", "https://spexipedia.example.org/api/posters/1997-ali-baba");
    // Spexipedia is down, or has no poster: the spex' own mark
    fireEvent.error(poster()!);
    expect(poster()).toBeNull();
    expect(within(dialog).getByRole("link", { name: /Ali Baba/ })).toHaveAttribute(
      "href",
      "https://spexipedia.example.org/spex/1997-ali-baba"
    );
  });

  it("takes the spex off with another theme", async () => {
    wearSpex("spex-1996-nobel");
    render(withShell(<ModeToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleTheme }));
    await userEvent.click(await screen.findByRole("menuitem", { name: sv.themes.light }));

    expect(document.documentElement.dataset.spex).toBeUndefined();
  });

  it("changes the language through the application and counts the change", async () => {
    render(withShell(<LanguageToggle />));

    await userEvent.click(screen.getByRole("button", { name: sv.toggleLanguage }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "English" }));

    expect(changeLocale).toHaveBeenCalledWith("en");
    expect(track).toHaveBeenCalledWith("language-change", { locale: "en" });
  });
});

describe("AppSwitcher", () => {
  beforeEach(() => {
    // jsdom cannot navigate: silence its complaint when a link is followed
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("is just the name, not a heading, when there is no other application", () => {
    render(withShell(<AppSwitcher applications={[{ id: "spexregister", url: "/", current: true }]} />));

    expect(screen.getByText(sv.applications.spexregister, { selector: "p > span" })).toBeDefined();
    // The page has its own heading; the application name is not one
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("lists the applications, links to the others and marks the current one", async () => {
    render(
      withShell(
        <AppSwitcher
          applications={[
            { id: "spexregister", url: "/", current: true },
            { id: "spexify", url: "https://spexify.example.org", current: false },
          ]}
        />
      )
    );

    await userEvent.click(screen.getByRole("button", { name: sv.applications.spexregister }));

    const current = await screen.findByRole("menuitem", { name: sv.applications.spexregister });
    expect(current.getAttribute("href")).toBe("/");
    expect(current.getAttribute("aria-current")).toBe("true");

    const other = screen.getByRole("menuitem", { name: sv.applications.spexify });
    expect(other.getAttribute("href")).toBe("https://spexify.example.org");
    expect(other.hasAttribute("aria-current")).toBe(false);
  });

  it("tracks a switch to another application", async () => {
    render(
      withShell(
        <AppSwitcher
          applications={[
            { id: "spexregister", url: "/", current: true },
            { id: "revival", url: "https://revival.example.org", current: false },
          ]}
        />
      )
    );

    await userEvent.click(screen.getByRole("button", { name: sv.applications.spexregister }));
    await userEvent.click(await screen.findByRole("menuitem", { name: sv.applications.revival }));

    expect(track).toHaveBeenCalledWith("app-switch", { to: "revival" });
  });
});

describe("NavMain", () => {
  const items = [{ title: "Spex", url: "/spex", items: [{ title: "Hantera", url: "/spex/manage" }] }];

  const tree = () =>
    withShell(
      <TooltipProvider>
        <SidebarProvider>
          <NavMain items={items} />
        </SidebarProvider>
      </TooltipProvider>
    );

  const toggle = () => screen.getByRole("button", { name: sv.toggle });

  // The open state derives from the pathname. While this was an uncontrolled Collapsible with `defaultOpen`, any
  // client-side navigation changed that default after mount and Base UI warned. jsdom runs in development, so the
  // warning is live here.
  it("does not warn about a changing uncontrolled default when navigation changes the active section", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    const { rerender } = render(tree());
    pathname = "/spex/manage";
    rerender(tree());

    const messages = [...errorSpy.mock.calls, ...warnSpy.mock.calls].map((call) => call.map(String).join(" "));

    expect(messages.filter((m) => /default open state/i.test(m))).toEqual([]);

    errorSpy.mockRestore();
    warnSpy.mockRestore();
  });

  it("opens the section that navigation makes active", () => {
    const { rerender } = render(tree());
    expect(toggle().getAttribute("aria-expanded")).toBe("false");

    pathname = "/spex/manage";
    rerender(tree());

    expect(toggle().getAttribute("aria-expanded")).toBe("true");
  });

  it("starts open when the section is already active on mount", () => {
    pathname = "/spex/manage";
    render(tree());

    expect(toggle().getAttribute("aria-expanded")).toBe("true");
  });

  it("leaves a section open after navigating away rather than collapsing under the user", () => {
    pathname = "/spex/manage";
    const { rerender } = render(tree());

    pathname = "/news";
    rerender(tree());

    expect(toggle().getAttribute("aria-expanded")).toBe("true");
  });

  it("keeps an entry highlighted on the pages beneath it", () => {
    pathname = "/spex/manage/42";
    render(tree());

    expect(screen.getByRole("link", { name: "Hantera" }).getAttribute("data-active")).not.toBeNull();
  });
});

describe("confirmations", () => {
  it("asks with an alert dialog before ConfirmButton acts", async () => {
    const onConfirm = vi.fn();

    render(
      withShell(
        <ConfirmButton
          label="Ta bort"
          title="Ta bort spexet?"
          variant="destructive"
          onConfirm={onConfirm}
        />
      )
    );

    await userEvent.click(screen.getByRole("button", { name: "Ta bort" }));
    expect(await screen.findByRole("alertdialog", { name: "Ta bort spexet?" })).toBeDefined();

    await userEvent.click(screen.getByRole("button", { name: sv.confirm }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("resolves useDialogs().confirm with the answer, in the same alert dialog", async () => {
    let dialogs: Dialogs | undefined;
    const Capture = () => {
      dialogs = useDialogs();
      return null;
    };

    render(
      withShell(
        <DialogsProvider>
          <Capture />
        </DialogsProvider>
      )
    );

    const confirmed = dialogs!.confirm({ title: "Tömma papperskorgen?", destructive: true });
    expect(await screen.findByRole("alertdialog", { name: "Tömma papperskorgen?" })).toBeDefined();
    await userEvent.click(screen.getByRole("button", { name: sv.cancel }));
    expect(await confirmed).toBe(false);

    const again = dialogs!.confirm({ title: "Tömma papperskorgen?", confirmLabel: "Töm" });
    await userEvent.click(await screen.findByRole("button", { name: "Töm" }));
    expect(await again).toBe(true);
  });

  it("resolves a prompt with the trimmed text", async () => {
    let dialogs: Dialogs | undefined;
    const Capture = () => {
      dialogs = useDialogs();
      return null;
    };

    render(
      withShell(
        <DialogsProvider>
          <Capture />
        </DialogsProvider>
      )
    );

    const name = dialogs!.prompt({ title: "Ny spellista", label: "Namn" });
    await userEvent.type(await screen.findByLabelText("Namn"), "  Favoriter ");
    await userEvent.click(screen.getByRole("button", { name: sv.confirm }));
    expect(await name).toBe("Favoriter");
  });
});

describe("Page", () => {
  it("keeps data pages close and gives content pages room", () => {
    const { container } = render(
      <>
        <Page>
          <PageHeader title="Spexare" />
        </Page>
        <Page variant="content">
          <PageHeader title="Om spexet" />
        </Page>
      </>
    );
    const [data, content] = container.querySelectorAll("[data-page]");

    expect(data.className).toContain("gap-4");
    expect(content.className).toContain("gap-6");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(2);
  });
});
