"use client";

import { type RefObject, useEffect, useState } from "react";

/** Positions are fractional when the page is zoomed, so the last pixel may never be reached. */
const SLACK = 2;

/**
 * Whether a row that scrolls sideways can go further back or on, for its arrows: an arrow that leads nowhere is greyed
 * out. Follows scrolling, the row's size and its items. Mark the arrows with `aria-disabled` instead of `disabled`, so
 * that keyboard users keep their place when they reach an end. Until the row is measured it is at its start.
 */
export function useScrollEnds(ref: RefObject<HTMLElement | null>) {
  const [ends, setEnds] = useState({ canBack: false, canForward: true });

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const measure = () => {
      const canBack = element.scrollLeft > SLACK;
      const canForward = element.scrollLeft + element.clientWidth < element.scrollWidth - SLACK;

      setEnds((now) => (now.canBack === canBack && now.canForward === canForward ? now : { canBack, canForward }));
    };
    const resized = new ResizeObserver(measure);
    const changed = new MutationObserver(measure);

    measure();
    element.addEventListener("scroll", measure, { passive: true });
    resized.observe(element);
    if (element.firstElementChild) {
      // A row whose items are in a list of its own grows without the row itself changing
      resized.observe(element.firstElementChild);
    }
    changed.observe(element, { childList: true });
    return () => {
      element.removeEventListener("scroll", measure);
      resized.disconnect();
      changed.disconnect();
    };
  }, [ref]);

  return ends;
}
