import { cache } from "react";
import { findPublished } from "./content";

// Solutions and Industries stay out of navigation, the sitemap, and search
// until at least one page has been published for them.
export const getHubAvailability = cache(async () => {
  const [solutions, industries] = await Promise.all([
    hasPublished("landingPages", { showOnSolutionsHub: { equals: true } }),
    hasPublished("industries"),
  ]);
  return { solutions, industries };
});

async function hasPublished(collection, where) {
  try {
    const result = await findPublished(collection, where, 1);
    return result.docs.length > 0;
  } catch (error) {
    console.error(`Unable to check published ${collection}`, error);
    return false;
  }
}
