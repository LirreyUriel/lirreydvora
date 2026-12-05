// מכניס את ה-HTML המרונדר של האפליקציה לתוך dist/index.html אחרי ה-build,
// ויוצר קובץ HTML נפרד לכל דף נוסף (מאמרים) עם title ו-meta משלו.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const SITE = "https://lirrey.com";
const root = resolve(import.meta.dirname, "..");
const distDir = resolve(root, "dist");
const indexPath = resolve(distDir, "index.html");
const serverDir = resolve(root, "dist-ssr");

const { render, prerenderPaths, resolveRoute, routeMeta, llmsFull, sitemap, calculatorMeta, funnelMeta } = await import(
  pathToFileURL(resolve(serverDir, "entry-server.js")).href
);
// הפונט העברי נטען מראש: כותרת ההירו (ה-LCP במובייל) לא מחכה שה-CSS ייקרא כדי לגלות שהוא צריך אותו.
const hebrewFont = (await readdir(resolve(distDir, "assets"))).find((name) => /^rubik-hebrew-wght-normal-.*\.woff2$/.test(name));
if (!hebrewFont) throw new Error("prerender: Hebrew font file not found in dist/assets");
const template = (await readFile(indexPath, "utf8")).replace(
  '    <link rel="icon"',
  `    <link rel="preload" as="font" type="font/woff2" href="/assets/${hebrewFont}" crossorigin />

    <link rel="icon"`,
);
const marker = '<div id="root"></div>';

// שאר הדפים טוענים את App כקובץ JS נפרד (main.tsx). טוענים אותו מראש, במקביל לקוד הראשי.
const appChunk = (await readdir(resolve(distDir, "assets"))).find((name) => /^App-.*\.js$/.test(name));
if (!appChunk) throw new Error("prerender: App chunk not found in dist/assets");
const withAppPreload = (html) =>
  html.replace("  </head>", `    <link rel="modulepreload" crossorigin href="/assets/${appChunk}" />
  </head>`);

// עמודי המחשבון טוענים את CalculatorApp כקובץ נפרד.
const calcChunk = (await readdir(resolve(distDir, "assets"))).find((name) => /^CalculatorApp-.*\.js$/.test(name));
if (!calcChunk) throw new Error("prerender: CalculatorApp chunk not found in dist/assets");
const calcCss = (await readdir(resolve(distDir, "assets"))).find((name) => /^CalculatorApp-.*\.css$/.test(name));
const withCalcPreload = (html) =>
  html.replace("  </head>", `    <link rel="modulepreload" crossorigin href="/assets/${calcChunk}" />
${calcCss ? `    <link rel="stylesheet" crossorigin href="/assets/${calcCss}" />
` : ""}  </head>`);

// המדריך, המאסטרקלאס ובדיקת ההתאמה טוענים את FunnelApp כקובץ נפרד.
const funnelChunk = (await readdir(resolve(distDir, "assets"))).find((name) => /^FunnelApp-.*\.js$/.test(name));
if (!funnelChunk) throw new Error("prerender: FunnelApp chunk not found in dist/assets");
const funnelCss = (await readdir(resolve(distDir, "assets"))).find((name) => /^FunnelApp-.*\.css$/.test(name));
const withFunnelPreload = (html) =>
  html.replace("  </head>", `    <link rel="modulepreload" crossorigin href="/assets/${funnelChunk}" />
${funnelCss ? `    <link rel="stylesheet" crossorigin href="/assets/${funnelCss}" />
` : ""}  </head>`);

if (!template.includes(marker)) throw new Error("prerender: root marker not found in dist/index.html");

const escapeAttr = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// גובה ורוחב של JPEG מתוך ה-SOF, כדי שתגיות og:image יתאימו לתמונה האמיתית.
async function jpegSize(publicPath) {
  const data = await readFile(resolve(distDir, `.${publicPath}`));
  for (let i = 2; i < data.length; ) {
    const marker = data[i + 1];
    const length = data.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc3) return { height: data.readUInt16BE(i + 5), width: data.readUInt16BE(i + 7) };
    i += 2 + length;
  }
  throw new Error(`prerender: no JPEG size in ${publicPath}`);
}

// מחליף את content של תגית meta לפי name או property.
function setMeta(html, key, value) {
  const pattern = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`prerender: meta ${key} not found`);
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
}

