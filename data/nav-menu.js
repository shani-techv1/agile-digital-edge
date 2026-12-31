import { serviceGroups } from "./site-pages";

// Shown under another category in the menu, so that every category has eight pages.
const MENU_GROUP = { "/services/product-engineering": "Mobile apps" };

const items = serviceGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: MENU_GROUP[item.href] || group.title })));

// Only names, links and one-line descriptions go to the client-side header, not the page copy.
export const navGroups = serviceGroups.map(({ title }) => ({
  title,
  items: items.filter((item) => item.group === title).map(({ title: name, href, description }) => ({ name, href, description })),
}));
