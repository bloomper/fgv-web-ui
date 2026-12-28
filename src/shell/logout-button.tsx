"use client";

import * as React from "react";
import { LogOut } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { Button } from "../ui/button.js";
import { appendLogoutParams, normalizeTheme } from "./auth.js";
import { useFgvShell } from "./shell-provider.js";

/**
 * Logs out here and in Keycloak, whose page then comes in the user's language and theme. Uses the application's
 * `signOut` (AppProvider).
 */
export function useLogout() {
  const { signOut } = useFgvShell();
  const t = useTranslations("FgvUi");
  const locale = useLocale();
  const { theme } = useTheme();

  return async () => {
    if (!signOut) {
      return;
    }

    const { data } = await signOut({ disableRedirect: true });

    toast.message(t("loggedOut"));
    window.location.assign(data?.url ? appendLogoutParams(data.url, locale, normalizeTheme(theme)) : "/");
  };
}

export function LogoutButton({ variant = "ghost" }: { variant?: "ghost" | "outline" | "default" }) {
  const t = useTranslations("FgvUi");
  const logout = useLogout();

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={logout}
    >
      <LogOut className="h-4 w-4" />
      {t("logout")}
    </Button>
  );
}
