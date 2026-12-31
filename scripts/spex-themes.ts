#!/usr/bin/env node
/**
 * The spex themes (spex/catalogue.ts):
 *
 *     npm run spex:build               # writes the generated CSS and lists from the catalogue
 *     npm run spex:status -- <url>     # compares the catalogue with Spexipedia, by its public GraphQL API
 *     npm run spex:gallery             # writes .gallery/index.html, every theme and drawing on one page
 *
 * The address can also be given as SPEXIPEDIA_GRAPHQL_URL, e.g. https://<Spexipedia's API_HOST>/api/graphql. A file with
 * the API's answer does as well, where the API is not reachable from here (see the README).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CATALOGUE } from "../spex/catalogue.ts";
import { build } from "../spex/build.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [command, argument] = process.argv.slice(2);

type Spex = {
  slug: string;
  year: string;
  title: string;
  retired: boolean;
  category: { name: string } | null;
  poster: { pageUrl: string } | null;
  parent: { slug: string } | null;
  page: { shortDescription: string | null } | null;
};

const QUERY =
  "{ spexAll { slug year title retired category { name } poster { pageUrl } parent { slug } page { shortDescription } } }";

async function spexipedia(source: string): Promise<Spex[]> {
  const answer = existsSync(source)
    ? JSON.parse(readFileSync(source, "utf8"))
    : await fetch(source, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: QUERY }),
      }).then((response) => {
        if (!response.ok) {
          throw new Error(`${source} answered ${response.status}`);
        }
        return response.json();
      });

  if (!answer.data?.spexAll) {
    throw new Error(`No spex in the answer: ${JSON.stringify(answer.errors ?? answer).slice(0, 500)}`);
  }
  return answer.data.spexAll;
}

async function status(source: string | undefined) {
  if (!source) {
    console.error(`Give the address of Spexipedia's GraphQL API, or a file with its answer to:\n\n  ${QUERY}`);
    process.exit(2);
  }

  const all = (await spexipedia(source)).filter((spex) => !spex.retired);
  const originals = all.filter((spex) => !spex.parent);
  const themed = new Set(CATALOGUE.map((theme) => theme.id));
  const missing = originals.filter((spex) => spex.poster && !themed.has(spex.slug));
  const waiting = originals.filter((spex) => !spex.poster && !themed.has(spex.slug));
  const slugs = new Set(originals.map((spex) => spex.slug));
  const unknown = CATALOGUE.filter((theme) => !slugs.has(theme.id));

  console.log(`${originals.length} spex in Spexipedia, ${CATALOGUE.length} with a theme.`);
  if (missing.length) {
    console.log(`\nTo do, they have a poster but no theme (${missing.length}):`);
    for (const spex of missing) {
      console.log(
        `  ${spex.slug}  "${spex.title}", ${spex.category?.name ?? "no category"}\n    ${spex.poster!.pageUrl}`
      );
      if (spex.page?.shortDescription) {
        console.log(`    ${spex.page.shortDescription}`);
      }
    }
  }
  if (waiting.length) {
    console.log(`\nWaiting for a poster (${waiting.length}): ${waiting.map((spex) => spex.slug).join(", ")}`);
  }
  if (unknown.length) {
    console.log(
      `\nThemes of spex that Spexipedia does not have under that slug (${unknown.length}): ${unknown.map((theme) => theme.id).join(", ")}`
    );
  }
  if (!missing.length && !unknown.length) {
    console.log("\nEvery spex with a poster has a theme.");
  }
  process.exitCode = missing.length || unknown.length ? 1 : 0;
}

switch (command) {
  case "build":
    for (const [file, content] of Object.entries(build())) {
      writeFileSync(join(root, file), content);
      console.log(`${file} (${Math.round(content.length / 1024)} kB)`);
    }
    break;
  case "status":
    await status(argument ?? process.env.SPEXIPEDIA_GRAPHQL_URL);
    break;
  case "gallery": {
    // Needs the built package
    const { gallery } = await import("../spex/gallery.ts");

    mkdirSync(join(root, ".gallery"), { recursive: true });
    for (const [file, content] of Object.entries(gallery())) {
      writeFileSync(join(root, ".gallery", file), content);
    }
    console.log(`Open ${join(root, ".gallery", "index.html")}`);
    break;
  }
  default:
    console.error("build, status or gallery");
    process.exitCode = 2;
}
