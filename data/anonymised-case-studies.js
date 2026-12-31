// These five published stories describe real work with the client name changed. The CMS checkbox
// "Client name changed" covers new stories. This list covers the ones published before it existed.
const ANONYMISED = new Set(["luxe-apparel", "techstream", "glow-beauty", "payflow", "datadash"]);

export function isAnonymised(story) {
  return Boolean(story.anonymised) || ANONYMISED.has(story.slug);
}
