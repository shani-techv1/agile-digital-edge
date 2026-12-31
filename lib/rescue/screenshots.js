import sharp from "sharp";
import { MAX_SCREENSHOTS, MAX_SCREENSHOT_BYTES } from "../../data/rescue/options";

const FORMATS = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };
const MAX_PIXELS = 50_000_000;

export function uploadsEnabled() {
  return Boolean(process.env.PRIVATE_UPLOAD_DIR);
}

class ScreenshotError extends Error {}

// Reads the real format from the file itself, not its name or declared type. Re-encoding drops
// location data and anything hidden after the image.
export async function prepareScreenshots(files) {
  if (!files.length) return { images: [] };
  if (!uploadsEnabled()) return { error: "Screenshots cannot be added at the moment. Please send your description without them." };
  if (files.length > MAX_SCREENSHOTS) return { error: `Add up to ${MAX_SCREENSHOTS} screenshots.` };

  try {
    const images = [];
    for (const file of files) images.push(await prepare(file));
    return { images };
  } catch (error) {
    if (error instanceof ScreenshotError) return { error: error.message };
    return { error: "One of the screenshots could not be read. Try saving it again as a PNG or JPEG." };
  }
}

async function prepare(file) {
  if (file.size > MAX_SCREENSHOT_BYTES) throw new ScreenshotError("Each screenshot must be 5 MB or smaller.");
  const input = Buffer.from(await file.arrayBuffer());
  const { format } = await sharp(input, { limitInputPixels: MAX_PIXELS }).metadata();
  if (!FORMATS[format]) throw new ScreenshotError("Screenshots must be PNG, JPEG or WebP images.");
  const data = await sharp(input, { limitInputPixels: MAX_PIXELS }).rotate().toFormat(format).toBuffer();
  return { data, format };
}

export async function saveScreenshots(payload, reference, images) {
  const ids = [];
  for (const [index, { data, format }] of images.entries()) {
    const doc = await payload.create({
      collection: "rescueScreenshots",
      overrideAccess: true,
      data: { reference },
      file: {
        data,
        mimetype: FORMATS[format],
        name: `${reference}-${index + 1}.${format === "jpeg" ? "jpg" : format}`,
        size: data.length,
      },
    });
    ids.push(doc.id);
  }
  return ids;
}
