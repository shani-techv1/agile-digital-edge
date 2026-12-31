import { aiAndSearchPages } from "./ai-search";
import { commercePages } from "./commerce";
import { developmentPages } from "./development";
import { migrationPages } from "./migration";
import { mobilePages } from "./mobile";
import { partnershipPages } from "./partnerships";
import { supportingPages } from "./supporting";
import { agencyPages } from "./agency";
import { webStackPages } from "./web-stacks";
import { storeGrowthPages } from "./store-growth";
import { mobilePlatformPages } from "./mobile-platforms";
import { siteMovePages } from "./site-moves";
import { aiBuildPages } from "./ai-builds";
import { marketingPages } from "./marketing";
import { designServicePages } from "./design-services";
import { emailPages, socialPages } from "./social";
import { timelines } from "./timelines";

const pages = [
  ...developmentPages,
  ...commercePages,
  ...mobilePages,
  ...migrationPages,
  ...aiAndSearchPages,
  ...partnershipPages,
  ...supportingPages,
  ...agencyPages,
  ...webStackPages,
  ...storeGrowthPages,
  ...mobilePlatformPages,
  ...siteMovePages,
  ...aiBuildPages,
  ...marketingPages,
  ...designServicePages,
  ...emailPages,
  ...socialPages,
];

export const servicePages = pages.map((page) => {
  const timeline = timelines[page.slug];
  if (!timeline) return page;
  return { ...page, sections: [...page.sections.slice(0, -1), timeline, ...page.sections.slice(-1)] };
});

export const servicePageBySlug = Object.fromEntries(servicePages.map((page) => [page.slug, page]));
