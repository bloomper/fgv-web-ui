import type {ReactNode} from "react";
import {type LucideIcon, Search} from "lucide-react";
import {useTranslations} from "next-intl";
import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "../ui/empty.js";

/**
 * Shown when a list has nothing to show. Say why it is empty and, in `children`, offer what to do about it.
 */
export function DataEmpty({
    title,
    description,
    icon: Icon = Search,
    children,
}: {
    title?: string;
    /** null leaves the description out. */
    description?: string | null;
    icon?: LucideIcon;
    children?: ReactNode;
}) {
    const t = useTranslations("FgvUi");

    return (
        <Empty className="col-span-full">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Icon/>
                </EmptyMedia>
                <EmptyTitle>{title ?? t("noDataHeading")}</EmptyTitle>
                {description !== null && <EmptyDescription>{description ?? t("noDataDescription")}</EmptyDescription>}
            </EmptyHeader>
            {children && <EmptyContent>{children}</EmptyContent>}
        </Empty>
    );
}
