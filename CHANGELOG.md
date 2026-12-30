# Changelog

## 0.9.0

- **A theme for every spex** with a poster, 97 of them, after its poster and its story: colours, lettering, the header's
  edge, a pattern, what stands at the foot of the page, and drawings (a camel for Ali Baba, a medal with a dynamite cigar
  for Nobel). They are set in 19 worlds, from antiquity to the stars.
- **Dagens spex** takes the place of Överraska mig: another spex every day, the same one in every application. The menu
  says which. Who had chosen Överraska mig gets it without doing anything.
- **Välj spex…** opens a picker with the spex' posters by decade, a search and a filter by spex category. A choice shows
  at once, and links to the spex' page in Spexipedia.
- The themes are made in `spex/catalogue.ts`, one entry each. `npm run spex:status` tells which spex in Spexipedia have a
  poster but no theme, `spex:build` generates the CSS and lists, and `spex:gallery` shows them all. See the README.
- The posters come from Spexipedia (`/api/posters/<slug>`, from its next version). An application says where that is with
  `<SpexipediaAddress />` (`server/spexipedia-address`) in its root layout, beside `<Umami />`. Without it, or without an
  answer, the picker shows the spex' own drawings instead.
- What the spex themes draw is loaded when one is on, not with every page.
- `ThemeChoice` can be `spex-<slug>`; `spexOf(choice)` gives its spex. `resolveTheme` and `themeBase` know them.

## 0.8.0

- Medlemskap keeps its name in English too, in the application switcher, as the other applications do.

## 0.7.0

What the applications had copies of:

- `AppProvider` (`shell/app-provider`): texts and switching language, theme, cookie notice, toasts, form messages and
  signing out, for each application's `provider.client.tsx`. `FgvShellProvider` takes `signOut`.
- `NavUser`, `LogoutButton` and `useLogout`, `AboutPage`, `SupportPage`, `ErrorPage`, `GlobalErrorPage`,
  `ConsentManager`, `FormValidation`, `DatePicker` and `PartialDatePicker`, `FileInput`, `SubmitButton`,
  `RunJobButton`, `SpexipediaSyncStatus`.
- The change log of Spexarkiv, Spexflix, Spexgram, Spexify and Spexipedia: `ChangeLog` and `RecordHistory`
  (`shell/change-log`), `PeriodFilter`, and their helpers in `shell/audit`.
- `ScrollArrows` (`shell/scroll-arrows`), from Nyuppsättning's tabs: arrows at the ends of a row that scrolls sideways.
- English is the British flag in the language menu.
- Helpers: `shell/auth` (login and logout addresses), `shell/format` (`formatInstant`), `shell/track`.
- `server/`: `umami` (the script and its two routes), `gravatar`, and the `login-error` route.
- Their texts are under `FgvUi`. New peer dependencies: `c15t`, `@c15t/translations`, `date-fns`, `use-intl`.

Themes:


- Seven **spex themes**, in a group of their own in the theme menu: Ridå (a stage with a curtain), Affisch (a letterpress
  poster), Stumfilm, Tusen och en natt, Kunglig, Vilda västern and Överstruket (the script during rehearsals). Each has its
  colours, display font, header edge and doodles (`styles/spex/`, `shell/spex-doodles`). `ThemeProvider` and `SiteHeader`
  bring them; an application only has to install the version.
- **Överraska mig**: a new spex theme every day, the same one in every application.
- Themes are a list (`shell/themes`: `THEMES`). `themeBase(theme)` gives the light or dark one a theme is based on, for
  what knows only those: applications use it for the theme they send to Keycloak when logging in and out.
- The theme follows the user between the applications: its cookie is set on the domain above the application's own
  (`fgv.nu`), read before the first paint and when the user comes back to a tab.
- The theme menu shows an icon for each theme and marks the one chosen. Its texts moved to `FgvUi.themes` (were `themeLight`, `themeDark` and
  `themeSystem`).
- Tailwind variant `spex:`, for all of them. `dark:` applies in the dark ones, in Ridå except on its paper.

## 0.6.0

- `useScrollEnds` (`hooks/use-scroll-ends`): whether a row that scrolls sideways can go further back or on, so its
  arrows can be greyed out at the ends. For the album shelves of Spexify and the video rows of Spexflix.

## 0.5.0

The filters, tabs and chips every application had a copy of, so they look the same everywhere (`h-8` controls and
`text-sm` labels):

- `DataFilter` (`shell/data-filter`): the multi-select filter in a popover. Its texts are now under `FgvUi`
  (`selected`, `search`, `resetFilters`) instead of the application's `Common`.
- `FilterBar`, `FilterSearch`, `FilterSelect`, `FilterToggle`, `FilterChoice` and `FilterReset` (`shell/url-filters`),
  from Spexarkiv: filters that travel in the address, for lists the server filters and pages.
- `LinkTabs` and `LinkSegments` (`shell/link-tabs`): underlined tabs and a two- or three-way switch, as links.
- `chipVariants`, `LinkChip` and `LinkChips` (`shell/chips`): filter chips, `text-sm`, filled while chosen.
- `useServerState` (`hooks/use-server-state`), which `FilterSearch` uses.
- `Page` and `DataEmpty` say how they are used: a page takes the whole width (no `max-w-*` on the frame), and an empty
  list's `DataEmpty` goes straight in the page, so it sits in the middle of it.

