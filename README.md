# fgv-web-ui

The shared base of the FGV web applications (Spexregister, Spexipedia, Spexify, Spexflix, Spexgram, Spexarkiv,
Medlemskap and Nyuppsättning): the theme, the shadcn components and the application shell. Published as
`@bloomper/fgv-web-ui` to GitHub Packages.

The design rules behind it are in the FGV design system. What every application must keep and where each may deviate
is in its "Per-app latitude" section. Things that are the same in every application belong here; things that come
from one application's content stay in that application.

## What is in it

| Import                               | What                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@bloomper/fgv-web-ui/styles.css`    | Theme tokens (light, dark and the spex themes), base layer, `link-row` / `row-link`, header touch targets, print rules                                                                                                                                                                                                                                        |
| `@bloomper/fgv-web-ui/ui/<name>`     | The shadcn `base-vega` components: `button`, `dialog`, `sidebar`, `dropdown-menu`, …                                                                                                                                                                                                                                                                          |
| `@bloomper/fgv-web-ui/shell/<name>`  | The application shell: `site-header`, `app-switcher`, `applications`, `sidebar-parts`, `nav-main`, `toggles`, `page-header`, `dialogs`, `confirm-button`, `data-empty`, `server-pagination`, `pagination`, `data-filter`, `url-filters`, `link-tabs`, `chips`, `status-pages`, `logo`, `logo-text`, `logo-home`, `theme-provider`, `themes`, `shell-provider` |
| `@bloomper/fgv-web-ui/server/<name>` | For the server only: `umami`, `gravatar`, `login-error`, `spexipedia-address`                                                                                                                                                                                                                                                                                 |
| `@bloomper/fgv-web-ui/messages`      | `withFgvMessages(locale, messages)`, which adds the shell's texts under `FgvUi`                                                                                                                                                                                                                                                                               |
| `@bloomper/fgv-web-ui/utils`         | `cn`                                                                                                                                                                                                                                                                                                                                                          |
| `@bloomper/fgv-web-ui/hooks/<name>`  | `use-is-client`, `use-mobile`, `use-scroll-ends`, `use-server-state`                                                                                                                                                                                                                                                                                          |

## Using it in an application

### 1. Install from GitHub Packages

GitHub Packages needs a token even to install. Add `.npmrc` at the application's root:

```
@bloomper:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Locally, export `NODE_AUTH_TOKEN` as a classic personal access token with `read:packages`, then:

```
npm install @bloomper/fgv-web-ui
```

**GitHub Actions:** give the job `permissions: packages: read`, and in the repository's package settings
(Package settings → Manage Actions access) give the application's repository read access to this package. Then:

```yaml
- uses: actions/setup-node@v7
  with:
    node-version-file: '.nvmrc'
    cache: 'npm'
    registry-url: 'https://npm.pkg.github.com'
    scope: '@bloomper'
- run: npm ci
  env:
    NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

**Docker:** pass the token as a build secret, never as a build argument (arguments end up in the image history):

```dockerfile
COPY package.json package-lock.json .npmrc ./
RUN --mount=type=secret,id=npm_token,env=NODE_AUTH_TOKEN npm ci
```

```yaml
- uses: docker/build-push-action@v7
  with:
    secrets: |
      npm_token=${{ secrets.GITHUB_TOKEN }}
```

### 2. Styles

`src/app/globals.css` keeps only what is the application's own:

```css
@import "tailwindcss";
@import "@bloomper/fgv-web-ui/styles.css";

/* The application's own additions, e.g. Spexipedia's prose-wiki */
```

`styles.css` points Tailwind at the package's compiled components itself (`@source`), so their classes are generated.
Keep loading Geist and Geist Mono with `next/font/google` as `--font-geist-sans` and `--font-geist-mono`.

### 3. Messages

In `src/i18n/request.ts`:

```ts
import {withFgvMessages} from "@bloomper/fgv-web-ui/messages";

export default getRequestConfig(async () => {
    const locale = …;
    return {locale, messages: withFgvMessages(locale, (await import(`../../messages/${locale}.json`)).default)};
});
```

### 4. Shell

`src/app/provider.client.tsx` wraps the application in `AppProvider`: its texts and switching language, the theme, the
cookie notice, the toasts, the form messages, tracking and signing out. It passes only what is the application's own:

```tsx
<AppProvider locale={locale} messages={messages} loadMessages={loadMessages} signOut={signOut} defaultTheme="dark">
    {children}
</AppProvider>
```

`loadMessages` imports the application's messages in another language, and `signOut` is Better Auth's.

The header and sidebar:

```tsx
<SiteHeader applications={applications} actions={<>
    <HeaderSearch/>
    <LanguageToggle/>
    <ModeToggle/>
</>}/>

