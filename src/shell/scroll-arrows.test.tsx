import { useRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { fgvMessages } from "../i18n.js";
import { ScrollArrows } from "./scroll-arrows.js";

const sv = fgvMessages.sv;

function Row() {
  const row = useRef<HTMLUListElement>(null);

  return (
    <NextIntlClientProvider
      locale="sv"
      messages={{ FgvUi: sv }}
    >
      <ScrollArrows row={row} />
      <ul
        ref={row}
        data-testid="row"
      />
    </NextIntlClientProvider>
  );
}

/** jsdom has no layout: a row 100 wide with 300 to show. */
function layOut(row: HTMLElement, scrollLeft: number, scrollWidth = 300) {
  Object.defineProperties(row, {
    clientWidth: { configurable: true, value: 100 },
    scrollWidth: { configurable: true, value: scrollWidth },
    scrollLeft: { configurable: true, value: scrollLeft },
  });
  act(() => void fireEvent.scroll(row));
}

describe("ScrollArrows", () => {
  it("shows an arrow only where there is more, and scrolls most of a screen that way", () => {
    render(<Row />);
    const row = screen.getByTestId("row");
    const scrollBy = vi.fn();

    row.scrollBy = scrollBy as never;
    layOut(row, 0);
    expect(screen.queryByTitle(sv.scrollBack)).toBeNull();
    fireEvent.click(screen.getByTitle(sv.scrollOn));
    expect(scrollBy).toHaveBeenLastCalledWith({ left: 75, behavior: "smooth" });

    layOut(row, 200);
    expect(screen.queryByTitle(sv.scrollOn)).toBeNull();
    fireEvent.click(screen.getByTitle(sv.scrollBack));
    expect(scrollBy).toHaveBeenLastCalledWith({ left: -75, behavior: "smooth" });

    layOut(row, 0, 100);
    expect(screen.queryByTitle(sv.scrollBack)).toBeNull();
    expect(screen.queryByTitle(sv.scrollOn)).toBeNull();
  });
});
