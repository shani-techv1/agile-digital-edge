const SITE_NAME = "Agile Digital Edge";
const DEFAULT_OG_IMAGE = {
  url: "/og/default.png",
  width: 1200,
  height: 630,
  alt: "Agile Digital Edge: web, mobile app and AI development for businesses and agencies",
};
export const DEFAULT_TITLE = "Web, Mobile App & AI Development Company | Agile Digital Edge";
export const DEFAULT_DESCRIPTION =
  "We build websites, mobile apps, online stores and AI tools for growing businesses, and support digital agencies with white-label and dedicated teams.";

export function getBaseUrl() {
  return (process.env.NEXT_PUBLIC_BASE_URL || "https://agiledigitaledge.com").replace(/\/$/, "");
}

export function absoluteUrl(path = "/") {
  const base = getBaseUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  noindex = false,
  image,
  imageAlt,
  canonical,
  robots,
  ogTitle,
  ogDescription,
}) {
  const url = canonical || absoluteUrl(path);
  const ogImage = image
    ? { url: image, alt: imageAlt || title }
    : { ...DEFAULT_OG_IMAGE, url: absoluteUrl(DEFAULT_OG_IMAGE.url) };
  const socialTitle = ogTitle || title;
  const socialDescription = ogDescription || description;

  return {
    metadataBase: new URL(getBaseUrl()),
    title,
    description,
    alternates: { canonical: url },
    robots: robots || (noindex ? { index: false, follow: false } : { index: true, follow: true }),
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [ogImage],
    },
  };
}

export const defaultSiteMetadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: DEFAULT_TITLE,
    template: "%s",
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "BzFHuu6Sxw_ouhf4F5HW3mVdb_x50yCQrWZ6IkgNd60",
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: getBaseUrl(),
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

// Used by the 404 page and by every route that can call notFound(), because the
// browser applies the route's own metadata once the page has loaded.
export const notFoundMetadata = {
  title: "Page Not Found | Agile Digital Edge",
  description: "The page you are looking for does not exist or has moved.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export function metadataFromDoc(doc, { path, fallbackTitle, fallbackDescription, noindex = false }) {
  const title = doc?.meta?.title || fallbackTitle;
  const description = doc?.meta?.description || fallbackDescription;
  const image = mediaUrl(doc?.meta?.image);
  return buildMetadata({
    title,
    description,
    path,
    robots: noindex ? { index: false, follow: true } : robotsFromDoc(doc),
    ogTitle: doc?.meta?.ogTitle || title,
    ogDescription: doc?.meta?.ogDescription || description,
    image: image || undefined,
    imageAlt: doc?.meta?.image?.alt || undefined,
    canonical: doc?.meta?.canonical || undefined,
  });
}

export function breadcrumbLabel(doc, fallback) {
  return doc?.meta?.breadcrumbTitle || fallback;
}

export function robotsFromDoc(doc) {
  if (doc?.meta?.noindex) return { index: false, follow: false };
  if (doc?.meta?.robots === "noindex, nofollow") return { index: false, follow: false };
  if (doc?.meta?.robots === "noindex, follow") return { index: false, follow: true };
  return { index: true, follow: true };
}

export function mediaUrl(file) {
  if (!file) return null;
  if (typeof file === "string") return file.startsWith("http") || file.startsWith("/") ? file : null;
  if (typeof file.url === "string") return file.url;
  return null;
}