## 0.4.0

- `ServerPagination` (`shell/server-pagination`), from Medlemskap: the footer of a table or list the server pages, with
  rows per page, the page and the first/previous/next/last buttons; the page and size travel in the address.
- `pageOf`, `pageSizeOf` and `PAGE_SIZES` (`shell/pagination`) read them there, on the server too.
- Its texts under `FgvUi`: `rowsPerPage`, `pageOf`, `page`, `firstPage`, `previousPage`, `nextPage`, `lastPage`.

## 0.3.4

- The app switcher opens Medlemskap through a silent login, like Spexipedia and Spexgram: it shows visitors a page
  of its own, so a user logged in to another FGV application could land there instead of being let in.

## 0.3.3

- `PageHeader`'s description uses the page's width, like the page's other paragraphs, instead of being held to
  `max-w-prose`; the short instructions it holds read better on one or two lines.

## 0.3.2

- Prettier, with the same `.prettierrc` as the applications (2-space indentation, `printWidth` 120), and
  `npm run format` / `npm run format:check`. The whole repository is formatted with it; no behaviour changes, but
  Tailwind class names in the compiled components are now in Prettier's sorted order.

## 0.3.1

- Light `--muted-foreground` darkened from `oklch(0.553 …)` to `oklch(0.545 …)`: 4.6:1 on `--muted` (was 4.4:1, under 4.5:1),
  e.g. avatar initials and grey text on muted areas; 5.0:1 on the background.
- Dark `--sidebar-primary` from lightness 0.623 to 0.546, the light value: its foreground on it is 4.7:1 (was 3.5:1).

## 0.3.0

- `Page` (`shell/page-header`): the frame of every page, `variant="data"` (`gap-4`) or `"content"` (`gap-6`), with
  `p-4 md:p-8`.
- `DialogsProvider` / `useDialogs` (`shell/dialogs`): `confirm`, `prompt` and `choose`, from Spexipedia, Spexify,
  Spexflix, Spexgram and Spexarkiv. A confirmation is now an alert dialog.
- `ConfirmButton` (`shell/confirm-button`), from Medlemskap, asking in the same alert dialog.
- The dialogs' texts under `FgvUi`: `cancel`, `confirm`, `search`, `noMatches`.
- `PageHeader` takes `eyebrow` (a line above the title, such as a link back up) and `badges` (status beside the title,
  outside the heading), and holds its description to a readable measure, keeping line breaks.
- `DropdownMenuContent` takes `container`, for a menu inside an element in full screen (Spexflix's player).
- README: the brand colour on the page background is `text-link` for anything, not only links.
- Favicons for every application in `icons/`, generated by `scripts/app-icons.mjs` from the switcher icons.

## 0.2.0

- `ui/tabs` is now the upstream shadcn `base-vega` component (the one Spexregister uses), with `variant="default"`
  and `variant="line"`. 0.1.0 shipped Spexipedia's underlined tabs, which had no variants: in Spexipedia, use
  `<TabsList variant="line">` for the same look.
- Fix: the compiled files import each other with `.js` extensions, and the messages with `with {type: "json"}`, so
  they also load in plain Node (Vitest, which runs `node_modules` outside the bundler). 0.1.0 only worked through a
  bundler.
- Interaction tests for `ModeToggle`, `LanguageToggle`, `AppSwitcher` and `NavMain`, moved here from Spexregister.

## 0.1.0

First version, lifted from the eight FGV web applications.

- `styles.css`: the FGV theme (colour, radius and chart tokens for light and dark), base layer, `link-row` / `row-link`,
  touch targets in the header, print rules.
  - New `--link` token (`text-link`): the brand blue in light mode, a lighter blue in dark mode, where `primary` is
    only 2.2:1 as text.
  - `--ring` and `--sidebar-ring` in light mode darkened to `oklch(0.553 0.013 58.071)`, so the focus border meets 3:1.
  - The duplicate chart colours in `@layer base`, which never applied, are gone.
- `ui/*`: the shadcn `base-vega` components every application had a copy of, plus `tabs`. `Button` and `Badge`
  `link` variants, and links in `Empty` and `Field` descriptions, use `text-link` instead of underlines.
- `shell/*`: `SiteHeader` (with `translucent` for Spexflix), `AppSwitcher` with one order of applications for all,
  `resolveApplications`, `SidebarBrand`, `SidebarToggle`, `NavMain` (entries stay highlighted on the pages beneath
  them), `NavSecondary`, `ModeToggle`, `LanguageToggle`, `PageHeader`, `DataEmpty`, `NotFoundPage`, `ForbiddenPage`,
  `NoAccessPage`, `StatusPage`, `Logo`, `LogoText`, `LogoHome`, `ThemeProvider`, `FgvShellProvider`.
- `messages`: the shell's Swedish and English texts, merged into an application's messages with `withFgvMessages`.
