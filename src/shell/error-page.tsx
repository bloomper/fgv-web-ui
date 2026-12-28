"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button.js";

/** For `app/(app)/error.tsx`: a page failed; try again, or log in. */
export function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("FgvUi");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold tracking-tight">{t("errorTitle")}</h1>
        <p className="text-muted-foreground text-sm">{t("errorText")}</p>
        <div className="flex justify-center gap-2 pt-2">
          <Button onClick={() => retry()}>{t("retry")}</Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<a href="/api/auth/login" />}
          >
            {t("login")}
          </Button>
        </div>
      </div>
    </div>
  );
}
