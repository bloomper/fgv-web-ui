/** A page of every spex theme and drawing, to look them over. It draws with the built package (`npm run build`). */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CATALOGUE } from "./catalogue.ts";
import { isDark } from "./colours.ts";

const { SpexDecorOf, SpexMark } = await import("../dist/shell/spex-stage.js" as string);
const { Drawing } = await import("../dist/shell/spex-drawings.js" as string);
const { PROPS } = await import("../dist/shell/spex-props.js" as string);

const STYLES = ["base", "poster", "nights", "royal", "silent", "western", "script", "curtain", "spex.generated", "spex"]
  .map((name) => `<link rel="stylesheet" href="../styles/spex/${name}.css">`)
  .join("");

const LAYOUT = `
*{box-sizing:border-box} body{margin:0;min-height:100vh;background:var(--background);color:var(--foreground);font:14px/1.5 system-ui,sans-serif}
header{position:sticky;top:0;z-index:5;height:54px;display:flex;align-items:center;gap:12px;padding:0 16px} header p{margin:0 auto 0 0;font-size:22px}
header svg{width:22px;stroke-width:7} main{display:flex;min-height:calc(100vh - 54px)}
aside{width:150px;padding:calc(var(--spex-edge) + 10px) 8px;background:var(--sidebar);color:var(--sidebar-foreground)} aside a{display:block;padding:6px 10px;color:inherit}
section{flex:1;padding:calc(var(--spex-edge) + 14px) 20px} h1{font-size:34px;line-height:1.15;margin:0 0 6px} h2{font-size:20px;margin:0 0 4px} a{color:var(--link);text-decoration:none} p{margin:0 0 10px}
.row{display:flex;gap:10px;align-items:center;margin:12px 0} button{height:32px;padding:0 14px;border:0;font:600 13px system-ui;background:var(--primary);color:var(--primary-foreground)}
input{width:110px;height:32px;border:1px solid var(--input);border-radius:var(--radius);background:var(--card);color:inherit;padding:0 8px}
[data-slot=card]{border:1px solid var(--border);border-radius:var(--radius);padding:14px;margin-bottom:14px} small{color:var(--muted-foreground)} .on{background:var(--accent);padding:2px 6px}
.bad{color:var(--destructive)}`;

export function gallery(): Record<string, string> {
  const pages = CATALOGUE.map((theme) => {
    const decor = renderToStaticMarkup(createElement(SpexDecorOf, { id: theme.id }));
    const mark = (size: object) => renderToStaticMarkup(createElement(SpexMark, { id: theme.id, ...size }));

    return [
      `${theme.id}.html`,
      `<!doctype html><html lang="sv" class="theme-spex-${isDark(theme) ? "dark" : "light"}" data-spex="${theme.id}" data-spex-world="${theme.world}"><meta charset="utf-8"><title>${theme.title}</title>${STYLES}<style>${LAYOUT}</style>
<body><div data-spex-decor>${decor}</div><div data-spex-decor="signature">${mark({})}</div>
<header data-site-header><p><span>Spexipedia</span></p>${mark({ strokeWidth: 7 })}</header>
<main><aside data-slot="sidebar-inner"><a>Hem</a><a data-slot="sidebar-menu-button" data-active="true">Spex</a><a>Artiklar</a></aside>
<section data-page><h1>${theme.title}</h1><p>${theme.id.slice(0, 4)}, ${theme.world}. Text på sidan och <a href="#">en länk</a>. <small>Dämpad text.</small></p>
<div class="row"><button class="fgv-button-solid">Lägg till</button><input value="Göteborg"></div>
<div data-slot="card"><h2>Åtta öar på en karta</h2>Text på ett kort med <a href="#">en länk</a>, <span class="on">något valt</span>, <small>dämpat</small> och <span class="bad">ett fel</span>.</div></section></main>`,
    ] as const;
  });
  const frames = CATALOGUE.map(
    (theme) =>
      `<figure id="${theme.id}"><iframe loading="lazy" src="${theme.id}.html" title="${theme.title}"></iframe><figcaption>${theme.id}</figcaption></figure>`
  ).join("");
  const drawings = Object.keys(PROPS)
    .map(
      (name) =>
        `<figure>${renderToStaticMarkup(createElement(Drawing, { name }))}<figcaption>${name}</figcaption></figure>`
    )
    .join("");

  return {
    ...Object.fromEntries(pages),
    "index.html": `<!doctype html><html lang="sv"><meta charset="utf-8"><title>Spexens teman</title><style>body{margin:16px;font:13px system-ui;background:#555;color:#fff}figure{margin:0}.themes{display:grid;grid-template-columns:repeat(auto-fill,minmax(460px,1fr));gap:12px}iframe{width:100%;height:420px;border:0}.props{display:grid;grid-template-columns:repeat(auto-fill,100px);gap:12px;text-align:center}</style><h1>Spexens teman</h1><div class="themes">${frames}</div><h1>Teckningar</h1><div class="props">${drawings}</div>`,
  };
}
