# Analytics events

Events go to GA4 when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. Only the parameters on the approved list in `lib/analytics.js` can be sent. Names, emails, descriptions, links, countries and file names never are.

| Event | When it is sent |
| --- | --- |
| `project_rescue_page_view` | The main page or a supporting page opens |
| `project_rescue_cta_click` | A link to the service or form is used, with `cta_location` |
| `problem_form_started` | First answer or first Continue |
| `project_category_selected` | A project type is chosen |
| `ai_tool_selected` | A tool is ticked. Sends the tool group |
| `problem_category_selected` | A problem is ticked |
| `problem_form_step_completed` | A step is passed, with `form_step` |
| `problem_form_abandoned` | The visitor leaves after starting, once per visit to the form |
| `problem_form_submitted` | The server confirmed a new enquiry |
| `consultation_booking_started` | The calendar was opened |
| `callback_requested` | The server confirmed a call request |
| `generate_lead` | Once for each new enquiry. Repeated enquiries are not counted |

`generate_lead` and `contact_form_success` are shared with the other forms. For this service, `form_type` is `project_rescue`.

`consultation_booking_confirmed` is **not sent**. Google Calendar does not report a completed booking to the website, so a number here would be a guess. Count bookings in the calendar or by the "Meeting scheduled" status.

## Parameters

`project_category`, `tool_category`, `problem_category`, `requested_help`, `form_step`, `enquiry_method` (`problem_form`, `calendar` or `callback`), `cta_location`, `landing_page`, `landing_page_category`.

## Set up in GA4

1. Mark `generate_lead` as a key event. Do not mark `problem_form_submitted` as well, or enquiries count twice.
2. Register the parameters above as event-scoped custom dimensions.
3. Build a funnel: page view, form started, steps 1 to 5, submitted.

The site has no cookie consent banner. If you need consent in the countries you serve, it must cover GA4 and Microsoft Clarity. Clarity records sessions, so check that form text is masked in its settings.
