import { getPayloadClient } from "./payload";

// Local development only: without a .env file the CMS cannot start, so its content is
// treated as empty. Production still throws, because a configuration mistake there must
// not turn published pages into 404s.
const cmsNotConfigured =
  process.env.NODE_ENV === "development" && (!process.env.PAYLOAD_SECRET || !process.env.MONGO_URL);

if (cmsNotConfigured) {
  console.warn("CMS content is off: set PAYLOAD_SECRET and MONGO_URL in .env, then restart the dev server.");
}

export async function findPublishedBySlug(collection, slug) {
  if (cmsNotConfigured) return null;
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection,
    depth: 2,
    limit: 1,
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }],
    },
  });
  return result.docs[0] || null;
}

export async function findPublished(collection, where, limit = 100) {
  if (cmsNotConfigured) return { docs: [], totalDocs: 0 };
  const payload = await getPayloadClient();
  const filters = [{ _status: { equals: "published" } }];
  if (where) filters.push(where);
  return payload.find({
    collection,
    depth: 1,
    limit,
    sort: "-updatedAt",
    where: { and: filters },
  });
}

export async function readGlobal(slug) {
  if (cmsNotConfigured) return null;
  try {
    const payload = await getPayloadClient();
    return await payload.findGlobal({ slug });
  } catch (error) {
    console.error(`Unable to read ${slug}`, error);
    return null;
  }
}