<Sidebar collapsible="icon" className="top-(--header-height) h-[calc(100svh-var(--header-height))]!">
    <SidebarBrand/>
    <SidebarContent>
        <NavMain items={main}/>
        <NavSecondary items={secondary} className="mt-auto"/>
    </SidebarContent>
    <SidebarFooter><NavUser …/></SidebarFooter>
</Sidebar>
```

`applications` comes from `resolveApplications("spexify", claims, process.env)` on the server. The error pages are one
line each: `export default NotFoundPage;` in `app/not-found.tsx`, and the same for `forbidden.tsx`.

Use the package's `ui/sidebar` (and the other components) rather than a local copy: the shell components and the
application must share one `SidebarProvider`.

### 5. Pages

Every page is a `Page` with a `PageHeader` first:

```tsx
<Page>                                  {/* data pages: lists, tables, forms (gap-4) */}
    <PageHeader title={t("title")} description={…} actions={<Button>…</Button>}/>
    {/* eyebrow: a line above the title (a link back up); badges: status beside it */}
    …
</Page>

<Page variant="content">                {/* content pages: an article, a spex, a profile (gap-6) */}
```

The page's `loading.tsx` uses the same `Page`, so its skeleton sits where the page will.

### 6. Confirmations

Ask before anything hard to take back, always with an alert dialog:

- `<ConfirmButton label title description? variant onConfirm/>` for a button that asks first.
- `useDialogs().confirm({title, description?, destructive?})` inside a handler, with `prompt` and `choose` for a
  text or a choice. Put `DialogsProvider` inside the next-intl provider.

A dialog with content of its own (a form, a list of what will change) uses `ui/alert-dialog` directly.

### 7. Lists the server pages

A table or list whose pages the server fetches ends with `<ServerPagination page pageSize pages? hasNext?/>`
(`shell/server-pagination`): rows per page, "Sida 2 av 4" and the first, previous, next and last buttons, looking like
the applications' `DataTable`. The page and the size travel in the address (`?page=2&size=25`); the page reads them
with `pageOf(page)` and `pageSizeOf(size, fallback)` from `shell/pagination`. Without `pages` (the server does not say
how many there are) give `hasNext`, and the last-page button is left out.

### 8. Favicons

`icons/<application>/` in this repository holds each application's `icon.svg`, `favicon.ico` and `apple-icon.png`:
the application's switcher icon in white on the brand blue. Copy them to the application's `src/app/`. They are
generated by `node scripts/app-icons.mjs`; change `APPLICATION_ICONS` and the script together.

### 9. The brand colour on the page

Anything drawn in the brand colour on the page background (links, labels, an active icon) is `text-link`, never
`text-primary`: `primary` is a fill colour (buttons, the app tile, badges), and in dark mode it is too dark to read on
the background (2.2:1). `text-link` is the same blue in light mode and a lighter one in dark mode (5.3:1). Links are told
by their colour, not underlined. In an application's own CSS, use `var(--link)`.

An application's own CSS uses the theme's variables, which ESLint's CSS rules cannot see in the imported package:
give `css/no-invalid-properties` the option `{ allowUnknownVariables: true }`.

### 10. Themes

Light, dark and system; a group of playful ones, the spex themes (`theme-curtain`, `theme-poster`, …); and a theme for
each spex, chosen by name (`spex-1997-ali-baba`) or as the spex of the day (`surprise`), a new one every day.
`shell/themes` lists them; `ThemeProvider` hands them to next-themes and shares the choice between the
applications through the `theme` cookie. To work in all of them:

- Use the tokens (`bg-card`, `text-link`, `border-border`), not fixed colours. A surface can be light in a dark theme: in
  Ridå, cards, tables, dialogs and menus are paper on a dark stage, with their own values of the tokens.
- Send Keycloak `themeBase(theme)`, never the theme itself: its pages are only light or dark.
- The page has a backdrop, so `bg-background` on it shows as a patch. Mark a bar that sticks to the page `fgv-page-bar`,
  a fade at the end of a scrolling row `fgv-page-fade-left` or `-right` as well, and a picture behind the top of a page
  `fgv-page-hero`. They do nothing in light and dark. A panel with a frame of its own needs none of them.
- For something of an application's own in the spex themes, use the `spex:` variant.

A new spex theme is:

1. an entry in `THEMES`, called `theme-<name>`, with its light or dark `base` (a dark one also in the `dark` variant in
   `fgv.css`)
2. `styles/spex/<name>.css`, imported by `fgv.css`: the tokens and the `--spex-*` values that `styles/spex/base.css` lists
   at its top
3. its doodles in `shell/spex-doodles.tsx`, its icon in `shell/toggles.tsx`, and its name under `themes` in `src/messages/`

The display fonts are in `styles/fonts/` with their licences (SIL Open Font License; Special Elite is Apache 2.0). A font
is downloaded only when its theme is on.

#### A theme for a new spex

Every spex with a poster has a theme of its own, made in one place: its entry in `spex/catalogue.ts`. A revival has none of
its own. The poster itself is not kept here: the picker shows it from Spexipedia (`/api/posters/<slug>`), as it is there now,
or the spex' own mark where it cannot. For that, and for the links to the spex' pages, the application's root layout says
where Spexipedia is, beside `<Umami />`:

```tsx
<Suspense>
  <SpexipediaAddress />
