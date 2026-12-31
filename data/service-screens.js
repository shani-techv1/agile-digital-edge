// Client homepages shown in the laptop on service pages. Only list a page here if the project
// used that service and the client's live site still has the design we delivered.
const screens = {
  pharmmaex: { src: "/pharmmaex-2027.webp", width: 1440, height: 12331, alt: "PharmmaEx exhibition website homepage with event dates and registration buttons" },
  compressionz: { src: "/compression.jpeg", width: 1600, height: 8588, alt: "CompressionZ online store homepage with sportswear categories and best sellers" },
  "2020-cdl-training": { src: "/project-pages/2020-cdl-training.webp", width: 1000, height: 3958, alt: "2020 CDL Training homepage with course list and Book Now buttons" },
  "armadillo-coffee-roasters": { src: "/project-pages/armadillo-coffee-roasters.webp", width: 1000, height: 4966, alt: "Armadillo Coffee Roasters homepage with coffee products and a Shop Coffee button" },
  "get-well-natural": { src: "/project-pages/get-well-natural.webp", width: 1000, height: 3299, alt: "Get Well Natural store homepage with a banner, categories and featured products" },
  "mental-health-first": { src: "/project-pages/mental-health-first.webp", width: 1000, height: 3958, alt: "Mental Health First homepage with service list and a Book Appointment button" },
};

const projectByService = {
  "web-development": "2020-cdl-training",
  "nextjs-development": "pharmmaex",
  "react-development": "pharmmaex",
  "wordpress-development": "mental-health-first",
  "ecommerce-development": "compressionz",
  "shopify-development": "compressionz",
  "woocommerce-development": "armadillo-coffee-roasters",
  "bigcommerce-development": "get-well-natural",
  "cms-migration": "armadillo-coffee-roasters",
  "wix-to-wordpress-migration": "armadillo-coffee-roasters",
  "ui-ux-design": "get-well-natural",
};

export const serviceScreens = Object.fromEntries(
  Object.entries(projectByService).map(([service, project]) => [service, { project, image: screens[project] }]),
);
