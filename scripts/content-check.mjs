// Checks the articles in seo-content before they are published to the blog.
// Run: npm run content:check
import { existsSync, readFileSync, readdirSync } from "node:fs";

const SITE = "https://agiledigitaledge.com";
const BLOG = "https://blog.agiledigitaledge.com";
const BANNED = [
  "rapidly evolving", "digital landscape", "unlock your", "next level", "cutting-edge", "cutting edge", "revolutioni",
  "game-chang", "game chang", "seamless", "we are the best", "lorem ipsum", "delve", "in today's", "leverage", "holistic",
];

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const registry = [...read("data/blog-posts.js").matchAll(/^ {2}"([a-z0-9-]+)": \{ live: (true|false)/gm)];
const blogSlugs = new Set(registry.map((match) => match[1]));

const servicesDir = new URL("../data/service-pages/", import.meta.url);
const serviceSource = readdirSync(servicesDir).map((file) => readFileSync(new URL(file, servicesDir), "utf8")).join("\n");
const rescueDir = new URL("../data/rescue/", import.meta.url);
const rescueSource = readdirSync(rescueDir).map((file) => readFileSync(new URL(file, rescueDir), "utf8")).join("\n");
const isRoute = (path) => {
  if (path === "/") return true;
  const rescue = path.match(/^\/ai-project-rescue\/([a-z0-9-]+)$/);
  if (rescue && rescueSource.includes(`slug: "${rescue[1]}"`)) return true;
  const service = path.match(/^\/services\/([a-z0-9-]+)$/);
  if (service && serviceSource.includes(`slug: "${service[1]}"`)) return true;
  return existsSync(new URL(`../app/(frontend)${path}/page.js`, import.meta.url));
};

const errors = [];
const rows = [];
const seen = { title: new Map(), seoTitle: new Map(), metaDescription: new Map(), primaryKeyword: new Map() };

for (const folder of ["blog", "existing-posts", "ai-project-rescue"]) {
  const dir = new URL(`../seo-content/${folder}/`, import.meta.url);
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".md") && name !== "README.md")) {
    const text = readFileSync(new URL(file, dir), "utf8");
    const fail = (message) => errors.push(`${folder}/${file}: ${message}`);
    const [, front, ...rest] = text.split(/^---$/m);
    const body = rest.join("---");
    const field = (name) => front.match(new RegExp(`^${name}: "?(.*?)"?$`, "m"))?.[1];
    const slug = field("slug");

    if (file !== `${slug}.md`) fail("file name and slug differ");
    if (!blogSlugs.has(slug)) fail("slug missing from data/blog-posts.js");
    for (const name of ["title", "h1", "category", "featuredImage", "imageAlt", "canonical", "schemaType"]) if (!field(name)) fail(`missing ${name}`);
    for (const name of Object.keys(seen)) {
      const value = field(name)?.toLowerCase();
      if (!value) fail(`missing ${name}`);
      else if (seen[name].has(value)) fail(`${name} repeats ${seen[name].get(value)}`);
      seen[name].set(value, file);
    }
    const titleLength = field("seoTitle")?.length ?? 0;
    const descriptionLength = field("metaDescription")?.length ?? 0;
    if (titleLength < 45 || titleLength > 60) fail(`SEO title is ${titleLength} characters`);
    if (descriptionLength < 130 || descriptionLength > 160) fail(`meta description is ${descriptionLength} characters`);

    const answer = body.match(/\*\*Short answer:\*\* (.+)/)?.[1].split(/\s+/).length ?? 0;
    if (answer < 40 || answer > 80) fail(`short answer is ${answer} words`);
    const words = body.replace(/\]\([^)]+\)/g, "]").match(/[A-Za-z0-9$£%'’.,-]*[A-Za-z0-9][A-Za-z0-9$£%'’.,-]*/g).length;
    if (words < 1000 || words > 2300) fail(`body is ${words} words`);
    if (/^# /m.test(body)) fail("body contains an H1; the title already supplies it");
    const lower = body.toLowerCase();
    for (const phrase of BANNED) if (lower.includes(phrase)) fail(`uses "${phrase}"`);
    if (/\((svc|blog|page|rescue|explain):/.test(body)) fail("unresolved link placeholder");

    const links = [...body.matchAll(/\]\((https?:[^)]+)\)/g)].map((match) => match[1]);
    let services = 0;
    let articles = 0;
    for (const link of links) {
      if (link.startsWith(BLOG)) {
        const target = link.slice(BLOG.length + 1).replace(/\/$/, "");
        articles += 1;
        if (!blogSlugs.has(target)) fail(`unknown article ${link}`);
        if (target === slug) fail("links to itself");
      } else if (link.startsWith(SITE)) {
        services += 1;
        if (!isRoute(new URL(link).pathname)) fail(`unknown page ${link}`);
      }
    }
    if (!services) fail("no service link");
    if (!articles) fail("no related article link");
    rows.push({ slug, words, title: titleLength, description: descriptionLength, answer, services, articles, sources: links.length - services - articles });
  }
}

console.table(rows);
if (errors.length) console.log(errors.join("\n"));
console.log(`${rows.length} articles, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
