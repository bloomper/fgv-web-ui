/** The page sizes offered under a paged list, as in the applications' `DataTable`. */
export const PAGE_SIZES = [10, 15, 20, 25, 30, 40, 50];

/** The page size in the address, or the default when it is missing or not one of the sizes offered. */
export function pageSizeOf(value: string | string[] | undefined, fallback: number): number {
  const size = Number(Array.isArray(value) ? value[0] : value);

  return PAGE_SIZES.includes(size) ? size : fallback;
}

/** The page in the address, counted from 1; the first page when it is missing or not a page number. */
export function pageOf(value: string | string[] | undefined): number {
  const page = Number(Array.isArray(value) ? value[0] : value);

  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}
