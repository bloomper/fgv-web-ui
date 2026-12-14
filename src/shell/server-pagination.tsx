"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button.js";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select.js";
import { PAGE_SIZES } from "./pagination.js";

/**
 * The footer of a table or list that the server pages, looking like the applications' `DataTable`: rows per page, the
 * page, and the buttons. The page and the size live in the address (`page`, `size`, read with `pageOf` and `pageSizeOf`
 * from `shell/pagination`), so the server reads them. Without `pages` (the server does
 * not say how many there are) the last-page button is left out and `hasNext` decides whether there is a next page.
 */
export function ServerPagination({
  page,
  pageSize,
  pages,
  hasNext,
}: {
  page: number;
  pageSize: number;
  pages?: number;
  hasNext?: boolean;
}) {
  const t = useTranslations("FgvUi");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const canNext = pages !== undefined ? page < pages : !!hasNext;
  const go = (changes: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(changes).forEach(([key, value]) => params.set(key, value));
    router.push(`${pathname}?${params}`);
  };

  return (
    <div className="flex flex-col items-end gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center space-x-2">
        <p className="text-sm font-medium">{t("rowsPerPage")}</p>
        <Select
          value={`${pageSize}`}
          onValueChange={(value) => value !== null && go({ size: value, page: "1" })}
        >
          <SelectTrigger
            className="h-8 w-17.5"
            aria-label={t("rowsPerPage")}
          >
            <SelectValue placeholder={pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {PAGE_SIZES.map((size) => (
              <SelectItem
                key={size}
                value={`${size}`}
              >
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex w-full items-center justify-end space-x-2 sm:w-auto">
        <p className="text-sm font-medium whitespace-nowrap">
          {pages !== undefined ? t("pageOf", { page: Math.min(page, pages), pages }) : t("page", { page })}
        </p>
        <Button
          variant="outline"
          className="hidden h-8 w-8 p-0 lg:flex"
          aria-label={t("firstPage")}
          onClick={() => go({ page: "1" })}
          disabled={page <= 1}
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          aria-label={t("previousPage")}
          onClick={() => go({ page: String(page - 1) })}
          disabled={page <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          aria-label={t("nextPage")}
          onClick={() => go({ page: String(page + 1) })}
          disabled={!canNext}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        {pages !== undefined && (
          <Button
            variant="outline"
            className="hidden h-8 w-8 p-0 lg:flex"
            aria-label={t("lastPage")}
            onClick={() => go({ page: String(pages) })}
            disabled={!canNext}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
