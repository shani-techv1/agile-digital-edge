"use client";

import { useEffect } from "react";
import { track } from "../../lib/analytics";

// One listener covers every link. Server components opt in with data attributes:
// data-cta="request_quote_click" data-cta-location="hero" data-cta-service="CMS Migration"
export default function TrackClicks() {
  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
      else if (href.includes("wa.me") || href.includes("api.whatsapp.com")) track("whatsapp_click");

      const { cta, ctaLocation, ctaService } = link.dataset;
      if (cta) {
        track(cta, { cta_location: ctaLocation, service_name: ctaService, cta_type: link.textContent.trim().slice(0, 60) });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
