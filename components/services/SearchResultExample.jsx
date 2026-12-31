import { Search } from "lucide-react";

const improvements = [
  "Title matches the search",
  "Clear, readable URL",
  "Description helps shoppers decide",
  "Product data shows price and stock",
];

// Shows what on-page and technical SEO change, using a made-up store. It is labeled as an
// example so it cannot be read as a client result.
export default function SearchResultExample() {
  return (
    <figure className="w-full">
      <div className="rounded-3xl bg-white p-5 text-neutral-900 md:p-7">
        <div className="flex items-center gap-3 rounded-full border border-neutral-300 px-5 py-3">
          <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-neutral-500" />
          <span className="truncate">waterproof hiking boots</span>
        </div>

        <p className="mt-6 text-sm font-bold text-neutral-600">Before SEO</p>
        <div className="mt-2 border-l-4 border-neutral-300 pl-4 text-neutral-500">
          <p className="text-sm">yourstore.com/page?id=482</p>
          <p className="mt-0.5 text-lg">Home | Products | Item 482</p>
          <p className="mt-1 text-sm leading-relaxed">Welcome to our website. Click here to read more about our products.</p>
        </div>

        <p className="mt-6 text-sm font-bold text-blue-700">After SEO</p>
        <div className="mt-2 border-l-4 border-primary pl-4">
          <p className="text-sm text-neutral-700">yourstore.com › boots › waterproof</p>
          <p className="mt-0.5 text-xl font-medium text-blue-800">Waterproof Hiking Boots | Your Store</p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-700">
            Compare waterproof hiking boots by fit, weight and grip, and find the right pair for your next trail.
          </p>
          <p className="mt-1 text-sm text-neutral-700">$129.00 · In stock</p>
        </div>

        <ul className="mt-6 grid gap-x-5 gap-y-2 border-t border-neutral-200 pt-5 text-sm font-semibold sm:grid-cols-2">
          {improvements.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-sm text-neutral-400">Example of a search listing, not a client result.</figcaption>
    </figure>
  );
}
