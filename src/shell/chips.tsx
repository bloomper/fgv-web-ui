import type { ReactNode } from "react";
import Link from "next/link";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils.js";

/**
 * The look of a filter chip, the same in every application: a rounded, bordered link or button in `text-sm`, filled
 * with the primary colour while it is chosen. Chips narrow a list (a category, a kind, a decade); tabs (`LinkTabs`)
 * change what the list is. For an element of one's own, e.g. a `<button>` that toggles a filter in the browser.
 */
export const chipVariants = cva(
  "focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        false: "hover:bg-accent hover:text-accent-foreground",
      },
    },
    defaultVariants: { active: false },
  }
);

type Chip = { href: string; label: ReactNode; active?: boolean; title?: string };

/** A filter chip that is a link; `aria-current` marks the chosen one. */
export function LinkChip({ href, label, active = false, title, className }: Chip & { className?: string }) {
  return (
    <Link
      href={href}
      title={title}
      aria-current={active ? "page" : undefined}
      className={cn(chipVariants({ active }), className)}
    >
      {label}
    </Link>
  );
}

/** A row of filter chips that are links, wrapping onto more lines when they do not fit. */
export function LinkChips({ items, label, className }: { items: Chip[]; label: string; className?: string }) {
  return (
    <nav
      aria-label={label}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {items.map((item) => (
        <LinkChip
          key={item.href}
          {...item}
        />
      ))}
    </nav>
  );
}
