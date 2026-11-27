#!/usr/bin/env node
/**
 * Generates each FGV application's favicons from the icon the application switcher shows for it (APPLICATION_ICONS in
 * src/shell/app-switcher.tsx): the lucide glyph in white on a tile in the brand blue, like the tile in the header.
 *
 *     node scripts/app-icons.mjs            # writes icons/<application>/{icon.svg,favicon.ico,apple-icon.png}
 *
 * Copy an application's three files to its src/app/. Needs rsvg-convert and ImageMagick (brew install librsvg
 * imagemagick).
 */
import {execFileSync} from "node:child_process";
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Keep in step with APPLICATION_ICONS. */
const APPLICATIONS = {
    membership: "id-card",
    spexipedia: "book-open-text",
    spexregister: "book-user",
    revival: "drama",
    spexflix: "clapperboard",
    spexify: "music",
    spexgram: "images",
    archive: "library",
};

/** --primary in light mode, oklch(0.488 0.243 264.376). */
const BRAND = "#1447e6";

async function glyph(name) {
    const file = join(root, "node_modules/lucide-react/dist/esm/icons", `${name}.mjs`);
    // A renamed icon is only a re-export of its new name (music → eighth-notes)
    const alias = readFileSync(file, "utf8").match(/export \{ default } from '\.\/([\w-]+)\.mjs'/);

    if (alias) {
        return glyph(alias[1]);
    }

    const {__iconData} = await import(file);

    return __iconData.node
        .map(([tag, attributes]) => {
            const rest = Object.entries(attributes).filter(([key]) => key !== "key");

            return `<${tag} ${rest.map(([key, value]) => `${key}="${value}"`).join(" ")}/>`;
        })
        .join("");
}

/**
 * The tile on a 24-unit grid, the glyph at two thirds of it. Strokes are a little heavier than lucide's 2, so the
 * glyph still reads at 16 pixels. `rounded` is false for the Apple touch icon, which iOS rounds itself.
 */
function tile(body, rounded) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
<rect width="24" height="24" rx="${rounded ? 5.5 : 0}" fill="${BRAND}"/>
<g transform="translate(4 4) scale(0.6667)" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</g>
</svg>
`;
}

const work = mkdtempSync(join(tmpdir(), "fgv-icons-"));

try {
    for (const [application, name] of Object.entries(APPLICATIONS)) {
        const out = join(root, "icons", application);
        const body = await glyph(name);
        const icon = tile(body, true);
        const square = join(work, `${application}-square.svg`);

        mkdirSync(out, {recursive: true});
        writeFileSync(join(out, "icon.svg"), icon);
        writeFileSync(square, tile(body, false));

        const sizes = [16, 32, 48].map(size => {
            const png = join(work, `${application}-${size}.png`);

            execFileSync("rsvg-convert", ["-w", String(size), "-h", String(size), "-o", png, join(out, "icon.svg")]);
            return png;
        });

        execFileSync("magick", [...sizes, join(out, "favicon.ico")]);
        execFileSync("rsvg-convert", ["-w", "180", "-h", "180", "-o", join(out, "apple-icon.png"), square]);
        console.log(`icons/${application}`);
    }
} finally {
    rmSync(work, {recursive: true, force: true});
}
