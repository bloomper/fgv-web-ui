"use client";

import Link from "next/link";
import {
    BookOpenText,
    BookUser,
    Check,
    ChevronsUpDown,
    Clapperboard,
    Drama,
    IdCard,
    Images,
    Library,
    type LucideIcon,
    Music,
} from "lucide-react";
import {useTranslations} from "next-intl";
import {Button} from "../ui/button.js";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu.js";
import type {Application, ApplicationId} from "./applications.js";
import {useFgvShell} from "./shell-provider.js";

/** The icon that stands for each application, here and anywhere else an application is shown. */
export const APPLICATION_ICONS: Record<ApplicationId, LucideIcon> = {
    spexregister: BookUser,
    revival: Drama,
    spexflix: Clapperboard,
    spexify: Music,
    spexgram: Images,
    archive: Library,
    spexipedia: BookOpenText,
    membership: IdCard,
};

const titleClassName = "truncate text-base font-bold tracking-tight whitespace-nowrap sm:text-lg";

/**
 * The current application's icon on a tile in the brand colour. It is shown only from the width where the sidebar stays
 * open beside the page and the menu button makes way for it.
 */
function AppIcon({applications}: { applications: Application[] }) {
    const current = applications.find(application => application.current);

    if (!current) {
        return null;
    }

    const Icon = APPLICATION_ICONS[current.id];

    return (
        <span
            className="hidden size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground md:flex"
            aria-hidden="true">
            <Icon className="size-4"/>
        </span>
    );
}

/**
 * The application's name in the header. It opens a menu of the FGV applications the user can switch to, and is just
 * the name when there is no other application to offer. `title` defaults to the current application's name.
 */
export function AppSwitcher({title, applications}: { title?: string; applications: Application[] }) {
    const t = useTranslations("FgvUi");
    const {track} = useFgvShell();
    const current = applications.find(application => application.current);
    const name = title ?? (current ? t(`applications.${current.id}`) : "");

    if (applications.length < 2) {
        return (
            <p className="flex min-w-0 items-center gap-2">
                <AppIcon applications={applications}/>
                <span className={titleClassName}>{name}</span>
            </p>
        );
    }

    return (
        <p className="-ml-2 flex min-w-0">
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={<Button variant="ghost" className="h-9 max-w-full min-w-0 gap-2 px-2"/>}>
                    <AppIcon applications={applications}/>
                    <span className={titleClassName}>{name}</span>
                    <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true"/>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-72">
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>{t("switchApplication")}</DropdownMenuLabel>
                        {applications.map(application => {
                            const Icon = APPLICATION_ICONS[application.id];

                            return (
                                <DropdownMenuItem
                                    key={application.id}
                                    className="gap-3"
                                    render={application.current
                                        ? <Link href="/" aria-current="true"/>
                                        : <a href={application.url}/>}
                                    onClick={application.current
                                        ? undefined
                                        : () => track?.("app-switch", {to: application.id})}
                                >
                                    <Icon className="size-4 shrink-0" aria-hidden="true"/>
                                    <span className="min-w-0 flex-1 truncate">{t(`applications.${application.id}`)}</span>
                                    {application.current && <Check className="size-4 shrink-0" aria-hidden="true"/>}
                                </DropdownMenuItem>
                            );
                        })}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </p>
    );
}
