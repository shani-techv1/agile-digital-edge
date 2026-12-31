import Link from "next/link";

// Shown while a hub has no published pages, so visitors still have somewhere useful to go.
export default function EmptyHub({ links }) {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="block h-full rounded-2xl border border-white/10 p-6 hover:border-white/30">
            <h2 className="text-2xl font-semibold">{link.title}</h2>
            <p className="mt-3 text-neutral-400">{link.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
