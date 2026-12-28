"use client";

import type { RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useScrollEnds } from "../hooks/use-scroll-ends.js";
import { cn } from "../lib/utils.js";

/**
 * Arrows over the ends of a row that scrolls sideways (tabs, a bar of links), each shown while there is more that way,
 * on a fade that hints at it. Put them beside the row, in a `relative` parent. They are for the pointer only: keyboard
 * users reach every link by Tab, which scrolls it into view.
 */
export function ScrollArrows({ row }: { row: RefObject<HTMLElement | null> }) {
  const { canBack, canForward } = useScrollEnds(row);

  const scroll = (direction: 1 | -1) =>
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <>
      {canBack && (
        <Arrow
          side="start"
          onClick={() => scroll(-1)}
        />
      )}
      {canForward && (
        <Arrow
          side="end"
          onClick={() => scroll(1)}
        />
      )}
    </>
  );
}

function Arrow({ side, onClick }: { side: "start" | "end"; onClick: () => void }) {
  const t = useTranslations("FgvUi");
  const Icon = side === "start" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden
      title={side === "start" ? t("scrollBack") : t("scrollOn")}
      onClick={onClick}
      className={cn(
        "fgv-page-bar text-muted-foreground hover:text-foreground absolute inset-y-0 z-10 flex w-12 items-center px-1 [&_svg]:size-5",
        side === "start"
          ? "fgv-page-fade-left from-background left-0 justify-start bg-linear-to-r from-50% to-transparent"
          : "fgv-page-fade-right from-background right-0 justify-end bg-linear-to-l from-50% to-transparent"
      )}
    >
      <Icon />
    </button>
  );
}
