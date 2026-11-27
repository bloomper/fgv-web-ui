"use client";

import * as React from "react";
import {MenuIcon} from "lucide-react";
import {useTranslations} from "next-intl";
import {Button} from "../ui/button.js";
import {useSidebar} from "../ui/sidebar.js";
import {cn} from "../lib/utils.js";
import {useIsClient} from "../hooks/use-is-client.js";
import {AppSwitcher} from "./app-switcher.js";
import type {Application} from "./applications.js";

/**
 * The sticky header of every FGV application: the menu button (phones), the application switcher, and the
 * application's own controls on the right, in the order search, command palette, LanguageToggle, ModeToggle, login.
 *
 * `translucent` is for media applications (Spexflix): the header lets the page show through at the top and turns
 * opaque once the page scrolls.
 */
export function SiteHeader({
    applications,
    title,
    actions,
    translucent = false,
}: {
    applications: Application[];
    title?: string;
    actions?: React.ReactNode;
    translucent?: boolean;
}) {
    const isClient = useIsClient();
    const scrolled = useScrolled(translucent);
    const clear = translucent && !scrolled;

    return (
        <header
            data-site-header
            data-scrolled={translucent && scrolled ? true : undefined}
            className={cn(
                "sticky top-0 z-50 flex w-full items-center border-b print:hidden",
                translucent && "transition-colors duration-300",
                clear ? "border-transparent bg-background/40 backdrop-blur-sm" : "bg-background",
                translucent && scrolled && "border-border shadow-sm",
            )}>
            <div className="flex min-h-(--header-height) w-full items-center gap-2 px-4 max-[359px]:gap-1 max-[359px]:px-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                    <MenuToggle/>
                    <AppSwitcher title={title} applications={applications}/>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    {isClient ? actions : <div className="h-8 w-8 animate-pulse rounded bg-muted"/>}
                </div>
            </div>
        </header>
    );
}

function useScrolled(enabled: boolean) {
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        if (!enabled) {
            return;
        }

        const onScroll = () => setScrolled(window.scrollY > 8);

        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, [enabled]);

    return scrolled;
}

function MenuToggle() {
    const {toggleSidebar, openMobile} = useSidebar();
    const t = useTranslations("FgvUi");

    return (
        <Button
            className="h-8 w-8 md:hidden"
            variant="ghost"
            size="icon"
            aria-label={t("showMenu")}
            aria-expanded={openMobile}
            onClick={toggleSidebar}
        >
            <MenuIcon/>
        </Button>
    );
}
