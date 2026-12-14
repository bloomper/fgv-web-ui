import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { fgvMessages } from "../i18n.js";
import { PAGE_SIZES, pageOf, pageSizeOf } from "./pagination.js";
import { ServerPagination } from "./server-pagination.js";

const push = vi.hoisted(() => vi.fn());
let search = "";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin/users",
  useRouter: () => ({ push }),
  useSearchParams: () => new URLSearchParams(search),
}));

const show = (props: Parameters<typeof ServerPagination>[0]) =>
  render(
    <NextIntlClientProvider
      locale="sv"
      messages={{ FgvUi: fgvMessages.sv }}
    >
      <ServerPagination {...props} />
    </NextIntlClientProvider>
  );

const disabled = (button: HTMLElement) => (button as HTMLButtonElement).disabled;

beforeEach(() => {
  vi.clearAllMocks();
  search = "";
});

afterEach(cleanup);

describe("the address' page and size", () => {
  it("read the page counted from 1, the first for anything else", () => {
    expect(pageOf("3")).toBe(3);
    expect(pageOf(["2", "5"])).toBe(2);
    expect(pageOf(undefined)).toBe(1);
    expect(pageOf("0")).toBe(1);
    expect(pageOf("-2")).toBe(1);
    expect(pageOf("2.5")).toBe(1);
    expect(pageOf("x")).toBe(1);
  });

  it("read only the sizes offered", () => {
    expect(pageSizeOf("20", 25)).toBe(20);
    expect(pageSizeOf("21", 25)).toBe(25);
    expect(pageSizeOf(undefined, 25)).toBe(25);
    expect(PAGE_SIZES).toContain(25);
  });
});

describe("the server's pagination", () => {
  it("goes to the other pages, keeping the rest of the address", async () => {
    search = "q=anna&page=2";
    show({ page: 2, pageSize: 25, pages: 4 });

    expect(screen.getByText("Sida 2 av 4")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Föregående sida" }));
    expect(push).toHaveBeenLastCalledWith("/admin/users?q=anna&page=1");
    await userEvent.click(screen.getByRole("button", { name: "Nästa sida" }));
    expect(push).toHaveBeenLastCalledWith("/admin/users?q=anna&page=3");
    await userEvent.click(screen.getByRole("button", { name: "Sista sidan" }));
    expect(push).toHaveBeenLastCalledWith("/admin/users?q=anna&page=4");
    await userEvent.click(screen.getByRole("button", { name: "Första sidan" }));
    expect(push).toHaveBeenLastCalledWith("/admin/users?q=anna&page=1");
  });

  it("can go neither back from the first page nor on from the last", () => {
    show({ page: 1, pageSize: 25, pages: 1 });

    expect(disabled(screen.getByRole("button", { name: "Första sidan" }))).toBe(true);
    expect(disabled(screen.getByRole("button", { name: "Föregående sida" }))).toBe(true);
    expect(disabled(screen.getByRole("button", { name: "Nästa sida" }))).toBe(true);
    expect(disabled(screen.getByRole("button", { name: "Sista sidan" }))).toBe(true);
  });

  it("without the number of pages, has no last page and asks hasNext", () => {
    show({ page: 3, pageSize: 25, hasNext: true });

    expect(screen.getByText("Sida 3")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Sista sidan" })).toBeNull();
    expect(disabled(screen.getByRole("button", { name: "Nästa sida" }))).toBe(false);
  });
});
