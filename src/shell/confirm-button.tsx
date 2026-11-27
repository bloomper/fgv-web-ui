"use client";

import {useState, useTransition} from "react";
import {useTranslations} from "next-intl";
import {Button} from "../ui/button.js";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "../ui/alert-dialog.js";

/**
 * A button that asks before it does something that is hard to take back. `onConfirm` runs once the user has
 * confirmed, and the dialog closes when it is done. The question looks like `useDialogs().confirm`'s.
 */
export function ConfirmButton({
    label,
    title,
    description,
    confirmLabel,
    variant = "outline",
    size = "default",
    disabled = false,
    onConfirm,
}: {
    label: React.ReactNode;
    title: string;
    description?: string;
    confirmLabel?: string;
    variant?: "default" | "outline" | "destructive" | "ghost" | "secondary";
    size?: "default" | "sm" | "icon" | "icon-sm";
    disabled?: boolean;
    onConfirm: () => Promise<void> | void;
}) {
    const t = useTranslations("FgvUi");
    const [open, setOpen] = useState(false);
    const [pending, startTransition] = useTransition();

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger render={<Button variant={variant} size={size} disabled={disabled || pending}/>}>
                {label}
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
                    <AlertDialogAction
                        variant={variant === "destructive" ? "destructive" : "default"}
                        disabled={pending}
                        onClick={() => startTransition(async () => {
                            await onConfirm();
                            setOpen(false);
                        })}
                    >
                        {confirmLabel ?? t("confirm")}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
