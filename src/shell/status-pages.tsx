import type { ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button.js";
import type { ApplicationId } from "./applications.js";

/**
 * A whole-screen message: not found, forbidden, no access, a failed login. The heading is set like every page title.
 */
export function StatusPage({ title, text, actions }: { title: ReactNode; text: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-1 items-center justify-center p-6">
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground text-sm">{text}</p>
        {actions && <div className="flex justify-center gap-2 pt-2">{actions}</div>}
      </div>
    </div>
  );
}

function HomeButton() {
  const t = useTranslations("FgvUi");

  return (
    <Button
      nativeButton={false}
      render={<Link href="/" />}
    >
      {t("home")}
    </Button>
  );
}

/** For `app/not-found.tsx`. */
export function NotFoundPage() {
  const t = useTranslations("FgvUi");

  return (
    <StatusPage
      title={t("notFoundTitle")}
      text={t("notFoundText")}
      actions={<HomeButton />}
    />
  );
}

/** For `app/forbidden.tsx`. */
export function ForbiddenPage() {
  const t = useTranslations("FgvUi");

  return (
    <StatusPage
      title={t("forbiddenTitle")}
      text={t("forbiddenText")}
      actions={<HomeButton />}
    />
  );
}

/** For `app/no-access/page.tsx`: someone logged in without the application's `USER` role. Pass the logout button. */
export function NoAccessPage({
  email,
  application,
  actions,
}: {
  email: string;
  application: ApplicationId;
  actions?: ReactNode;
}) {
  const t = useTranslations("FgvUi");

  return (
    <StatusPage
      title={t("noAccessTitle")}
      text={t("noAccessText", { email, application: t(`applications.${application}`) })}
      actions={actions}
    />
  );
}
