import type { ReactNode } from "react";
import { cn } from "../lib/utils.js";

/**
 * The frame of every page in the FGV applications: the padding from the edges (`p-4`, `md:p-8`) and the space between
 * the sections. Data pages (lists, tables, forms) keep them close (`gap-4`); content pages (articles, a spex, a
 * profile) give them room (`gap-6`). Put the `PageHeader` first. A page's `loading.tsx` uses the same frame, so the
 * skeleton sits where the page will.
 *
 * Every page uses the whole width beside the sidebar, on a desktop too: give the frame no `max-w-*`. What reads badly
 * that wide holds itself in (a form `max-w-2xl`, running text `max-w-prose`), so the title, actions, filters, lists and
 * an empty list's `DataEmpty` keep to the same edges on every page and in every application.
 */
export function Page({
  variant = "data",
  className,
  children,
}: {
  variant?: "data" | "content";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-page={variant}
      className={cn("flex flex-1 flex-col p-4 md:p-8", variant === "content" ? "gap-6" : "gap-4", className)}
    >
      {children}
    </div>
  );
}

/**
 * A page's title, as in all FGV applications: the heading with its actions beside it, and an optional description
 * below. It goes first in a `Page`.
 *
 * - `eyebrow`: a short line above the title, such as a link back to the list the page belongs to.
 * - `badges`: status beside the title (public, draft, archived), kept out of the heading itself.
 * - `description`: running text across the page's width, like the page's other paragraphs; line breaks in it are kept.
 */
export function PageHeader({
  title,
  eyebrow,
  badges,
  description,
  actions,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  badges?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="space-y-1">
      {eyebrow && <div className="text-muted-foreground text-sm">{eyebrow}</div>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {badges}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {description && <p className="text-muted-foreground text-sm text-pretty whitespace-pre-line">{description}</p>}
    </div>
  );
}
