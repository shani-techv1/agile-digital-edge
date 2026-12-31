# Google Calendar booking

Until a calendar link is added, every booking button says "Request a Call" and opens a short form. That form works now.

## Switch on the calendar

1. In Google Calendar, create an appointment schedule. Set the length, working hours, buffer time and minimum notice.
2. In the booking form, add two items. Google already asks for name and email.
   - "What would you like help with?"
   - "Reference number, if you have one (APR-...)"
3. Turn on email verification if your plan offers it. It reduces spam bookings.
4. Open the booking page's sharing options, choose the website embed and copy the address that starts with `https://calendar.google.com/calendar/appointments/`. [Google's instructions](https://support.google.com/calendar/answer/10733297)
5. Set it where the site is hosted, then rebuild and deploy. The value is read during the build.

```
NEXT_PUBLIC_BOOKING_URL=https://calendar.google.com/calendar/appointments/schedules/...
```

Do not add personal details to the address. A short `calendar.app.google` link also works, but it opens in a new tab because Google does not allow it to be embedded.

## What changes when it is on

- Buttons say "Schedule a Call".
- Visitors can choose a time in the page, or open the calendar in a new tab.
- The calendar loads only after the visitor asks for it.
- The acknowledgement email includes "Schedule a Consultation".
- The call request form remains for people who find no suitable time.

## Matching a booking to an enquiry

Google does not tell the website when somebody books. The website therefore never says that a call is confirmed. Google sends the confirmation.

When a booking arrives, find the enquiry in Leads by reference or email. Set **Scheduling status** and **Status** to "Meeting scheduled".

## Test after setup

1. Open `/ai-project-rescue/schedule-a-call` on a phone and on a computer.
2. Book a real slot with your own address, then cancel it.
3. Check that both questions reach the calendar event and that the time zone is right.
