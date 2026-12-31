import { buildMetadata } from "../../../lib/seo";

export const metadata = buildMetadata({
  title: 'Industries and Selected Work | Agile Digital Edge',
  description: 'See the industries we build for and client projects in ecommerce, events and home building, including PharmmaEx, CompressionZ, Bloomingdale Homes and Usmara Coffee.',
  path: '/work',
});

export default function Layout({ children }) {
  return children;
}
