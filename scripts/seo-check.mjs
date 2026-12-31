// Crawls a running copy of the site and reports SEO problems.
// Usage: npm start, then: npm run seo:check -- http://localhost:3000
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const errors = [];
const warnings = [];
const fail = (path, text) => errors.push(`${path}: ${text}`);
const warn = (path, text) => warnings.push(`${path}: ${text}`);

const get = (path) => fetch(base + path, { redirect: "manual" });
const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const strip = (html) => decode(html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return match ? decode(match[1]) : undefined;
};

async function pool(items, size, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) await work(queue.shift());
  }));
}

const sitemap = await (await get("/sitemap.xml")).text();
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decode(match[1]));
const origin = new URL(locs[0]).origin;
const paths = locs.map((loc) => new URL(loc).pathname);
if (new Set(paths).size !== paths.length) fail("/sitemap.xml", "duplicate URLs");

const pages = new Map();
const inbound = new Map(paths.map((path) => [path, new Set()]));
const contextual = new Map(paths.map((path) => [path, new Set()]));
const links = new Map();
const images = new Set();

await pool(paths, 8, async (path) => {
  const response = await get(path);
  const html = await response.text();
  if (response.status !== 200) return fail(path, `status ${response.status}`);

  const head = html.slice(0, html.indexOf("</head>"));
  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] || "");
  const metas = [...head.matchAll(/<meta [^>]+>/g)].map(([tag]) => tag);
  const meta = (key) => metas.filter((tag) => attr(tag, "name") === key || attr(tag, "property") === key).map((tag) => attr(tag, "content"));
  const description = meta("description")[0] || "";
  const canonicals = [...html.matchAll(/<link [^>]*rel="canonical"[^>]*>/g)].map(([tag]) => attr(tag, "href"));
  const expected = path === "/" ? origin : origin + path;

  if (!title) fail(path, "no title");
  if (title.length > 65) warn(path, `title is ${title.length} characters`);
  if (description.length < 110 || description.length > 165) warn(path, `description is ${description.length} characters`);
  if (canonicals.length !== 1 || canonicals[0].replace(/\/$/, "") !== expected) fail(path, `canonical is ${canonicals.join(", ") || "missing"}`);
  if (/noindex/.test(meta("robots")[0] || "")) fail(path, "in the sitemap but noindex");
  for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card"]) if (meta(key).length < 1) fail(path, `${key} missing`);

  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const headings = [...main.matchAll(/<h([1-6])[\s>][\s\S]*?<\/h\1>/g)].map((match) => [Number(match[1]), strip(match[0])]);
  const h1 = headings.filter(([level]) => level === 1);
  if (h1.length !== 1) fail(path, `${h1.length} H1 headings`);
  headings.forEach(([level, text], index) => {
    if (index && level > headings[index - 1][0] + 1) warn(path, `heading level jumps to H${level} at "${text.slice(0, 50)}"`);
  });

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const schemaIds = [];
  const text = strip(main);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      fail(path, "invalid JSON-LD");
      continue;
    }
    for (const item of [data].flat()) {
      if (item["@id"]) schemaIds.push(item["@id"]);
      if (item["@type"] === "FAQPage") {
        for (const question of item.mainEntity) {
          if (!text.includes(question.name.replace(/\s+/g, " "))) fail(path, `FAQ markup not visible: ${question.name}`);
          if (!text.includes(question.acceptedAnswer.text.replace(/\s+/g, " ").slice(0, 80))) fail(path, `FAQ answer not visible: ${question.name}`);
        }
      }
    }
  }
  if (new Set(schemaIds).size !== schemaIds.length) fail(path, "duplicate structured data @id");

  for (const [tag] of html.matchAll(/<img [^>]+>/g)) {
    if (attr(tag, "alt") === undefined) fail(path, `image without alt: ${attr(tag, "src")}`);
    const src = attr(tag, "src");
    if (src?.startsWith("/")) images.add(src);
  }

  const seen = new Set();
  for (const match of html.matchAll(/<a [^>]+>/g)) {
    const href = attr(match[0], "href");
    if (!href) {
      fail(path, "link without href");
      continue;
    }
    if (!/^(\/|#|https?:|mailto:|tel:)/.test(href)) fail(path, `unusual link ${href}`);
    // "#explain&project=store" opens the form with answers chosen, so only the part before "&" is an ID.
    if (href.startsWith("#") && href.length > 1 && !ids.has(href.slice(1).split("&")[0])) fail(path, `no element for ${href}`);
    if (!href.startsWith("/")) continue;
    const target = href.split(/[?#]/)[0];
    if (!links.has(target)) links.set(target, path);
    if (target !== path) {
      inbound.get(target)?.add(path);
      if (match.index > html.indexOf("<main") && match.index < html.indexOf("</main>")) {
        contextual.get(target)?.add(path);
        seen.add(target);
      }
    }
  }
  pages.set(path, { title, description, h1: h1[0]?.[1], words: text.split(" ").length, out: seen.size });
});

for (const key of ["title", "description", "h1"]) {
  const used = new Map();
  for (const [path, page] of pages) {
    if (used.has(page[key])) fail(path, `same ${key} as ${used.get(page[key])}`);
    used.set(page[key], path);
  }
}
await pool([...links].filter(([target]) => !pages.has(target)), 8, async ([target, from]) => {
  const { status } = await get(target);
  if (status !== 200) fail(from, `link to ${target} returns ${status}`);
});
await pool(images, 6, async (src) => {
  const { status } = await get(src);
  if (status !== 200) fail("images", `${src} returns ${status}`);
});
for (const [path, from] of inbound) if (path !== "/" && !from.size) fail(path, "orphan page");
for (const [path, from] of contextual) if (path !== "/" && !from.size) warn(path, "linked only from the header or footer");

const robots = await (await get("/robots.txt")).text();
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail("/robots.txt", "sitemap line missing");
const missing = await get("/services/this-page-does-not-exist");
if (missing.status !== 404) fail("/services/this-page-does-not-exist", `returns ${missing.status}, expected 404`);

if (process.argv.includes("--table")) {
  for (const path of paths) {
    const page = pages.get(path);
    if (page) console.log(`${String(page.words).padStart(5)} words  ${String(contextual.get(path).size).padStart(3)} in  ${String(page.out).padStart(3)} out  ${path}`);
  }
}
console.log(`\nChecked ${pages.size} pages, ${links.size} internal links and ${images.size} images.`);
console.log(`${errors.length} errors, ${warnings.length} warnings`);
for (const text of errors) console.log(`ERROR ${text}`);
for (const text of warnings) console.log(`warn  ${text}`);
process.exit(errors.length ? 1 : 0);
