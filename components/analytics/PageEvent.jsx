"use client";

import { useEffect } from "react";
import { track } from "../../lib/analytics";

// Records one view event, such as portfolio_view, when a page opens.
export default function PageEvent({ name }) {
  useEffect(() => {
    track(name);
  }, [name]);
  return null;
}
