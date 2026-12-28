"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Loader2, Play } from "lucide-react";
import { Button } from "../ui/button.js";

/**
 * Starts a maintenance job now, and refreshes the page to show it running.
 */
export function RunJobButton<Job extends string>({
  job,
  title,
  running,
  run: start,
}: {
  job: Job;
  /** The job's name, for the messages. */
  title: string;
  running: boolean;
  /** The server action that starts it; `data` says whether it did, or was running already. */
  run: (job: Job) => Promise<{ ok: true; data: boolean } | { ok: false; message: string }>;
}) {
  const t = useTranslations("FgvUi.jobs");
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const run = () =>
    startTransition(async () => {
      const result = await start(job);

      if (!result.ok) {
        toast.error(result.message);
      } else if (result.data) {
        toast.success(t("started", { job: title }));
        router.refresh();
      } else {
        toast.info(t("alreadyRunning", { job: title }));
      }
    });

  return (
    <Button
      size="sm"
      variant="outline"
      disabled={pending || running}
      onClick={run}
    >
      {pending || running ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
      {t("runNow")}
    </Button>
  );
}
