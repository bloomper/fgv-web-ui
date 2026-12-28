"use client";

import * as React from "react";
import {
  Check,
  Crown,
  Dices,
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
import { isSpexTheme, rememberTheme, resolveTheme, SPEX_THEMES, type ThemeChoice, themeFromCookies } from "./themes.js";

const THEME_ICONS: Record<ThemeChoice, LucideIcon> = {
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
  surprise: Dices,
};
const PLAIN: ReadonlyArray<ThemeChoice> = ["light", "dark", "system"];
const PLAYFUL: ReadonlyArray<ThemeChoice> = [...SPEX_THEMES, "surprise"];

/** Rendered when the menu opens, so it reads the choice as it is then. */
function ThemeItems({
  choices,
  choose,
}: {
  choices: ReadonlyArray<ThemeChoice>;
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

/**
 * The theme menu in the header. The choice is also kept in the `theme` cookie, which the FGV applications share, so
 * it follows the user between them and to the login page.
 */
export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  // The server does not know the theme. With "surprise" it is the icon of the day's theme
  const isClient = useIsClient();
  const SpexIcon = isClient && isSpexTheme(theme) ? THEME_ICONS[theme] : null;
  const { track } = useFgvShell();
  const t = useTranslations("FgvUi");

  if (!setTheme) {
    return null;
  }

  const choose = (value: ThemeChoice) => {
    setTheme(resolveTheme(value));
    rememberTheme(value);
    track?.("theme-change", { theme: value });
  };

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
        {SpexIcon ? (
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
            choices={PLAYFUL}
            choose={choose}
          />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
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
