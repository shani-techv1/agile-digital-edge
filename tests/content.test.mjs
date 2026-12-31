import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync } from "node:fs";
import { caseStudies } from "../data/case-studies.js";
import { testimonials, visibleTestimonials } from "../data/testimonials.js";
import { projects } from "../data/projects.js";
import { blogPosts } from "../data/blog-posts.js";
import { SERVICE_BY_SLUG } from "../data/form-options.js";
import { marketPages } from "../data/market-pages.js";
import { servicePages } from "../data/service-pages/index.js";
import { helpAreas, hub, hubFaqs, quickStarts, situations } from "../data/rescue/hub.js";
import { rescueNotes } from "../data/rescue/notes.js";
import { PROBLEMS, problemsFor, readExplainLink } from "../data/rescue/options.js";
import { rescuePages } from "../data/rescue/pages.js";
import { pageLinks } from "../data/site-pages.js";
import { helpCardFor } from "../data/help-cards.js";
import { serviceScreens } from "../data/service-screens.js";

const pages = [...servicePages, ...marketPages, ...rescuePages];

test("titles, descriptions and headings are unique", () => {
  for (const field of ["slug", "h1", "seoTitle", "seoDescription"]) {
    const values = pages.map((page) => page[field]);
    assert.ok(values.every(Boolean), field);
    assert.equal(new Set(values).size, values.length, field);
  }
});

test("titles and descriptions fit search results", () => {
  for (const page of pages) {
    assert.ok(page.seoTitle.length <= 62, `${page.slug} title`);
    assert.ok(page.seoDescription.length >= 120 && page.seoDescription.length <= 162, `${page.slug} description`);
  }
});

test("related pages and articles exist", () => {
  for (const page of pages) {
    assert.doesNotThrow(() => pageLinks(page.related || []), page.slug);
    for (const slug of page.articles || []) assert.ok(blogPosts[slug], `${page.slug}: ${slug}`);
  }
});

test("case studies are complete, unique and free of unproven results", () => {
  for (const field of ["slug", "title", "seoTitle", "seoDescription"]) {
    const values = [...caseStudies, ...(field.startsWith("seo") ? pages : [])].map((item) => item[field]);
    assert.ok(values.every(Boolean), field);
    assert.equal(new Set(values).size, values.length, field);
  }
  for (const story of caseStudies) {
    assert.ok(story.seoTitle.length <= 62, `${story.slug} title`);
    assert.ok(story.seoDescription.length >= 120 && story.seoDescription.length <= 162, `${story.slug} description ${story.seoDescription.length}`);
    assert.doesNotThrow(() => pageLinks(story.services), story.slug);
    for (const { imageUrl, alt } of story.screenshots) assert.ok(alt && existsSync(`public${imageUrl}`), imageUrl);
    assert.doesNotMatch(JSON.stringify(story), /\d\s*%|\d+k\+|shopifypreview|payment terms|rankings?\b|increased/i, story.slug);
  }
  const paths = new Set(caseStudies.map((story) => `/case-studies/${story.slug}`));
  for (const project of projects) assert.ok(project.caseStudyHref ? paths.has(project.caseStudyHref) : project.liveUrl, project.title);
});

test("only approved client reviews reach the live site", () => {
  for (const review of testimonials) assert.ok(review.quote && review.name && review.approvedOn, review.name);
  assert.deepEqual(visibleTestimonials([], "production", true), []);
  assert.deepEqual(visibleTestimonials([], "development", false), []);
  assert.deepEqual(visibleTestimonials([{ quote: "Draft", name: "A" }], "production"), []);
  assert.ok(visibleTestimonials([], "development", true).every((item) => item.sample));
  const real = { quote: "Good", name: "A", approvedOn: "2027-01-01" };
  assert.deepEqual(visibleTestimonials([real], "development"), [real]);
});

test("every service page can pre-fill the contact form", () => {
  for (const page of servicePages) assert.ok(SERVICE_BY_SLUG[page.slug], page.slug);
});

test("every rescue link opens the form with answers it recognises", () => {
  const links = [...situations.map((item) => item.href), ...quickStarts.map(([, href]) => href), ...rescuePages.map((page) => page.enquiryHref)];
  for (const href of links) {
    const wanted = [...new URLSearchParams(href.replace("#explain", "").slice(1)).values()].sort();
    const found = Object.values(readExplainLink(href)).filter(Boolean).sort();
    assert.deepEqual(found, wanted, href);
  }
  assert.equal(readExplainLink("#other"), null);
  assert.deepEqual(readExplainLink("#explain&project=nope&tool=<script>"), { project: "", tool: "", problem: "" });
});

test("rescue pages link only to pages that exist", () => {
  const linked = JSON.stringify([rescuePages, hubFaqs, helpAreas]).match(/\/(services|ai-project-rescue)\/[a-z0-9-]+/g);
  for (const href of new Set(linked)) assert.doesNotThrow(() => pageLinks([href]), href);
  for (const [slug, [, , target]] of Object.entries(rescueNotes)) {
    assert.doesNotThrow(() => pageLinks([slug === "seo" ? "/services/seo" : slug, target ? `${hub.path}/${target}` : hub.path]), slug);
  }
  for (const page of rescuePages) assert.ok(page.sections.length >= 5 && page.faqs.length >= 4, page.slug);
});

test("every listed problem has a label and every project has choices", () => {
  for (const id of ["website", "web-app", "store", "ai-app", "seo", "content", "automation", "backend", "hosting", "other"]) {
    const ids = problemsFor(id).map((item) => item.id);
    assert.ok(ids.length > 4 && ids.every((item) => PROBLEMS[item]), id);
    assert.deepEqual(ids.slice(-2), ["other", "unsure"]);
  }
});

test("hero buttons that jump down the page have a section to jump to", () => {
  for (const page of pages) {
    const target = page.secondary?.[1];
    if (target?.startsWith("#") && !target.startsWith("#explain")) assert.ok(page.sections.some((section) => section.id === target.slice(1)), `${page.slug} ${target}`);
  }
});

test("every service page has its own help card", () => {
  const cards = servicePages.map((page) => [page.slug, helpCardFor(page.slug, page.group)]);
  for (const [slug, card] of cards) {
    assert.ok(card, slug);
    assert.equal(card.include.length, 4, slug);
    assert.ok(card.links.length >= 2, slug);
  }
  assert.equal(new Set(cards.map(([, card]) => card.title)).size, cards.length);
});

test("laptop screens show a project that used the service", () => {
  for (const [service, { project, image }] of Object.entries(serviceScreens)) {
    const story = caseStudies.find((item) => item.slug === project);
    assert.ok(story?.services.includes(service), service);
    assert.ok(existsSync(`public${image.src}`), image.src);
  }
});