async function withMeta(html, meta) {
  const url = `${SITE}${meta.path}`;
  const image = `${SITE}${meta.image}`;
  const isJpeg = meta.image.endsWith(".jpg");

  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttr(meta.description)}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeAttr(meta.ogDescription ?? meta.description)}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeAttr(meta.twitterDescription ?? meta.description)}" />`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*(")/g, `$1${url}$2`);

  // תמונה שנטענת מראש רק בדף שצריך אותה (למשל תמונת ה-hero של עמוד ה-Wellness).
  if (meta.preloadImage) {
    out = out.replace(
      '    <link rel="icon"',
      `    <link rel="preload" as="image" href="${escapeAttr(meta.preloadImage)}" fetchpriority="high" />

    <link rel="icon"`,
    );
  }

  out = setMeta(out, "og:type", meta.type);
  out = setMeta(out, "og:title", meta.ogTitle ?? meta.title);
  out = setMeta(out, "og:url", url);
  out = setMeta(out, "og:image", image);
  out = setMeta(out, "og:image:secure_url", image);
  out = setMeta(out, "og:image:alt", meta.imageAlt ?? meta.title);
  out = setMeta(out, "twitter:title", meta.ogTitle ?? meta.title);
  out = setMeta(out, "twitter:image", image);
  out = setMeta(out, "twitter:image:alt", meta.imageAlt ?? meta.title);
  if (isJpeg) {
    const { width, height } = await jpegSize(meta.image);
    out = setMeta(out, "og:image:type", "image/jpeg");
    out = setMeta(out, "og:image:width", String(width));
    out = setMeta(out, "og:image:height", String(height));
  }
  if (meta.keywords) out = setMeta(out, "keywords", meta.keywords.join(", "));

  const extra = [];
  if (meta.article) {
    extra.push(`<meta property="article:published_time" content="${meta.article.published}" />`);
    extra.push(`<meta property="article:modified_time" content="${meta.article.modified}" />`);
    extra.push(`<meta property="article:author" content="${SITE}/#about" />`);
    extra.push(`<meta property="article:section" content="${escapeAttr(meta.article.section)}" />`);
    for (const tag of meta.article.tags) extra.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`);
  }
  if (meta.jsonLd) {
    extra.push(`<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`);
  }
  if (extra.length) out = out.replace("  </head>", `${extra.map((line) => `    ${line}\n`).join("")}  </head>`);
  return out;
}

await writeFile(indexPath, template.replace(marker, `<div id="root">${render("/")}</div>`));

for (const path of prerenderPaths()) {
  const meta = routeMeta(resolveRoute(path));
  const html = withAppPreload(await withMeta(template, meta)).replace(marker, `<div id="root">${render(path)}</div>`);
  const outDir = resolve(distDir, `.${path}`);
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), html);
}

for (const meta of calculatorMeta()) {
  let html = withCalcPreload(await withMeta(template, meta));
  if (meta.noindex) html = setMeta(html, "robots", "noindex, follow");
  html = html.replace(marker, `<div id="root">${render(meta.path)}</div>`);
  const outDir = resolve(distDir, `.${meta.path}`);
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), html);
}

// /guide, /guide/thanks (noindex), /masterclass, /intro.
for (const meta of funnelMeta()) {
  let html = withFunnelPreload(await withMeta(template, meta));
  if (meta.noindex) html = setMeta(html, "robots", "noindex, follow");
  html = html.replace(marker, `<div id="root">${render(meta.path)}</div>`);
  const outDir = resolve(distDir, `.${meta.path}`);
  await mkdir(outDir, { recursive: true });
  await writeFile(resolve(outDir, "index.html"), html);
}

// הטקסט המלא של כל הפרויקטים בקובץ אחד, למנועי AI שקוראים את llms.txt.
await writeFile(resolve(distDir, "llms-full.txt"), llmsFull());

// sitemap.xml מתוך רשימת המאמרים. תאריך עמוד הבית נלקח מ-dateModified שב-index.html.
const homeModified = template.match(/"dateModified":\s*"([^"]+)"/)?.[1];
if (!homeModified) throw new Error("prerender: home dateModified not found in index.html");
await writeFile(resolve(distDir, "sitemap.xml"), sitemap(homeModified));

await rm(serverDir, { recursive: true, force: true });
console.log(`prerender: rendered / and ${[...prerenderPaths(), ...calculatorMeta().map((m) => m.path), ...funnelMeta().map((m) => m.path)].join(", ")}`);
