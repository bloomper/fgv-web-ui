# Changelog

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
