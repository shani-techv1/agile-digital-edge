import type { CollectionConfig } from "payload";
import path from "path";

const staff = ({ req }: { req: { user: unknown } }) => Boolean(req.user);

// Screenshots sent with AI Project Rescue enquiries. Files are kept outside /public and are
// served only to signed-in staff.
export const RescueScreenshots: CollectionConfig = {
  slug: "rescueScreenshots",
  labels: { singular: "Rescue screenshot", plural: "Rescue screenshots" },
  admin: { useAsTitle: "filename", defaultColumns: ["filename", "reference", "createdAt"] },
  access: { create: () => false, read: staff, update: () => false, delete: staff },
  upload: {
    staticDir: process.env.PRIVATE_UPLOAD_DIR || path.resolve(process.cwd(), "private-uploads"),
    mimeTypes: ["image/png", "image/jpeg", "image/webp"],
  },
  fields: [{ name: "reference", type: "text", index: true }],
};
