import { Fragment } from "react";
import Link from "next/link";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

// Copy in the data files can link with [label](/path). Nothing else is interpreted.
export default function RichText({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    parts.push(
      <Link href={match[2]} className="font-medium text-white underline decoration-primary underline-offset-4 hover:text-primary">
        {match[1]}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return parts.map((part, index) => <Fragment key={index}>{part}</Fragment>);
}

export function plainText(text) {
  return text.replace(LINK, "$1");
}
