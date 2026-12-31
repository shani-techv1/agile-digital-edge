"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { track } from "../../lib/analytics";
import { booking } from "../../lib/rescue/booking";
import { primaryButton, secondaryButton } from "./fields";

// The calendar loads only when asked for. Google does not tell this site when a booking is made,
// so nothing here may say that a call is confirmed.
export default function BookingCalendar({ reference, location }) {
  const [open, setOpen] = useState(false);
  if (!booking) return null;

  const started = () => track("consultation_booking_started", { cta_location: location, enquiry_method: "calendar" });

  return (
    <div>
      <p className="max-w-2xl leading-relaxed text-gray-200">
        {reference ? (
          <>
            Choose a time below and add your reference <strong className="whitespace-nowrap text-white">{reference}</strong> to the booking, so we can
            read your details before the call.
          </>
        ) : (
          "Choose a time and add one or two lines about your project. Google Calendar shows times in your own time zone and emails you the confirmation."
        )}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {booking.embedUrl && !open ? (
          <button
            type="button"
            className={primaryButton}
            onClick={() => {
              setOpen(true);
              started();
            }}
          >
            Show Available Times
          </button>
        ) : null}
        <a
          href={booking.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={started}
          className={`${booking.embedUrl ? secondaryButton : primaryButton} gap-2`}
        >
          Open the Calendar <ArrowUpRight aria-hidden="true" size={18} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      {open ? (
        <iframe
          src={booking.embedUrl}
          title="Choose a time for your call"
          className="mt-6 h-[680px] w-full rounded-2xl border-0 bg-white"
        />
      ) : null}
    </div>
  );
}
