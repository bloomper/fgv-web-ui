"use client";

import * as React from "react";
import {Languages, Moon, Sun} from "lucide-react";
import {useTheme} from "next-themes";
import {useLocale, useTranslations} from "next-intl";
import {Button} from "../ui/button.js";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "../ui/dropdown-menu.js";
import {SE, US} from "./flags.js";
import {useFgvShell} from "./shell-provider.js";

type Theme = "light" | "dark" | "system";

/**
 * The theme menu in the header. The choice is also kept in the `theme` cookie, so the server can render the right
 * theme on the next visit.
 */
export function ModeToggle() {
    const {setTheme} = useTheme();
    const {track} = useFgvShell();
    const t = useTranslations("FgvUi");

    if (!setTheme) {
        return null;
    }

    const choose = (value: Theme) => {
        setTheme(value);
        document.cookie = `theme=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax`;
        track?.("theme-change", {theme: value});
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="icon" className="h-8 w-8"/>}>
                <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"/>
                <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"/>
                <span className="sr-only">{t("toggleTheme")}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => choose("light")}>{t("themeLight")}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => choose("dark")}>{t("themeDark")}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => choose("system")}>{t("themeSystem")}</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

type FlagIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const LANGUAGES: ReadonlyArray<{ code: string; label: string; icon: FlagIcon }> = [
    {code: "sv", label: "Svenska", icon: SE},
    {code: "en", label: "English", icon: US},
];

/** The language menu in the header. It switches through the application's `changeLocale` (FgvShellProvider). */
export function LanguageToggle() {
    const currentLocale = useLocale();
    const t = useTranslations("FgvUi");
    const {changeLocale, track} = useFgvShell();
    const CurrentFlag = LANGUAGES.find(language => language.code === currentLocale)?.icon;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" size="icon" className="h-8 w-8"/>}>
                {CurrentFlag
                    ? <CurrentFlag className="h-[1.2rem] w-[1.2rem] rounded-[2px]" aria-hidden="true" focusable="false"/>
                    : <Languages className="h-[1.2rem] w-[1.2rem]"/>}
                <span className="sr-only">{t("toggleLanguage")}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {LANGUAGES.map(({code, label, icon: Icon}) => (
                    <DropdownMenuItem
                        key={code}
                        onClick={() => {
                            track?.("language-change", {locale: code});
                            void changeLocale?.(code);
                        }}
                        className={currentLocale === code ? "bg-accent" : ""}
                    >
                        <Icon className="mr-2 h-4 w-4 rounded-[2px]" aria-hidden="true"/>
                        <span>{label}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
