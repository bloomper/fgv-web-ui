"use client";

import * as React from "react";
import {
  Check,
  Crown,
  Dices,
  Drama,
  Film,
  Languages,
  type LucideIcon,
  Megaphone,
  Monitor,
  Moon,
  MoonStar,
  PencilLine,
  Sun,
  Theater,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "../ui/button.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu.js";
import { useIsClient } from "../hooks/use-is-client.js";
import { GB, SE } from "./flags.js";
import { Revolver } from "./revolver.js";
import { useFgvShell } from "./shell-provider.js";
import { useWornSpex } from "./spex-decor.js";
import { spexipediaUrl } from "./spexipedia.js";
import {
  isSpexTheme,
  rememberTheme,
  resolveTheme,
  SPEX_THEMES,
  type SpexThemeName,
  spexOf,
  type ThemeChoice,
  themeFromCookies,
  wearSpex,
} from "./themes.js";

// The spex' titles and drawings are fetched when they are to be shown, not with every page
const SpexPicker = React.lazy(() => import("./spex-picker.js").then((picker) => ({ default: picker.SpexPicker })));
const SpexMark = React.lazy(() => import("./spex-stage.js").then((stage) => ({ default: stage.SpexMark })));
const SpexTitle = React.lazy(() => import("./spex-stage.js").then((stage) => ({ default: stage.SpexTitle })));

type PlainChoice = "light" | "dark" | "system" | SpexThemeName;

const THEME_ICONS: Record<PlainChoice, LucideIcon> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
  "theme-curtain": Theater,
  "theme-poster": Megaphone,
  "theme-silent": Film,
  "theme-nights": MoonStar,
  "theme-royal": Crown,
  "theme-western": Revolver,
  "theme-script": PencilLine,
};
const PLAIN: ReadonlyArray<PlainChoice> = ["light", "dark", "system"];

/** Rendered when the menu opens, so it reads the choice as it is then. */
function ThemeItems({
  choices,
  choose,
}: {
  choices: ReadonlyArray<PlainChoice>;
  choose: (value: ThemeChoice) => void;
}) {
  const t = useTranslations("FgvUi");
  const { theme } = useTheme();
  const current = themeFromCookies(document.cookie) ?? theme;

  return choices.map((value) => {
    const Icon = THEME_ICONS[value];

    return (
      <DropdownMenuItem
        key={value}
        aria-current={value === current ? "true" : undefined}
        onClick={() => choose(value)}
      >
        <Icon aria-hidden="true" />
        <span className="flex-1">{t(`themes.${value}`)}</span>
        {value === current && <Check aria-hidden="true" />}
      </DropdownMenuItem>
    );
  });
}

/** The spex of the day, by name, and the way to all the others. Rendered when the menu opens, like `ThemeItems`. */
function SpexItems({ choose, pick }: { choose: (value: ThemeChoice) => void; pick: () => void }) {
  const t = useTranslations("FgvUi");
  const current = themeFromCookies(document.cookie);
  const chosen = current === "surprise" ? undefined : spexOf(current);
  const today = spexOf("surprise")!;
  const name = ({ id, year }: { id: string; year: string }) => (
    <React.Suspense fallback={year}>
      <span className="text-muted-foreground block text-xs">
        <SpexTitle id={id} /> ({year})
      </span>
    </React.Suspense>
  );

  return (
    <>
      <DropdownMenuItem
        aria-current={current === "surprise" ? "true" : undefined}
        onClick={() => choose("surprise")}
      >
        <Dices aria-hidden="true" />
        <span className="flex-1">
          {t("themes.surprise")}
          {name(today)}
        </span>
        {current === "surprise" && <Check aria-hidden="true" />}
      </DropdownMenuItem>
      <DropdownMenuItem
        aria-current={chosen ? "true" : undefined}
        onClick={pick}
      >
        <Drama aria-hidden="true" />
        <span className="flex-1">
          {t("spexPicker.choose")}
          {chosen && name(chosen)}
        </span>
        {chosen && <Check aria-hidden="true" />}
      </DropdownMenuItem>
    </>
  );
}

/**
 * The theme menu in the header. The choice is also kept in the `theme` cookie, which the FGV applications share, so
 * it follows the user between them and to the login page.
 */
export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  // The server does not know the theme
  const isClient = useIsClient();
  // The spex whose theme it is, chosen or the day's: the button shows its own mark
  const worn = useWornSpex();
  const [picking, setPicking] = React.useState(false);
  const SpexIcon = isClient && isSpexTheme(theme) ? THEME_ICONS[theme] : null;
  const { track } = useFgvShell();
  const t = useTranslations("FgvUi");

  if (!setTheme) {
    return null;
  }

  const choose = (value: ThemeChoice) => {
    wearSpex(value);
    setTheme(resolveTheme(value));
    rememberTheme(value);
    track?.("theme-change", { theme: value });
  };

  const choice = isClient ? themeFromCookies(document.cookie) : undefined;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
            />
          }
        >
          {worn ? (
            <React.Suspense fallback={null}>
              <SpexMark
                id={worn}
                strokeWidth={7}
                className="h-[1.2rem] w-[1.2rem]"
              />
            </React.Suspense>
          ) : SpexIcon ? (
            <SpexIcon className="h-[1.2rem] w-[1.2rem]" />
          ) : (
            <>
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            </>
          )}
          <span className="sr-only">{t("toggleTheme")}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <ThemeItems
            choices={PLAIN}
            choose={choose}
          />
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("spexThemes")}</DropdownMenuLabel>
            <ThemeItems
              choices={SPEX_THEMES}
              choose={choose}
            />
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("spexPicker.group")}</DropdownMenuLabel>
            <SpexItems
              choose={choose}
              pick={() => setPicking(true)}
            />
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {picking && (
        <React.Suspense fallback={null}>
          <SpexPicker
            open
            onOpenChange={setPicking}
            chosen={choice === "surprise" ? undefined : spexOf(choice)?.id}
            choose={(id) => choose(`spex-${id}`)}
            spexipediaUrl={spexipediaUrl()}
          />
        </React.Suspense>
      )}
    </>
  );
}

type FlagIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const LANGUAGES: ReadonlyArray<{ code: string; label: string; icon: FlagIcon }> = [
  { code: "sv", label: "Svenska", icon: SE },
  { code: "en", label: "English", icon: GB },
];

/** The language menu in the header. It switches through the application's `changeLocale` (FgvShellProvider). */
export function LanguageToggle() {
  const currentLocale = useLocale();
  const t = useTranslations("FgvUi");
  const { changeLocale, track } = useFgvShell();
  const CurrentFlag = LANGUAGES.find((language) => language.code === currentLocale)?.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
          />
        }
      >
        {CurrentFlag ? (
          <CurrentFlag
            className="h-[1.2rem] w-[1.2rem] rounded-[2px]"
            aria-hidden="true"
            focusable="false"
          />
        ) : (
          <Languages className="h-[1.2rem] w-[1.2rem]" />
        )}
        <span className="sr-only">{t("toggleLanguage")}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LANGUAGES.map(({ code, label, icon: Icon }) => (
          <DropdownMenuItem
            key={code}
            onClick={() => {
              track?.("language-change", { locale: code });
              void changeLocale?.(code);
            }}
            className={currentLocale === code ? "bg-accent" : ""}
          >
            <Icon
              className="mr-2 h-4 w-4 rounded-[2px]"
              aria-hidden="true"
            />
            <span>{label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
