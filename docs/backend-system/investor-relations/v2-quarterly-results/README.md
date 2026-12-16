# IR Admin V2 proposal: quarterly results (15–16 Dec 2026)

**Not part of V1.** IT finishes and tests V1 from `docs/backend-system/export` first.
This folder is a working HTML prototype of a later improvement, for review only.
Nothing here changes the export.

- Open `index.html` in a browser (static file, no build). It loads a Q4/2026 example;
  `index.html?draft=1` shows it opened from a saved draft.
- Live copy, inside the shared IR Admin mockup (tab "Add quarterly results"):
  https://rgh4061.github.io/Hana-Site-previews/ir-admin-mockup.html

## What the screen does
One form per quarterly results release. It creates the News items for the press release,
financial statements and MD&A in English and Thai.

1. **Period.** IR picks quarter, year and release date. The year the items are filed under
   is the period's year (Q4/2026 released Feb 2027 is filed under 2026).
2. **Documents.** Three standard rows (press release, financial statements, MD&A) with an
   English and a Thai title and file each. IR uploads each file on its own row; the system
   does not match files by name.
   - Titles are typed. The house format is shown under each field with a "Use" button.
   - Warning if a title names a different year from the period.
   - If the Thai file is missing, the Thai page shows the English file with
     " (ฉบับภาษาอังกฤษ)" added automatically.
   - "+ Add more documents" adds extra rows (name, section, EN/TH title and file).
   - For Q4, buttons offer the full-year press release and full-year MD&A, and the
     statements row uses "Financial Statements - FY{year}".
3. **Preview** of the English and Thai News pages, with the year count change.
4. **Publishing.** IR enters the go-live date and time (no default). All items go live
   together. Scheduling is blocked if the quarter is already published, with a link to
   the existing items.
5. **Confirmation** after scheduling lists each item, its section and its file IDs
   (IDs come from the database).

## News list behaviour
- Each document is stored as its own News item.
- A **draft** set shows as one row, "Q4/2026 results · N items · Draft". Continue reopens
  this form headed "Q4/2026 results · Draft". Nothing goes live until the set is scheduled.
- Once scheduled or live, the set splits into its individual rows, each tagged with its
  release ("Q1/2026 results"). Editing a row changes only that item.
- A row whose Thai page shows the English file carries a "Thai file to follow" flag
  until the Thai file is added.