</Suspense>
```

It comes from `@bloomper/fgv-web-ui/server/spexipedia-address` and reads `SPEXIPEDIA_WEB_URL`.

1. See what is missing. It lists the spex that have a poster in Spexipedia but no theme, with their category, the address of
   the poster and the short description, and ends with an error while something is missing:

   ```bash
   npm run spex:status -- https://<Spexipedia's API_HOST>/api/graphql
   ```

   `SPEXIPEDIA_GRAPHQL_URL` does as well as the argument. Where the API is not reachable, give a file with its answer to the
   query that the command prints when it is run without an address.

2. Add the entry, in the order of the slugs: the slug and title from Spexipedia, the spex category, a world
   (`spex/worlds.ts`), five colours from the poster (page, header, sidebar, trim, buttons) and four drawings, the first being
   the spex' own mark. Look at the poster and read the story: what people remember makes the theme, not the colours alone.
3. If a drawing is missing, add it to `src/shell/spex-props.ts`: one path of lines on a field of 100 by 100.
4. `npm run spex:build` writes the generated files (`*.generated.*`), which are committed. It also adjusts the colours that
   would be hard to read.
5. `npm run spex:gallery`, and look at `.gallery/index.html`. `npm test` checks the contrast, the drawings, and
   that the generated files are up to date.
6. Release a new version and update the applications. Until all have it, the spex of the day can differ between them.

A new world is an entry in `spex/worlds.ts`, with its name under `spexWorlds` in `src/messages/`. What stands at the foot of
the page is in `src/shell/spex-scenes.ts`.

### 11. What else is shared

| Import                                                         | For                                                                                                                                                  |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shell/nav-user`, `shell/logout-button`                        | The user menu in the sidebar (`children` for the application's own entries) and logging out                                                          |
| `shell/about-page`, `shell/support-page`                       | The pages, with the application's `About.heading`, `About.description` and `Support.description`                                                     |
| `shell/error-page`, `shell/global-error-page`                  | `app/(app)/error.tsx` and `app/global-error.tsx`, one line each: `export { ErrorPage as default } from …`                                            |
| `shell/date-picker`, `shell/file-input`, `shell/submit-button` | Form fields in the application's language, not the browser's                                                                                         |
| `shell/scroll-arrows`                                          | `ScrollArrows`: arrows and fades at the ends of a row that scrolls sideways                                                                          |
| `shell/change-log`, `shell/audit`, `shell/period-filter`       | The change log; the application gives `getLog`, `getActors`, its events, record types and links, and its texts under `Audit.action` and `Audit.type` |
| `shell/run-job-button`, `shell/spexipedia-sync-status`         | The maintenance page                                                                                                                                 |
| `shell/auth`, `shell/format`, `shell/track`                    | Login and logout addresses, instants in Swedish time, counting events in Umami                                                                       |
| `server/umami`, `server/gravatar`, `server/login-error`        | Route handlers and helpers for the server only                                                                                                       |

What stays in each application: roles, sessions and tokens, the GraphQL client, the sidebar's entries and the start page.

### 12. Tests

Vitest loads packages in `node_modules` without its mocks. If the application mocks `next-intl` (or anything else the
shell uses) in its setup file, inline the package so the mock reaches it:

```ts
test: {server: {deps: {inline: ["@bloomper/fgv-web-ui"]}}}
```

## Developing

```
npm install
npm run typecheck
npm test
npm run build
```

To try a change in an application before releasing it: `npm run build && npm pack`, then
`npm install ../fgv-web-ui/bloomper-fgv-web-ui-<version>.tgz` in the application.

## Releasing

1. Bump `version` in `package.json` (semver: a change an application must adapt to is a major version) and add the
   changes to `CHANGELOG.md`.
2. Commit, then tag with the same version and push the tag: `git tag v0.2.0 && git push origin v0.2.0`.
3. The CI workflow typechecks, tests, builds and publishes it to GitHub Packages. It refuses a tag that does not match
   `package.json`.
