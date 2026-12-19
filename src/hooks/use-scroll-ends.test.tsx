import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { useScrollEnds } from "./use-scroll-ends.js";

function Row() {
  const ref = useRef<HTMLUListElement>(null);
  const { canBack, canForward } = useScrollEnds(ref);

  return (
    <>
      <ul ref={ref} />
      <output>{`${canBack} ${canForward}`}</output>
    </>
  );
}

const widths = (scrollWidth: number) => {
  vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(100);
  vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(scrollWidth);
};

describe("the ends of a row that scrolls sideways", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      }
    );
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("follow scrolling", () => {
    widths(300);
    render(<Row />);

    const list = screen.getByRole("list");
    const scrollTo = (left: number) => {
      list.scrollLeft = left;
      fireEvent.scroll(list);
    };

    expect(screen.getByRole("status").textContent).toBe("false true");
    scrollTo(80);
    expect(screen.getByRole("status").textContent).toBe("true true");
    scrollTo(199);
    expect(screen.getByRole("status").textContent).toBe("true false");
  });

  it("lead nowhere when everything fits", () => {
    widths(100);
    render(<Row />);
    expect(screen.getByRole("status").textContent).toBe("false false");
  });
});
