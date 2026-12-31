"use client";

import * as React from "react";
import { BookOpenText } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button, buttonVariants } from "../ui/button.js";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog.js";
import { Input } from "../ui/input.js";
import { NativeSelect, NativeSelectOption } from "../ui/native-select.js";
import { SPEX_DETAILS } from "./spex-details.generated.js";
import { SpexMark } from "./spex-stage.js";
import { THEMED_SPEX, type ThemedSpex } from "./themes.js";

const titleOf = (id: string) => SPEX_DETAILS[id]?.[0] ?? id;
const categoryOf = (id: string) => SPEX_DETAILS[id]?.[3];

/** The spex categories, in the order they had their first spex. They are names, so not translated. */
const CATEGORIES = [...new Set(THEMED_SPEX.map((spex) => categoryOf(spex.id)))];

/** As typed on any keyboard: "skoldkonung" finds Sköldkonung, "caesarion" Cæsarion. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replaceAll("æ", "ae")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** The spex that match every word, by title, year or setting, and are of the category, if one is given. */
export function findSpex(query: string, category: string, worldName: (world: string) => string): ThemedSpex[] {
  const words = plain(query).split(/\s+/).filter(Boolean);

  return THEMED_SPEX.filter((spex) => {
    const text = plain(`${titleOf(spex.id)} ${spex.year} ${worldName(spex.world)}`);

    return (!category || categoryOf(spex.id) === category) && words.every((word) => text.includes(word));
  });
}

/** The spex' poster, from Spexipedia as it is there now, when its tile comes into view; else the spex' own mark. */
function Poster({ id, spexipediaUrl }: { id: string; spexipediaUrl?: string }) {
  const [failed, setFailed] = React.useState(false);

  return spexipediaUrl === undefined || failed ? (
    <SpexMark
      id={id}
      strokeWidth={3}
      className="size-16"
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- Spexipedia makes the thumbnail
    <img
      src={`${spexipediaUrl}/api/posters/${id}`}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

/** As the dialog opens, the chosen one is in view. */
function showChosen(list: HTMLDivElement | null) {
  const tile = list?.querySelector("input:checked")?.closest("label");

  if (list && tile) {
    // Not by their rectangles, which the dialog's opening animation scales
    list.scrollTop = tile.offsetTop - list.offsetTop - (list.clientHeight - tile.offsetHeight) / 2;
  }
}

/**
 * Chooses a spex to theme the applications after, among close to a hundred: a search, a spex category, and tiles by decade with
 * the spex' posters. The choice is put on at once, and the dialog stays open so that more can be tried on. The
 * tiles are one group of radio buttons: one stop for the tab key, and the arrow keys try on the next.
 */
export function SpexPicker({
  open,
  onOpenChange,
  chosen,
  choose,
  spexipediaUrl,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The id of the spex the user has chosen; none when it is the day's or another theme. */
  chosen?: string;
  choose: (id: string) => void;
  /** Spexipedia's address, for the posters and to read about the spex; without it the tiles have the spex' own marks. */
  spexipediaUrl?: string;
}) {
  const t = useTranslations("FgvUi.spexPicker");
  const worldName = useTranslations("FgvUi.spexWorlds") as (world: string) => string;
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("");

  const found = findSpex(query, category, worldName);
  const decades = Map.groupBy(found, (spex) => `${spex.year.slice(0, 3)}0`);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="flex h-[min(46rem,calc(100dvh-2rem))] flex-col overflow-hidden sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            type="search"
            aria-label={t("search")}
            placeholder={t("search")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <NativeSelect
            aria-label={t("category")}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <NativeSelectOption value="">{t("allCategories")}</NativeSelectOption>
            {CATEGORIES.map((name) => (
              <NativeSelectOption
                key={name}
                value={name}
              >
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <p
          role="status"
          className="text-muted-foreground text-sm"
        >
          {found.length ? t("count", { count: found.length }) : t("none")}
        </p>
        <div
          ref={showChosen}
          role="radiogroup"
          aria-label={t("title")}
          className="-mx-2 min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-2 pb-2"
        >
          {[...decades].map(([decade, spex]) => (
            <section
              key={decade}
              aria-label={t("decade", { decade })}
            >
              <h3 className="mb-2 text-sm font-medium">{t("decade", { decade })}</h3>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3">
                {/* A tile is `relative` to hold its hidden radio button: else the browser scrolls the dialog to it */}
                {spex.map(({ id, year }) => (
                  <label
                    key={id}
                    data-spex={id}
                    data-spex-tile
                    className="has-checked:outline-ring has-focus-visible:outline-ring relative flex cursor-pointer flex-col overflow-hidden rounded-md outline-offset-2 has-checked:outline-3 has-focus-visible:outline-3"
                  >
                    <span>
                      <Poster
                        id={id}
                        spexipediaUrl={spexipediaUrl}
                      />
                    </span>
                    <span className="flex flex-1 flex-col px-2.5 py-1.5 text-sm leading-snug">
                      <span className="font-medium">{titleOf(id)}</span>
                      <small className="text-xs">{year}</small>
                    </span>
                    <input
                      type="radio"
                      name="spex-theme"
                      className="sr-only"
                      value={id}
                      checked={id === chosen}
                      onChange={() => choose(id)}
                    />
                  </label>
                ))}
              </div>
            </section>
          ))}
        </div>
        <DialogFooter>
          {chosen && spexipediaUrl !== undefined && (
            <a
              href={`${spexipediaUrl}/spex/${chosen}`}
              className={buttonVariants({ variant: "outline" })}
            >
              <BookOpenText aria-hidden="true" />
              {t("read", { title: titleOf(chosen) })}
            </a>
          )}
          <Button onClick={() => onOpenChange(false)}>{t("done")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
