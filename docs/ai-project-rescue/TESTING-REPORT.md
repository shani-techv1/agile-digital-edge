# Testing report

30 December 2026. All tests ran on a local production build with a temporary MongoDB database and a local mail receiver. No real emails or enquiries were sent.

## Results

| Area | Result |
| --- | --- |
| Production build and TypeScript | Pass |
| Unit tests | 29 of 29 pass |
| Lint | 0 errors, 5 warnings in older files. Run with a temporary configuration, because `npm run lint` does not work with the installed TypeScript version |
| Crawl | 71 pages, 0 errors, 3 warnings on older pages |
| Articles | 41 checked, 0 errors |
| Layout | 13 service pages at 390 px and 820 px, plus the main pages at 1440 px. No sideways scrolling or console errors |
| Lighthouse, mobile lab test, main page | Performance 74, accessibility 100, best practices 100, SEO 100 |
| Lighthouse, mobile lab test, Lovable page | Performance 81, accessibility 100, best practices 100, SEO 100 |

Largest Contentful Paint was 3.3 to 3.6 seconds in the lab, above Google's 2.5 second target. Layout shift was 0. The rest of the site measures in the same range.

## Form

| Test | Result |
| --- | --- |
| Required answers, conditional problems and error messages | Pass |
| Back button in the form, browser Back and Forward keep the answers | Pass |
| Links and cards open the form with answers selected | Pass |
| Review, Change links and preliminary suggestion | Pass |
| Text that looks like a password or key is refused | Pass |
| Connection lost: honest error, answers kept | Pass |
| Double click sends one enquiry | Failed at first with two enquiries. Fixed and passes |
| Same enquiry sent again returns the first reference and no second lead event | Pass |
| Hidden field, too-fast submission, more than five an hour | Refused |
| No personal details in the address, browser storage or analytics | Pass |
| Call request form | Pass |
| Database down, mail working | Enquiry arrives by email |
| Database and mail both down | Visitor sees an error, no false confirmation |

## Storage and screenshots

| Test | Result |
| --- | --- |
| Enquiry saved with all fields and a reference | Pass |
| Renamed text file, SVG, more than three files or over 5 MB | Refused |
| Hidden data and photo details removed from images | Pass |
| Opening files or enquiries without signing in | 403 |
| Opening a file as signed-in staff | Pass |
| Deleting an enquiry deletes its files | Pass |
| Upload folder not set | Upload field hidden, form works |

## Booking

Tested with a sample calendar address and with none. Labels, loading on request, reference shown and no false confirmation all pass.

## Existing features

Contact, white-label and audit forms still work. The desktop and mobile menus include the new service.

## Not tested

- A real Google Calendar booking, because no link has been supplied
- Real email delivery and spam placement
- The live hosting, database and any proxy limits
- Safari, Firefox and physical phones. Tests used Chrome
- A full screen reader session. Labels, focus and announcements were checked by code and automated tests
