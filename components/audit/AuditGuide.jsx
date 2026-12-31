import Link from "next/link";
import Sections from "../content/Sections";

const sections = [
  {
    h: "What Does the Free Ecommerce Audit Cover?",
    p: [
      "The audit is a first review of your online store. We look at the public site and the details you send, then reply by email with the main problems we see and what we would do first. It is meant to help you choose a direction. It is not a full technical, legal or accessibility audit, and you do not have to hire us afterwards.",
    ],
    table: {
      caption: "Areas reviewed in the free ecommerce audit",
      head: ["Area", "What we look at", "Why it matters"],
      rows: [
        ["Speed", "Large images, scripts and slow templates", "Shoppers on phones notice delays first"],
        ["Product pages", "Images, options, delivery details and calls to action", "This is where most buying decisions are made"],
        ["Navigation and search", "Categories, filters and empty results", "People cannot buy what they cannot find"],
        ["Checkout path", "Steps, surprises and trust signals before payment", "Hidden costs cause people to leave"],
        ["Search basics", "Titles, indexing signals and duplicate pages", "Helps the right pages appear in search"],
        ["Platform fit", "Apps, workarounds and growth plans", "Shows if you should improve, rebuild or move"],
      ],
    },
  },
  {
    h: "What You Need to Send",
    list: [
      "The address of your live store",
      "The platform it runs on",
      "The problem you most want to solve",
      "Recent changes, such as a redesign or a new app",
      "Your plans for the next few months, if they affect the store",
      "A business email address for our reply",
    ],
    after: ["Please do not send passwords, customer data or payment details. We do not need admin access for this review."],
  },
  {
    h: "What Happens After You Send the Form",
    steps: [
      ["We review the store", "We open the pages your shoppers use and note what gets in the way."],
      ["We reply by email", "You get our main findings and a recommended next step. We may ask a question first."],
      ["You decide", "Use the advice yourself, pass it to your developer or ask us for a quote."],
    ],
  },
  {
    h: "Is This Audit Right for You?",
    cards: [
      ["Yes, if your store is live", "It runs on Shopify, Shopify Plus, BigCommerce, WooCommerce or a similar platform and something is not performing."],
      ["Not yet, if you are starting from zero", "There is nothing to review. Tell us about the new store on the [contact page](/contact#service=ecommerce-development)."],
      ["Not enough, if you need full depth", "For a crawl, analytics review and prioritized fixes, ask about a [technical SEO project](/services/technical-seo) or [ecommerce development](/services/ecommerce-development)."],
    ],
  },
];

export default function AuditGuide() {
  return (
    <div className="container relative mx-auto px-6 pb-16">
      <Sections sections={sections} />
      <p className="border-t border-white/10 pt-10 text-lg text-neutral-300">
        Thinking about a move?{" "}
        <Link href="/services/shopify-development" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
          See our Shopify development service
        </Link>{" "}
        or{" "}
        <Link href="/services/woocommerce-development" className="text-white underline decoration-primary underline-offset-4 hover:text-primary">
          compare it with WooCommerce
        </Link>
        .
      </p>
    </div>
  );
}
