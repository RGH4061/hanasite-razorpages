# IR Admin V2 proposal: Add event form (21 Dec 2026)

**Not part of V1.** IT finishes and tests V1 from `docs/backend-system/export` first.
This folder is a working HTML prototype for review only. Nothing here changes the export.

- Open `index.html` in a browser (static file, no build). `index.html?edit=1` shows it
  opened from an existing event (Edit or Set date on an Events row).
- Live copy, inside the shared IR Admin mockup (tab "Add event"):
  https://rgh4061.github.io/Hana-Site-previews/ir-admin-mockup.html

## What the form does
Adds one row to the Events & Contact page, in English and Thai. Replaces the rows that are
typed into `Pages/Investors/EventsContact.cshtml` and the Thai page by hand today.

1. **Event.** Type: Analyst meeting or SET Earnings Call (OPPDAY); no other types. Results
   period (Q1, Q2, Q3, FY & Q4) and year. The type decides the page section.
2. **Title.** English and Thai typed, with the house format under each field and a "Use"
   button. Formats as on the live page:
   - Analyst meeting: `Q3/2026 financial results`, `FY2026 & Q4/2026 financial results`;
     Thai `ผลประกอบการไตรมาส 3/2569`, `ผลประกอบการประจำปี 2569 และไตรมาส 4/2569`.
   - Earnings Call: `Q3/2026 results presentation`, `FY2026 & Q4/2026 results presentation`;
     Thai `การนำเสนอผลประกอบการไตรมาส 3/2569`, `การนำเสนอผลประกอบการประจำปี 2569 และไตรมาส 4/2569`.
   Warning if the title names a different year from the period. Empty Thai title: the Thai
   page shows the English title with " (ฉบับภาษาอังกฤษ)" added automatically.
3. **Date.** "To be confirmed" (row shows TBC; listed under the year the event is normally
   held: FY & Q4 the following year) or "Confirmed" with date, start and optional end time,
   Thailand time (UTC+7). Shown as `11.15 – 12.00 hrs` / `11.15 – 12.00 น.`.
4. **Format and place.** Online, In person, or In person and streamed. Venue: Hana HQ
   Bangkok (Thai: สำนักงานใหญ่ Hana กรุงเทพฯ) or another venue typed in EN/TH.
5. **Links (optional).** Registration and live-stream links, shown only while upcoming.
6. **Publishing.** Publish now or at a set time (UTC+7). No approval step. Save as draft.

## Rules once the event has passed (automatic)
- After the end time (or 23:59 with no end time) the status changes from Upcoming to Past
  and the Upcoming Events count updates.
- Registration and live-stream links are removed.
- SET Earnings Calls show "Recording ↗" linking to SET's OPPDAY page for HANA
  (`https://www.set.or.th/en/market/product/stock/quote/hana/company-profile/oppday-company-snapshot`).
  No per-event recording field. Analyst meetings show no link.
- The page shows the last 10 years of events; older ones are hidden, not deleted.

## Events list (admin)
- Edit and Set date on a row open this form; "+ New event" opens it blank.
- An "Upcoming Events note" box (EN/TH) holds the line shown under Upcoming Events. IR types
  it; it is not generated. Empty hides it.

## Thai labels
Follow the live Thai page: "Past" stays in English, TBC is อยู่ระหว่างการยืนยัน, Recording is
รับชมย้อนหลัง. Upcoming (กำลังจะมีขึ้น), Register (ลงทะเบียน) and Watch live (รับชมสด) have no
live Thai yet and are unreviewed drafts.
