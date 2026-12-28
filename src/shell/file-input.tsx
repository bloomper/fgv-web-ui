"use client";

import type * as React from "react";
import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FileUp } from "lucide-react";
import { Button } from "../ui/button.js";
import { cn } from "../lib/utils.js";

/**
 * A file field in the application's language. The browser's own control says "Choose file" / "No file chosen" in the
 * browser's language, whatever the locale cookie says, so the native input is hidden and a translated button opens it.
 * The input keeps the `id`, so a `Label` with `htmlFor` still names it. `current` shows a file already there, until
 * another is chosen.
 *
 * With `name`, the surrounding form's `FormData` carries the file. Without it, the file only goes to `onChange`, and the
 * input is emptied after each choice, so choosing the same file again is reported again.
 */
export function FileInput({
  id,
  name: field,
  accept,
  required,
  disabled,
  className,
  current,
  chooseLabel,
  onChange,
}: {
  id: string;
  name?: string;
  accept?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  current?: React.ReactNode;
  chooseLabel?: string;
  onChange?: (file: File | null) => void;
}) {
  const t = useTranslations("FgvUi");
  const input = useRef<HTMLInputElement>(null);
  const nameId = useId();
  const [name, setName] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "border-input dark:bg-input/30 relative flex h-9 w-full min-w-0 items-center gap-3 rounded-md border bg-transparent pr-3 pl-1 shadow-xs md:text-sm",
        disabled && "opacity-50",
        className
      )}
    >
      <input
        ref={input}
        id={id}
        name={field}
        type="file"
        accept={accept}
        required={required}
        disabled={disabled}
        tabIndex={-1}
        className="sr-only"
        onChange={(event) => {
          const chosen = event.target.files?.[0] ?? null;

          if (!field) {
            event.target.value = "";
          }
          setName(chosen?.name ?? null);
          onChange?.(chosen);
        }}
      />
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="h-7"
        disabled={disabled}
        aria-describedby={nameId}
        onClick={() => input.current?.click()}
      >
        <FileUp aria-hidden /> {chooseLabel ?? t("chooseFile")}
      </Button>
      <span
        id={nameId}
        className={cn("truncate", !name && !current && "text-muted-foreground")}
      >
        {name ?? current ?? t("noFileChosen")}
      </span>
    </div>
  );
}
