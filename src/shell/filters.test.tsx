import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LinkChips, chipVariants } from "./chips.js";
import { LinkSegments, LinkTabs } from "./link-tabs.js";
import { FilterBar, FilterReset, FilterSearch, FilterToggle } from "./url-filters.js";

const replace = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  usePathname: () => "/manage/albums",
  useRouter: () => ({ replace }),
}));

beforeEach(() => vi.clearAllMocks());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("the filters in the address", () => {
  it("toggle a value, keep the others and leave the page", async () => {
    render(
      <FilterBar
        label="Filter"
        values={{ q: "nobel", page: "3" }}
      >
        <FilterToggle
          name="unpublished"
          label="Opublicerade"
        />
      </FilterBar>
    );
    await userEvent.click(screen.getByRole("button", { name: "Opublicerade" }));

    expect(replace).toHaveBeenCalledWith("/manage/albums?q=nobel&unpublished=1", { scroll: false });
  });

  it("search a moment after typing stops", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    render(
      <FilterBar
        label="Filter"
        values={{}}
      >
        <FilterSearch
          name="q"
          label="Sök"
        />
      </FilterBar>
    );
    await userEvent.type(screen.getByRole("searchbox", { name: "Sök" }), "bojan ");
    expect(replace).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTime(500));

    expect(replace).toHaveBeenCalledWith("/manage/albums?q=bojan", { scroll: false });
  });

  it("reset only while one of them is set", async () => {
    const { rerender } = render(
      <FilterBar
        label="Filter"
        values={{}}
      >
        <FilterReset
          names={["q"]}
          label="Återställ"
        />
      </FilterBar>
    );
    expect(screen.queryByRole("button", { name: "Återställ" })).toBeNull();

    rerender(
      <FilterBar
        label="Filter"
        values={{ q: "x", sort: "title" }}
      >
        <FilterReset
          names={["q"]}
          label="Återställ"
        />
      </FilterBar>
    );
    await userEvent.click(screen.getByRole("button", { name: "Återställ" }));

    expect(replace).toHaveBeenCalledWith("/manage/albums?sort=title", { scroll: false });
  });
});

describe("tabs, segments and chips", () => {
  const items = [
    { href: "/a", label: "A", active: true },
    { href: "/b", label: "B", active: false },
  ];

  it("mark the chosen link as the current page, in text-sm", () => {
    render(
      <>
        <LinkTabs
          items={items}
          label="Flikar"
        />
        <LinkSegments
          items={items}
          label="Visa"
        />
        <LinkChips
          items={items}
          label="Kategori"
        />
      </>
    );

    for (const name of ["Flikar", "Visa", "Kategori"]) {
      const nav = screen.getByRole("navigation", { name });
      const links = nav.querySelectorAll("a");

      expect(links[0].getAttribute("aria-current")).toBe("page");
      expect(links[1].hasAttribute("aria-current")).toBe(false);
      expect(links[0].className).toContain("text-sm");
    }
  });

  it("fill a chosen chip", () => {
    expect(chipVariants({ active: true })).toContain("bg-primary");
    expect(chipVariants()).not.toContain("bg-primary");
  });
});
