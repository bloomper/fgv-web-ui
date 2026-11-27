"use client";

import * as React from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {PanelLeftCloseIcon, PanelLeftOpenIcon, XIcon, type LucideIcon} from "lucide-react";
import {useTranslations} from "next-intl";
import {Button} from "../ui/button.js";
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "../ui/sidebar.js";
import {Tooltip, TooltipContent, TooltipTrigger} from "../ui/tooltip.js";
import {useIsClient} from "../hooks/use-is-client.js";
import {Logo} from "./logo.js";
import {LogoText} from "./logo-text.js";

/**
 * The top of every FGV sidebar: the FGV crest and the "Föreningen Gamla Västar" wordmark, linking to fgv.nu, and the
 * button that collapses the sidebar.
 */
export function SidebarBrand({href = "https://www.fgv.nu"}: { href?: string }) {
    return (
        <SidebarHeader className="flex-row items-center group-data-[collapsible=icon]:flex-col">
            <SidebarMenu className="min-w-0 flex-1">
                <SidebarMenuItem>
                    <SidebarMenuButton
                        size="lg"
                        render={
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-nowrap items-center gap-3 bg-transparent! hover:bg-transparent! focus:bg-transparent! active:bg-transparent!"
                            />
                        }
                    >
                        <div className="flex aspect-square size-10 shrink-0 items-center justify-center rounded-lg group-data-[collapsible=icon]:size-8">
                            <Logo/>
                        </div>
                        <div className="min-w-0 flex-1 overflow-hidden pl-1">
                            <LogoText className="h-10 w-auto text-foreground"/>
                        </div>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarToggle/>
        </SidebarHeader>
    );
}

/**
 * Icon button in the sidebar header that collapses or expands the sidebar, or closes it when it opens as a sheet on
 * mobile. On desktop the tooltip names the action and its keyboard shortcut.
 */
export function SidebarToggle() {
    const {toggleSidebar, state, isMobile, setOpenMobile} = useSidebar();
    const isClient = useIsClient();
    const t = useTranslations("FgvUi");

    if (isMobile) {
        return (
            <Button className="h-8 w-8 shrink-0" variant="ghost" size="icon" aria-label={t("hideMenu")}
                    onClick={() => setOpenMobile(false)}>
                <XIcon/>
            </Button>
        );
    }

    const expanded = state === "expanded";
    const label = expanded ? t("hideMenu") : t("showMenu");
    const Icon = expanded ? PanelLeftCloseIcon : PanelLeftOpenIcon;
    const shortcut = isClient && /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘B" : "Ctrl+B";

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button className="h-8 w-8 shrink-0" variant="ghost" size="icon" aria-label={label}
                            aria-expanded={expanded} onClick={toggleSidebar}>
                        <Icon/>
                    </Button>
                }
            />
            <TooltipContent side={expanded ? "bottom" : "right"} className="flex items-center gap-2">
                {label}
                <kbd className="rounded border border-background/30 px-1 font-sans text-[10px]">{shortcut}</kbd>
            </TooltipContent>
        </Tooltip>
    );
}

/** Support, About and the like at the bottom of the sidebar. */
export function NavSecondary({
    items,
    ...props
}: {
    items: { title: string; url: string; icon: LucideIcon }[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
    const pathname = usePathname();

    return (
        <SidebarGroup {...props}>
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map(item => {
                        const LinkComponent = item.url.startsWith("/") ? Link : "a";

                        return (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton size="sm" isActive={pathname === item.url}
                                                   render={<LinkComponent href={item.url}/>}>
                                    <item.icon/>
                                    <span>{item.title}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}
