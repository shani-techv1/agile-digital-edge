// Featured on the homepage and /work. The full list is in data/case-studies.js.
// Give each project a `caseStudyHref`, or a `liveUrl` if it has no case study yet.
// `tech` names must match an icon in components/SelectedWork.jsx.
export const projects = [
  {
    title: "PharmmaEx",
    category: "Pharmaceutical Exhibitions",
    image: "/pharmmaex-2027.webp",
    imageAlt: "PharmmaEx exhibition website homepage with event dates and registration buttons",
    tech: ["NextJS", "React", "NodeJS"],
    caseStudyHref: "/case-studies/pharmmaex",
    description:
      "An event website for a pharmaceutical trade exhibition. Visitors can pre-register, companies can apply to exhibit, and both can find the floor plan, brochure, sponsors, and past events in one place.",
  },
  {
    title: "CompressionZ",
    category: "Sportswear Ecommerce",
    image: "/compression.jpeg",
    imageAlt: "CompressionZ online store homepage with sportswear categories and best sellers",
    tech: ["Shopify"],
    caseStudyHref: "/case-studies/compressionz",
    description:
      "An online store for compression sportswear. Shoppers can browse by category, compare best sellers with ratings and sale prices, and read training articles that sit alongside the catalog.",
  },
  {
    title: "Bloomingdale Homes",
    category: "Custom Home Building",
    image: "/bloomingdale-homes.webp",
    imageAlt: "Bloomingdale Homes website homepage with a large custom home and appointment button",
    tech: ["WordPress"],
    liveUrl: "https://www.builtbybh.com/",
    description:
      "A WordPress website for a custom home builder in Michigan. Visitors can look through home galleries, see how a build works from first meeting to move-in, read about each service area, and ask for a quote.",
  },
  {
    title: "Usmara Coffee",
    category: "Coffee Ecommerce",
    image: "/usmara-coffee.webp",
    imageAlt: "Usmara Coffee online store homepage with a dark red banner and instant coffee products",
    tech: ["Shopify"],
    liveUrl: "https://usmaracoffee.com/",
    description:
      "A Shopify store for a freeze-dried instant coffee brand. Shoppers can compare the three blends by flavour, buy single jars, bundles or a gift box, and ask about corporate gifting.",
  },
];
