# Changelog

What changed in the Razor Pages site, newest first. Moved here from README.md on 26 Oct 2026, wording unchanged.

## Latest changes (4 Dec 2026 — IR News: SET announcement titles)

- **IR News** (`/investor-relations/news` and `/th/investor-relations/news`) — from the IR team's "List of IR Document Error 2 (4 Dec 2026)" sheets 2 and 3: the appended date is removed from five SET announcement titles on both pages. 2019: Audit Committee form (27 Dec and 11 Jun 2019), Interim Dividend Payment (10 Oct 2019). 2018: Interim Dividend Payment (10 Oct 2018), Audit Committee form (2 May 2018). Documents and links are unchanged; the 2019 list now shows two identical Audit Committee titles, as the IR team asked. Not done: 17 dated titles in other years (not reviewed by IR) and the 2019 Thai COVID-19 AGM notice moving to 2021 (tied to IT-AYT's re-upload). Sheet 1 documents are being re-uploaded by IR and are left as they are.

## Latest changes (4 Dec 2026 — IR events: 2026 dates)

- **Investor Events & Contact** (`/investor-relations/contact` and `/th/investor-relations/contact`) — the 2026 calendar from Corporate Affairs: four analyst meetings (6 Mar, 21 May, 20 Aug and 17 Nov 2026, all online) and four SET Opportunity Days (13 Mar, 28 May, 26 Aug and 25 Nov 2026). All eight are listed under Past Events, newest first. The Q2 and Q3 analyst meetings were "To be confirmed" and the 25 Nov call was still marked "Upcoming".
- **Label** — Opportunity Day sessions are labelled "SET Earnings Call (OPPDAY)" on both pages (Rupert, 4 Dec 2026).
- **Two sections** (Rupert, 4 Dec 2026, following the Corporate Affairs table) — Past Events is replaced by "Analyst Meetings 2026" (`#analyst-meetings`) and "SET Earnings Calls (OPPDAY) 2026" (`#earnings-calls`), each in date order, oldest first, with its own side menu entry. The hidden recordings note moved to the Earnings Calls section. Nothing linked to the old `#past` anchor. Thai headings: "การประชุมนักวิเคราะห์ ปี 2569" and "SET Earnings Calls (OPPDAY) ปี 2569" (draft).
- **Columns** (Rupert, 4 Dec 2026) — in both sections, time and place sit in their own columns (date | event | time | place | status) under a small header row (Date, Event, Time, Place; Thai วันที่, กิจกรรม, เวลา, สถานที่ as drafts). The weekday moves under the date. The FY2025 and Q1/2026 Earnings Calls have no place on record and show "–". On phones (≤640px) the header row hides and time and place stack under the title. Styles: `.eventlist--cols` in `investors-events-contact.css`; `thai-type.css` sizes the new cells.
- **TBC rows and no row eyebrows** (Rupert, 4 Dec 2026) — the "Analyst Meeting" / "SET Earnings Call (OPPDAY)" label above each title is removed, since the section heading says it. Each section adds FY2026 &amp; Q4/2026 and Q1/2027 rows marked "To be confirmed" (date TBC, time and place "–"). Section headings drop "2026" (now "Analyst Meetings" and "SET Earnings Calls (OPPDAY)"), the side menu counts are 6 and 6, the status column is 112px for the TBC pill, and the Upcoming Events line now points to the TBC rows (Thai line is a draft).
- **Earnings Call place** (Rupert, 4 Dec 2026) — Earnings Calls are not streamed live: every OPPDAY row, including the TBC ones, now shows "Hana Auditorium, Bangkok HQ" (Thai draft: หอประชุม Hana สำนักงานใหญ่ กรุงเทพฯ), replacing "Online webcast (SET)" and the "–" placeholders. The section has a one-line intro: held in the Hana Auditorium at the Bangkok head office, not streamed live, recordings on the SET website. Weekdays are removed from the OPPDAY dates, to match the analyst meetings. The Upcoming Events intro no longer says "Live" or puts all sessions in the auditorium (analyst meetings are online). Thai intro lines are drafts.
- **Place and recording link** (Rupert, 4 Dec 2026) — Earnings Call place shortened to "Hana HQ Bangkok" (Thai draft: สำนักงานใหญ่ Hana กรุงเทพฯ). Each past Earnings Call has a "Recording ↗" link under the place (Thai draft: รับชมย้อนหลัง ↗) to SET's HANA "Earnings Call (OPPDAY) & Company Snapshot" page, which lists every session (EN and TH pages checked 4 Dec 2026). The link comes from one `RecordingUrl` setting at the top of each events page: when the FAQ Results Presentations section returns, set it to `/investor-relations/faq#presentations` (`/th/...` on the Thai page) and the new-tab behaviour switches off by itself. Section intro shortened to "Sessions are not streamed live. Recordings of past sessions are linked below."
- **Year dividers** (Rupert, 4 Dec 2026) — each section groups its rows by calendar year of the session: "2026" above the four 2026 sessions, "2027" above the FY2026 &amp; Q4/2026 and Q1/2027 rows, since those sessions fall in 2027. The Thai page uses 2569 / 2570. Style: `.ev-year` in `investors-events-contact.css`.
- **Year above the column header; Upcoming Events line** (Rupert, 4 Dec 2026) — in both sections the first year divider now sits above the Date / Event / Time / Place header row, and the year text is 18px (was 13px). Upcoming Events loses the rule and gap between its intro and the no-dates line, which now reads "Dates for the FY2026 &amp; Q4/2026 and Q1/2027 sessions are not yet set. They will be added here when confirmed." The rule returns by itself once the list holds real events. The Thai no-dates line keeps its earlier wording (draft, still accurate).
- **Earnings Calls are streamed live** (Rupert, 4 Dec 2026, correcting the earlier "not streamed live") — sessions take place at Hana HQ Bangkok and are streamed live, with recordings afterwards. Section intro: "Sessions take place at Hana HQ Bangkok and are streamed live. Recordings of past sessions are linked below." The two TBC rows show "Live stream" under the place (new `.ev-live` style, grey, not a link); past rows keep the "Recording ↗" link. Thai drafts: intro จัดขึ้นที่สำนักงานใหญ่ Hana กรุงเทพฯ พร้อมถ่ายทอดสด สามารถรับชมบันทึกย้อนหลังได้จากลิงก์ด้านล่าง, and ถ่ายทอดสด under the place.
- **Upcoming Events** — nothing is scheduled, so the section shows one line saying the FY2026 and Q4/2026 dates will be listed when confirmed (new `.ev-none` style in `investors-events-contact.css`). The Thai line is a draft for review. The side menu counts are 0 and 8, and "Page updated" is 4 Dec 2026.

## Earlier changes (3 Dec 2026 — eight page addresses renamed)

- **Addresses now match the SEO master's URL Structure tab** (task T34; Rupert, 3 Dec 2026). Only the `@page` routes changed; the page files keep their names.
  - `/markets/consumer` → `/markets/consumer-electronics`, and its two sub-pages (`/smt-sensors`, `/wireless-charging`)
  - `/markets/automotive/automotive-pcba` → `/markets/automotive/pcba`
  - `/capabilities/pcba-box-build/cob-assembly` → `/capabilities/pcba-box-build/chip-on-board`
  - `/capabilities/rfid-smart-tags` → `/capabilities/rfid`
  - `/capabilities/dfx-jdm/jdm` → `/capabilities/dfx-jdm/joint-development-manufacturing`
  - `/capabilities/dfx-jdm/npi` → `/capabilities/dfx-jdm/new-product-introduction`
- **Updated with them** — 141 references in 51 files: header and footer (EN and TH), sidebars, hub and homepage cards, plant pages, the site map page, `Seo.cs` breadcrumb labels, `Data/thai-drafts.json` keys (the Thai pages follow at `/th/…`), `js/site-search.js`, `js/insights-hub.js`, `js/automotive-cutaway.js` and `wwwroot/llms.txt`. `js/page-refs.js` keeps each page's contact code (C06, C07, C28, C30, M05, M09–M11). Internal identifiers (`CapSlug`, sidebar group keys) and image filenames are unchanged.
- **Redirects** — a 301 from each old address, added to the Redirect Map and `Data/redirects.json` (now 93 redirects). The old Thai addresses have no redirect: they were only ever on staging and the preview.
- **HTML preview** — `publish-preview.py` keeps the five old preview filenames for the renamed Capabilities and Automotive pages, so preview links already shared still open (the Consumer Electronics pages already had their new names as filenames). The preview's own `js/site-search.js` and `js/insights-hub.js` link by filename, so the publish script's "port by hand" note needs no action for this change.
- **Checked on the local build** — the eight pages and their Thai versions return 200 with matching canonical and hreflang tags and breadcrumbs, and are in `sitemap.xml`; the old addresses are not. All 93 redirects pass (279 checks), and no internal link on the 217 sitemap pages redirects or fails.

## Earlier changes (3 Dec 2026 — redirects from the old site)

- **85 permanent (301) redirects** — the list moves out of `Program.cs` into `Data/redirects.json`, read by the new `Services/Redirects.cs` (re-read when the file changes, like the certificate register). It is generated from the rebuilt Redirect Map tab of the SEO master workbook (`5. Website Redesign/tools/redirects-to-json.py`, which refuses to write a list with a loop, a chain or a repeated row). It covers 71 old www.hanagroup.com addresses confirmed live on 3 Dec 2026 (`/Home`, `/AboutUs/*`, `/Contact*`, `/Career*`, `/Investor/*`, `/Manufacturing/*`) and 14 new-site addresses retired during the rebuild: the 12 that were in `Program.cs` before, plus `/why-hana` and `/capabilities/osat/die-attach-wire-bond`.
- **Matching** — case is ignored and so is a trailing slash. `/Career/Plant?name=ayt` (and bkk, jx, kk, lpn, ohio) matches on the `name` value too. Old query parameters (`?id=`, `?itemNo=`, `?subId=`) are dropped; tracking parameters (`utm_*`, `gclid`, `fbclid`, `msclkid`) are kept. Every redirect reaches the final page in one step.
- **`/Contact` → `/contact`** — the old Contact address differs from the new one only in case. The redirect is skipped when the address asked for is already the target, so `/contact` loads normally and `/Contact` redirects.
- **Trailing slash** — `Program.cs` now 301s any address ending in `/` to the same address without it, keeping the query (GET and HEAD only; the homepage `/` is excluded). Before, only addresses on the redirect list ignored the slash.
- **Checked on the local build** — every list entry as written, with a trailing slash and in capitals (255 checks): one 301 to the expected address, which returns 200 with its `#section` present. Edge cases (tracking parameters, unknown `?name=` values, `/th/`, static files, the 404 page, `//` addresses, POST, the Insights 302) behave as intended. No internal link on the 217 sitemap pages redirects.
- **Not covered** — old document links of the form `/File/ViewPDF?filename=/Files/…` (33 live files) need a handler on the server, not a redirect (see ISSUES.md). PHP-era addresses (`*.php`, gone since 2022) are left out on purpose.

## Earlier changes (3 Dec 2026 — Insights coming soon)

- **Insights launches as a coming-soon section** — no articles are ready for launch (Rupert, 3 Dec 2026). One switch, `SiteFlags.InsightsLive` in the new `Services/SiteFlags.cs`, is set to `false`. While it is off, `/insights` and `/th/insights` keep the hero, breadcrumb and contact band, and show an "Articles coming soon" panel with links to Capabilities, Markets and Locations in place of the featured article, updates box, filters and card grid. `js/insights-hub.js` and the Blog JSON-LD are not loaded.
- **Articles unreachable** — `Program.cs` redirects every address below `/insights/` (and `/th/insights/`) to the coming-soon page with a temporary 302, so the six commentary drafts and the automotive PCBA draft cannot be opened and nothing caches the redirect. The page files stay in `Pages/Insights/`.
- **Not indexed** — `Seo.IsNoIndex` adds `/insights`, `/th/insights` and the articles to the noindex list while the switch is off, so they carry `noindex`, have no hreflang pair and are left out of `sitemap.xml`. The Insights line is removed from `wwwroot/llms.txt`.
- **Links kept** — the header link (EN and TH, and the phone menu foot) and the `/sitemap` page entry stay and lead to the coming-soon page. No footer or homepage link pointed to Insights. Site search does not index Insights.
- **Thai** — `/th/insights` shows the panel in English until the Thai lines are translated: "Coming soon", "Articles coming soon", the paragraph, and the three link titles and descriptions.
- **To switch Insights back on** — set `InsightsLive` to `true` in `Services/SiteFlags.cs` and restart the server; re-add `- [Insights](https://www.hanagroup.com/insights): process explainers and industry commentary.` under "## Company" in `wwwroot/llms.txt`; check that `ARTICLES` in `js/insights-hub.js` and the `<noscript>` list in `Pages/Insights/Index.cshtml` hold only finished articles. The same steps are in the comments at the top of both files.
- **HTML preview** — published 3 Dec 2026 (HTML 12db8dd). A static host cannot redirect, so the publish follows the 302 and each article file under `insights/` holds the coming-soon page. When Insights is switched back on, the next publish restores the articles; the preview keeps its own `js/insights-hub.js` (`KEEP_HTML_JS` in `publish-preview.py`), which then needs porting by hand.

## Earlier changes (3 Dec 2026 — Google Tag Manager)

- **Google Tag Manager on the live site** — `Pages/Shared/_Layout.cshtml` now loads GTM container GTM-W64VWS6N, the container the old www.hanagroup.com uses, so Google Analytics history carries on after the switch. The script sits straight after the viewport meta tag and the `<noscript>` iframe straight after `<body>`, as Google specifies. Every page uses this layout, so English and Thai pages, Insights articles and the error pages are covered.
- **Live hosts only** — `Services/Analytics.cs` renders the snippet only when the request's host is www.hanagroup.com or hanagroup.com. Localhost, the HTML preview and staging.hanagroup.com do not load it, so test visits stay out of the live reports. To test tags on staging, add its host in configuration (`Analytics__Hosts__0=staging.hanagroup.com`, or an `Analytics:Hosts` list in appsettings.json); configured hosts are added to the two live hosts, and `"*"` allows any host. `Analytics:GtmContainerId` changes the container, and an empty value turns GTM off.
- **For IT** — if the live server sits behind a proxy that rewrites the Host header, the host check will not match and GTM will not load: set `Analytics:Hosts` to `"*"` there. After go-live, view the source of any page on www.hanagroup.com and check that it contains GTM-W64VWS6N.
- **Exception to the self-hosting rule** — GTM loads from googletagmanager.com, because Google serves it only from its own domain.
- **Not covered here** — the site has no cookie consent banner yet (see ISSUES.md). Tags and triggers inside the container that match old-site URLs or page elements are edited in GTM, not in this repo.

## Earlier changes (26 Nov 2026 — Contact email source tag)

- **Sales email subject carries a page reference** — new `wwwroot/js/contact-source.js`, loaded on `/contact` and `/th/contact`, appends "(Ref C26)" to the subject of the info-request@hanaus.com links when the visitor arrived from another page on the site. Codes are a section letter plus a number (H home, M Markets, C Capabilities, L Locations, A About, I Investor relations, J Careers, N Insights, S other; 00 = the hub), listed in `wwwroot/js/page-refs.js`, which `5. Website Redesign/tools/sync-page-refs.py` generates and keeps stable. Thai pages add "T" (C26T). A page with no code yet shows its address instead ("from /new/page"). Lets incoming enquiry emails be credited to the page that produced them. Reads `document.referrer` only; no cookies or storage, so no consent needed. Regional office emails and the Copy address button are unchanged. Run the sync script after adding or renaming a page.

## Earlier changes (25 Nov 2026 — Thai team's layout review)

- **Shorter Thai** — the Thai team's reply to *Thai layout review (24 Nov 2026).xlsx* is applied in `Data/thai-drafts.json`: Ayutthaya H1 (อยุธยา), opening blurb, "OSAT in Thailand" paragraphs and service cards (the fourth card, DFx & JDM Collaboration, is now translated too); the "Key capability" badge on SMT; the "Why run…" sections on COB, Box Build, DFx/DFM and JDM (one-line bullets, no added descriptions, no English in brackets); the Flip chip die attach and wire bond columns; and the first NPI stage card. The NPI Process qualification and third cards were not in the reply and are unchanged.
- **Kept in English at the team's request** — the stats bar values on Box Build and labels on DFx/DFM and JDM, the Flip chip sub-headings and its Power Packages and Chip-on-Board Assembly links, and the Proactive DFx Engineering Analysis label on NPI: their entries are removed, so the English shows.
- **Capabilities side menu in English** — `ThaiDrafts.TranslateLabels` now skips `<aside id="cap-sb">`, so the "Browse capabilities" menu shows the English names on Thai pages. Breadcrumbs, eyebrows and the Thai header's Capabilities menu are still Thai.
- **Not applied** — a fourth bullet the team wrote for JDM's first "Why" block (ความรับผิดชอบร่วมกันของทีมวิศวกรรม) has no English counterpart. Two missing spaces were corrected (Hana ให้บริการ, รองรับ Low-to-Medium).
- **Koh Kong** — new Thai from the team (`koh_kong_site.xlsx`): opening blurb (replaces the Lamphun-approved line), the "Electronics manufacturing in the Koh Kong SEZ" heading and its two paragraphs (the second is split into two Thai lines), and the "Product examples from Hana Koh Kong" heading. The header keeps 440px on desktop (453px on a 375px phone).
- **Result at 1280px** — the Ayutthaya header fits its original 440px again (483px on a 375px phone); the "Why" sections are 600–675px tall (were 990–1,230px; English 440–480px).

## Earlier changes (24 Nov 2026 — Thai text for Ayutthaya and 19 Capabilities pages)

- **Thai team's review deck applied** — `Data/thai-drafts.json` now carries the Thai from *Website HANA Translation.pptx* (mapped in `hana-thai-translation-update.md`, Thai Translation/Verification Docs) for `/th/locations/ayutthaya` and 19 Capabilities pages: 620 text pieces in the pages' `"text"` maps, plus the H1 and opening blurb of 7 pages (Ayutthaya, PCBA & box build, SMT, Box Build, DFx/DFM, JDM, NPI), which replace Thai approved in the Lamphun review. No English changed.
- **Status** — pages whose deck Thai was a picture and was typed out by eye (SMT, COB, Box Build, DFx/DFM, JDM, NPI) are `"textStatus": "draft"` until the Thai team proofreads them; the JDM H1 and blurb are draft for the same reason. The rest are approved. `/th/<route>?review=1` shows every piece matching (N of N on all 20 pages).
- **Held back** (stay English for now): the WLCSP "0.2 mm pitch" bullet (wording queried with the Thai team), the four glossary lines the team added on Wafer Probe & Final Test, nine card titles whose English is also a hero fact or table caption (SiP, Wafer processing, Flip chip, Wafer probe, Power packages, COB), and the eight hero tile values on DFx/DFM and JDM.
- **Line breaks** — rows where the team split one English paragraph, and the descriptions they added under bullets, keep a `\n` in the Thai. `ThaiDrafts.TranslateText` now writes each `\n` in a `"text"` piece as `<br>`, as the H1 and blurb already did (Rupert, 24 Nov 2026). `white-space: pre-line` would not work here: `span.th` in `thai-type.css` resets white-space. The two-line airport rows on Ayutthaya and Jiaxing look the same as before. Where the English label is bold (some NPI and SMT items), the Thai description on the second line is bold too.
- **Thai plant page header** — the plant header is a fixed-height panel (440 / 400 / 360px), and the longer Thai on `/th/locations/ayutthaya` lost the top of its H1 and the end of its intro. `css/thai-type.css` (Thai pages only) now makes the panel grow with its text, keeping those heights as a minimum, widens the text column from 460px to 600px, and extends the dark scrim to match. Ayutthaya's header is 569px tall on desktop and 721px on a 375px phone. Lamphun, Jiaxing and Koh Kong keep their heights; Ohio on phones grows from 360px to 400px. English pages are unchanged.

## Latest changes (23 Nov 2026 — Error pages, footer)

- **Error pages** — missing addresses now show a "Page not found" page (status 404 kept) with a search box pre-filled from the missing address, the main sections, the home page and the site map. Other errors show "This page could not be loaded" with Try again and Home page; outside Development every unhandled exception lands there. Addresses under /th/ get Thai text (draft lines for review; section names from the Thai header). Missing images, scripts and other files keep the plain empty 404. Files: `Pages/Error.cshtml` (/error), `Pages/NotFound.cshtml` (/404, published to the HTML preview as 404.html), `Pages/Shared/_ErrorPage.cshtml`, `Services/ErrorPages.cs`, `css/error-page.css`; wiring in `Program.cs`; both routes are noindex and out of sitemap.xml (`Services/Seo.cs`).
- **Footer** — Capabilities column has an "OSAT package finder" link under OSAT services.

## Latest changes (23 Nov 2026 — Package finder on phones)

- **Count line no longer pinned on phones** — below 861px, the line with the package count and the active filter chips (`.pf-status`) stays above the results instead of sticking under the site header. With a few filters it was about 95px tall, so together with the header and the inquiry bar it covered about 280px of a 700px screen. Desktop is unchanged.
- **Clear on the phone inquiry bar** — the "Clear" button in the inquiry bar was hidden on phones. It now sits beside "Copy email", so the whole selection can be emptied in one tap, as on desktop. Applies to the finder page and the embedded finders.
- Both changes are in `css/package-finder.css` (block dated 23 Nov 2026 at the end of the file).
- **Inquiry list on phones** — tapping the count in the phone inquiry bar ("2 packages in your inquiry") opens the list of selected packages above the bar, each with × to remove it; tapping again closes it. Phones show every selected package (desktop still shows six and "+n more"). In `js/package-finder.js` (`trayOpen`) and the second 23 Nov block in `css/package-finder.css`.

## Latest changes (4 Nov 2026 — Contact page: sales by email, RFQ page retired)

- **Contact (`/contact`)** — sales and technical inquiries now go by email to info-request@hanaus.com, and the sales contact form is removed. The page has a split hero with the email card on the right, one box holding the head office and the collapsible regional sales offices, and an Other inquiries card with Investors, Careers, Suppliers, Other and Anonymous tabs. Styles are in `css/contact-hub.css`.
- **Form validation** — `js/contact-forms.js` now checks required fields and email format before showing the thank-you message. This also applies to `/contact/anonymous`.
- **RFQ page retired** — `Pages/Contact/Rfq.cshtml` is removed and `/contact/rfq` redirects (301) to `/contact#sales`. The 30 "Request a quote" buttons on Capabilities and Locations pages now link to `/contact`. The `/sitemap` page and `llms.txt` are updated.
- **Thai Contact (`/th/contact`)** — rebuilt on the same layout. Lines from the previous Thai page are carried over; new lines are drafts for Thai review. `css/contact-hub-th.css` sets Sarabun for the new elements, and on phones the Thai tab labels wrap to two rows. `contact-forms.js` shows its error and copy messages in Thai when the page language is Thai.

## Latest changes (29 Oct 2026 — Thai draft pages for Markets, Capabilities and Locations)

- **67 Thai routes** — every Markets (30), Capabilities (31) and Locations (6) page now also answers at `/th/<route>`. Cheongju is left out (dormant).
- **How it works** — `Services/ThaiDrafts.cs` reads `Data/thai-drafts.json` and registers the `/th/` routes at startup. `_Layout.cshtml` renders the English page, then swaps in the Thai header and footer, the Thai H1 and opening blurb, the Thai `<title>` and meta description, and Thai labels in the breadcrumb, eyebrow and sidebar. The rest of each page stays English. Canonical, hreflang and the sitemap pick the new pairs up automatically.
- **Stale-text guard** — each Thai line stores the English it was translated from. If the English changes, that line shows in English until the JSON is updated. `?review=1` colours each line by status (approved, adjusted, draft, proposed, out of date).
- **Links** — on every Thai page (including the existing ones), header, body and footer links open the Thai version of a page where one exists. English pages with a Thai draft show the ไทย switch in the header.
- **Translation status at launch** — 80 lines approved by the Lamphun review (23 Oct), 22 approved lines adjusted to follow later English edits, 22 new drafts, 10 never reviewed (Locations and three Capabilities H1s).

 — Razor brought in line with the HTML site)

The HTML site is the source of truth. A page-by-page comparison of all 125 paired pages found the gaps below; each is now fixed here.

- **Retired page removed** — `Capabilities/DieAttachWireBond.cshtml` (retired from the HTML site on 21 Sep) and its sidebar link.
- **Page titles** — every `<title>` now matches the HTML wording and uses the `|` separator. The layout appends ` | Hana Microelectronics`; six Insights articles set `ViewData["FullTitle"]` because their HTML titles end differently. This also fixes 36 titles that said "Hana" twice and 9 that showed `&amp;`.
- **Thai header** — Thai pages now use `Shared/_HeaderTh.cshtml`, the translated header from the HTML Thai pages (selected when `ViewData["Lang"] == "th"`).
- **Language switch** — the seven English IR pages and the Privacy Policy now link to their Thai versions.
- **Copy** — capability sidebar CTA and the "Power Packages (SiC & GaN)" label; search page heading "Six plants. Four countries."; Thai Careers figures (7,500 staff, 45+ years), a Thai spelling fix and the section labels the HTML removed on six Thai pages.
- **Missing scripts and styles** — story photo lightbox (Careers, Stories, Thai Stories), JSON-LD on the Insights hub and the Automotive PCBA article, the TOC scroll script on the seven articles, Privacy Policy heading/table styles and the Thai tab switcher.
- **Assets** — Lucide is self-hosted (`js/vendor/lucide.min.js`, v0.460.0) in place of `unpkg.com/lucide@latest`; the Sarabun `@font-face` rules no longer point at WOFF2 files that do not exist.

Kept on purpose: the meta descriptions (71 HTML pages have none), the Thai ESG "Hana" spelling, and the Thai Leadership link to the Thai governance page.

Later the same day: `investors-mobile.css` and `capabilities-mobile.css` were removed, and `locations-mobile.css` now matches the HTML site and loads only on the five plant pages. The page CSS covers what they did; every affected page fits a 375px screen.

## Latest changes (16 Oct 2026 — full sync from the HTML site)

The HTML site (`exports/site-html/`) is now the source of truth. Every English page was re-synced from it.

- **Page content** — the content of all 102 paired pages comes from the HTML `<main>` content. Links point to Razor routes, image paths to `/images/…`, and `@` is escaped as `@@`. Each page keeps its `@page` line, ViewData values, `@section Head` and the `_CapabilitySidebar` partial. The homepage and the market pages are now static markup: they no longer use the `_Homepage_*` partials or C# arrays (those arrays are still declared but unused).
- **New page** — `Markets/IndustrialIotPowerModules.cshtml` (`/markets/industrial-iot/power-modules`).
- **Assets** — 22 images were missing from `wwwroot/images/` and have been copied in. CSS re-synced: `site.css`, `about.css`, `investors*.css`, `homepage-mobile.css`, `locations-mobile.css`, plus `_components.css` (the Razor woff2 font chain is kept). JS re-synced: `mobile-nav.js`, `careers.js`, `insights-hub.js`, `investors-structure-diagram.js`, `market-sidebar.js`, `automotive.css`/`automotive.js` (the Automotive pages now use the HTML markup, so they take the HTML scripts and styles). Page-specific scripts and stylesheets were added to each page's `Scripts`/`Head` section.
- **Header** — search placeholder, mega-menu blurbs, and the Package Finder link under OSAT.
- **Left out on purpose** — the React/Babel tweak panels on Package Design, Optical Sensors and Jiaxing (design tools only), the static-site `lang-pref.js` and `search-shell.js` shell, and the Razor-specific route maps in `site-search.js`, `package-finder.js` and `search/data.js`. Thai pages and the Insights articles are Razor-only and unchanged.
- **Not yet built** — this sync has not been run through `dotnet build`. Run it once before deploying.

## Earlier changes (21 Sep 2026 — real IR documents replace the placeholder rows)

The five IR document pages listed invented placeholder rows from the wireframe. They now
carry the 349 documents that actually exist, from *IR document mapping (21 Sep 2026) v6.xlsx*,
every ID verified against the live site. Both `Pages/Investors/` and `Pages/ThaiPages/Investors/` are updated.
Full notes: `notes/IR document lists — real documents (21 Sep 2026).md`.

- **Row format** — each row is `<a href="/File/ViewDoc/6074" data-doc-id="6074" target="_blank">`.
  The attribute repeats the ID in the URL so the hard-coded link can be swapped for a database
  query without rebuilding the markup. Keep it on every row. Thai pages carry the Thai label
  and the Thai link; the two languages often have different IDs.
- **Counts** — Investor News 301 (SET announcements 155, press releases 51, financial
  information 95), Annual Reports 15, Governance 28, Sustainability 2, Group Structure &
  Shareholders 2.
- **Investor News** — year selector rebuilt to 2026–2016 with real per-year counts. The
  Investor Presentation and Financial Highlights rows are gone (no such documents exist) and
  the Financial Information intro no longer mentions them, in both languages.
- **Annual Reports** — one list of 15 under `#annual-report`; the `#56-1-report` section and
  its sidebar entry are removed. 2021 onward is the 56-1 One Report, which replaced the
  separate annual report and Form 56-1. Cover images were carried across by year.
- **Governance** — the "Show 6 earlier documents" archive expander is gone; all 18 policies
  sit in one list. The Anti-Corruption Policy and Brochure appear under Anti-corruption only,
  so Corporate governance policies has 18 rows, not 20.
- **Group Structure** — the section had only the org chart; a document table was added below
  it, built to match `#major-shareholders`.
- **Date columns removed** from every document table on these pages.
- **Year-switching script restored** on the news pages — it had been lost in export, and the
  year buttons did nothing. Eleven years now depend on it.

Known gaps: six documents
are broken live and both languages point at the working file until they are restored; 62
documents show the same link in both languages because only one was filed.

## Earlier changes (14 Sep 2026 — package finder and site search wired for Razor)

The finder and the search surfaces were written for the static export and copied across
unchanged, so they linked to flat `.html` files and looked for data no Razor page loaded.
Fixed at source (details in `ISSUES.md`):

- `_Layout.cshtml` loads `js/search/packages.js` before `search/engine.js`, so
  `window.HS_PACKAGES` exists site-wide — the finder renders, and the package card works
  in the header dropdown, the mobile menu and on `/search`. It is ~35 KB on every page; if
  that matters, load it on first keystroke instead, but keep it ahead of `engine.js`, which
  reads it once at load. The finder pages must not load it a second time.
- `js/site-search.js` — `FILE`/`href()` replaced by a `ROUTE` map of the 32 index addresses
  whose Razor route differs, plus a trailing-slash-dropping fallback that keeps `#anchors`.
  **The map is generated from the `@page` directives under `Pages/`** — regenerate it when a
  route is renamed instead of hand-patching links. No `.html` anywhere in the file.
- `js/search/data.js` — 11 entries for pages that don't exist removed; the index is 93 pages.
- `js/package-finder.js` — `OWN` map points at Razor routes; clear-mold rows resolve to
  `/capabilities/osat/optical-packaging`; the CTA goes to `/contact`.
- `Capabilities/QfnDfnLga.cshtml` and `Capabilities/UltraSmallPackages.cshtml` regained the
  embedded "Package reference · live" section they were missing.

Fixed in the same pass, same class of bug (index addresses used as links): the new
`Capabilities/DieAttachWireBond.cshtml` (the sidebar linked it on every capability page but
it had never been exported), the plant pages' "Explore" lists, the two Markets hub tiles,
and `/about/why-hana` on the homepage band. `Locations/Index.cshtml` now carries an explicit
`@@page "/locations"`. Removed: `wwwroot/js/search-shell.js` and the `preview-*.html` files.

Anything added to a Razor page must escape `@` as `@@` in inline `<style>` (`@@media`,
`@@supports`) and in visible text, or the build fails.

## Earlier changes (14 Sep 2026 — brought level with the static export)

The static export had drifted ahead of this project. Ported in:

- **New `Pages/Search.cshtml`** (`/search`) — the search results page. The search JS and CSS
  were already deployed in `wwwroot/`; there was no page.
- **New `Pages/Capabilities/PackageFinder.cshtml`** (`/capabilities/osat/package-finder`) —
  the 117-row package finder. Added `wwwroot/js/package-finder.js`,
  `wwwroot/js/search/packages.js` and `wwwroot/css/package-finder.css`.
- **Seven new Thai IR pages** under `Pages/ThaiPages/Investors/` — Annual, EventsContact,
  Sustainability, Faq, Governance, News, Structure (`/th/investor-relations/*`), each with
  canonical + hreflang and `ViewData["Lang"] = "th"`. Thai now covers the eight IR pages and
  the privacy policy, matching the static export.
- **Six pages repaired** — Legal (privacy / terms / cookies), Insights (hub + article) and the
  Thai privacy policy each contained a full second HTML document (`<html>`, `<head>`, its own
  header and footer) inside the layout, so they rendered doubled chrome. Rebuilt as
  content-only pages using `ViewData` and `@@section Head`.
- **Assets synced** from the static export: `site.css` (was missing the `_mobile.css` import,
  so the whole mobile pass was absent), `_mobile.css`, `locations-mobile.css`, `search.css`,
  `market-page.css`, `site-search.js`, `search-shell.js`, `search/data.js`, `search/engine.js`.
- **Shared chrome** — footer Why Hana / Sustainability / Investor news links wired; Markets nav
  label converted to a menu trigger (no markets hub page exists); Insights links removed
  sitewide while the section is held back; sitemap page rebuilt with all ten market hubs, their
  24 sub-market pages and a Legal section.

**Still drifting, flagged not fixed** — `_components.css`, `about.css`, `automotive.css`,
`contact-forms.css`, `homepage-mobile.css`, `investors*.css`, `automotive.js`,
`contact-forms.js` and `investors-structure-diagram.js` differ between this project and the
static export, in both directions. They need a file-by-file diff, not a blind copy.

**Thai page titles are English** in `ThaiPages/Investors/*` (carried over from the static
export, e.g. "Group Structure & Shareholders"). Thai titles need to come from Corporate Affairs.

## Earlier changes (13 Aug 2026 — Korea detached)
Korea / Cheongju is unlinked site-wide: mega-menu Korea column, homepage location
card and Place schema, locations hub plant card, world-map marker and map data,
sitemap entry (locations branch now 5 pages), search index and search-shell header.
Footprint copy now reads "four countries" and omits Korea from the country lists.

**Kept, but unlinked** — Pages/Locations/Cheongju.cshtml is untouched and can be re-linked as-is if the
direction reverses. Nothing else references it.

**Left in place on purpose** — About / History milestone "Power Master
Semiconductor, in Korea", the PMS Korea commentary on the IR FAQ, and the Korea
entity in the IR group-structure diagram (corporate record, not location marketing).

## Sync — 30 Jul 2026 (parity sweep against exports/site-html)
- **New page** — `Markets/DataCenters.cshtml` (`/markets/data-centers`). The route was already
  linked from the header mega-menu, footer and homepage tile but had no page behind it.
- **Industrial & IoT re-exported** — hub + all four spokes re-synced to the current static HTML
  (section headings and copy had drifted; the hub's C# data arrays are replaced by the exported
  markup). Spoke pages carry the `.mk-caplinks .pending` styles from the HTML head.
- **IR events & contact** — closing CTA now "FAQ & Presentations" + "Contact Hana" (both primary);
  the `mailto:` "Email IR" button is gone, matching the HTML.
- **About / Quality** — the Impinj-NXP and ARC cert cards now use the partner logos
  (`wwwroot/images/partners/*.png`) instead of text codes.
- **Investors hub** — feature-banner label back to "Investor news"; **Capabilities hub** regained
  its closing "Tell us what you're building" band; **Sitemap** rebuilt (adds the four Industrial
  & IoT spokes).
- **CSS re-synced** from `site-html/css` (11 files, incl. `market-page.css`, `investors*.css`,
  `about*.css`, `careers-job-post.css`, `_components.css` — the razor-only `.hana-cap-icon` rule
  is preserved).
- *Left divergent on purpose:* `automotive.css` / `automotive.js` (Razor build has the extra
  collapsible spoke-sidebar), the Automotive FAQ blocks (Razor renders them from a C# array),
  `careers-stories.js` and `hana-backgrounds.js` (Razor copies are ahead of the static export),
  and the homepage, which is composed from `_Homepage_*` partials.

## Sync — 27 Jul 2026 (parity with exports/site-html)
- **New pages** — `Insights/Index`, `Insights/AutomotivePcbaAssembly`, `Legal/PrivacyPolicy`,
  `Legal/TermsOfUse`, `Legal/CookiePolicy` (+ `wwwroot/css/insights.css`); footer legal links
  now resolve. Utility bar is **Careers + Insights** (News removed).
- **17 new sub-capability pages** under `Pages/Capabilities/` — OSAT (5), Microelectronic
  Assembly (4), DFx & JDM (3), Automation (3), RFID & Smart Tags (2). Routes follow
  `/capabilities/{group}/{slug}`.
- **Six capability hub pages rebuilt** — nested inset blue "choose a detailed capability"
  panel, every card links through, "Page in progress" badges and closing CTA removed.
- **CTA labels synced** — sub-capability BOM band "Start a program"; capability closing CTA
  a single "Work with us"; sidebar nudge "Work with us"; automotive hub + five sub-markets
  "Start a program" / "Work with us". Contact and RFQ pages keep "Request a quote".
- **Nav fixed** — mega-menu sub-capability routes were stubs (`/osat/sip`, `/automation/mes`…)
  and now point at the real pages; `_CapabilitySidebar` group key for Microelectronic
  Assembly corrected to `microelectronic-assembly`; "Box Build" → "Box Build Assembly";
  Overview no longer highlighted on hub pages.

## Fix — 25 Jun 2026 (Automotive hub re-synced to prototype)
- **Markets / Automotive hub** (`Markets/Automotive.cshtml`) re-synced to the current "Hana Automotive Hub" prototype: the hero now uses the dotted-**globe** background (`data-hana-bg="globe" data-variant="light"`), the cutaway is the interactive **side-by-side** stage + legend (15 numbered markers with hover tips, "Parts we produce" legend of the 5 components), and the hero copy matches the prototype ("Markets we serve" / "…manufacturing service" / "Explore automotive components" · "Start a conversation"). The earlier plain-image hero variant has been removed. `preview-automotive.html` and the static `site-html/markets-automotive.html` are now exact copies of the prototype.

## Re-export — 25 Jun 2026 (changes since the 23 Jun export)
- **Header.** `_Header.cshtml` re-synced to the live homepage chrome: switched the logo to the trimmed PNG lockup (`~/images/hana-logo-full-trimmed.webp`, 200×65, also in `_Footer`), simplified the **About** mega-menu to two columns (Company · Connect), and synced menu copy (Markets blurbs, Automation → "Manufacturing Traceability", DFx/JDM/NPI labels, "Investor FAQ & Knowledge Hub").
- **Capabilities hub redesign.** `Capabilities/Index.cshtml` replaced the card grid with the new **radial diagram** hero — a dark globe-backed section with the six capability nodes arranged around the Hana mark (vanilla JS positions nodes + draws connector lines, re-renders on resize). The six parent-capability hubs and their sub-cards were already in sync.
- **Markets / Automotive — all five sub-markets now live.** The hub (`Markets/Automotive.cshtml`) cards link through to live spokes (no more "Soon"). Added the four remaining lite-spoke pages alongside Power Modules:
  - `Markets/AutomotiveSensorAssembly.cshtml` (`/markets/automotive/sensor-assembly`) — with the interactive vehicle-cutaway hero + sensor legend.
  - `Markets/AutomotiveLedLighting.cshtml` (`/markets/automotive/led-lighting`).
  - `Markets/AutomotiveRfidTireTags.cshtml` (`/markets/automotive/rfid-tire-tags`).
  - `Markets/AutomotivePcba.cshtml` (`/markets/automotive/automotive-pcba`).
  - `Markets/AutomotivePowerModules.cshtml` rebuilt to the current lite-spoke template (simplified capability cross-link block, dark "Where we build it" band, all-five-live sidebar, 3-item FAQ).
  Each spoke carries self-referencing SEO + `FAQPage` JSON-LD and cross-links to the capability that executes the work. Sitemap Markets section now lists all five.
- **Investor Relations.** Verified all eight IR pages against the current prototypes (in sync); corrected the hub feature-banner label to "Investor Financial News".

## Re-export — 23 Jun 2026 (changes since the prior export)
- **New — Markets / Automotive.** `Pages/Markets/Automotive.cshtml` (`/markets/automotive`, Direction A: editorial cutaway hero + interactive component markers, the automotive advantage grid, sub-market cards, plants band, FAQ, CTA) and `Pages/Markets/AutomotivePowerModules.cshtml` (`/markets/automotive/power-modules` — the worked "lite spoke", with sidebar, capability cross-link, and `FAQPage` JSON-LD). The other four sub-markets are anchors until they have real content. CSS: `wwwroot/css/automotive.css`; interactions: `wwwroot/js/automotive.js`. Header mega-menu + footer Markets → Automotive now resolve. Sitemap gains a Markets section.
- **Fixed — Locations world map.** `wwwroot/js/locations-map.js` now nests the map image inside the SVG (`viewBox 0 0 1000 310`, `preserveAspectRatio="xMidYMid slice"`, `940/352` wrapper) so the empty bottom band is cropped — matching the prototype.
- **Fixed — IR hero backgrounds.** The IR pages had the `#hero-topo` / `#enquiries-topo` / `#stock-chart` canvases but no script to paint them. Added `wwwroot/js/investors-bg.js` (three self-guarding routines) and referenced it from all 8 IR pages via `@@section Scripts`.
- **Header / footer.** Header now carries a single **Contact** CTA (the redundant "Talk to engineering" button removed); footer Investors column gains **FAQ & Knowledge Hub**.
- *Note:* the Capabilities hub was reviewed and left unchanged — no specific fix was identified for it in this pass.

**Done and verified**
- Project shell — `_Layout`, `_ViewStart`, `_ViewImports`, `Program.cs`, `HanaSite.csproj`, full `wwwroot` (css/fonts/images/js).
- **Homepage** (`Index.cshtml`) — carried over from the prior homepage export, now hosted by the shared layout.
- **Locations — complete**: hub (`/locations`) with the interactive world map, plus all six plant pages (Ayutthaya, Lamphun, Jiaxing, Koh Kong, Ohio, Cheongju).
- **Capabilities — complete**: overview (`/capabilities`), all six parent-capability hubs (`/capabilities/pcba-box-build`, `/osat`, `/microelectronic-assembly`, `/rfid-smart-tags`, `/automation`, `/dfx-jdm`), and the five worked sub-capability detail pages (SMT assembly, COB assembly, box build, chip-on-flex under PCBA; flip chip under OSAT). Sub-capabilities without authored content show a “Page in progress” card, exactly as the prototype did.
- **About — complete**: Why Hana (`/about`), Leadership (`/about/leadership`), Our heritage (`/about/history`, with the interactive decade timeline), Quality & awards (`/about/quality`). Each page's bespoke CSS is externalized to `wwwroot/css/about*.css`.
- **Contact — complete**: Contact (`/contact`, general enquiry form + sales-offices accordion, with a link to the Anonymous Communication Form), Plant RFQ (`/contact/rfq`), and Anonymous Communication Form (`/contact/anonymous`). Forms are native HTML with a small vanilla helper (`~/js/contact-forms.js`) for the chip multiselects, reCAPTCHA gate and file list; submit currently shows the success panel client-side — wire an `OnPost` handler (or `fetch`) for the backend.
- **Careers — complete**: landing (`/careers`, with job filters, life-at-Hana location tabs + image carousels, and the topographic canvas band), open role (`/careers/job-post`), apply (`/careers/apply`, with CV upload), stories (`/careers/stories`, filterable), and data consent (`/careers/consent`). Per-page CSS in `wwwroot/css/careers*.css`; interactions in `wwwroot/js/careers*.js`.
- **Investor Relations — complete**: hub (`/investor-relations`) plus News, Annual Report (`/annual`), Governance, Group Structure & Shareholders (`/structure`), Investor FAQ, Investor Events & Contact (`/contact`), and Sustainability (`/esg`). Page CSS in `wwwroot/css/investors*.css`; hero canvas backgrounds run inline.
- **Sitemap — complete** (`/sitemap`): a static, route-accurate index of every page, rebuilt to use the shared chrome.

**The full site is now converted.** Every page in the marketing site exists as a plain `.cshtml` under `Pages/` with matching assets under `wwwroot/`. There are no `.jsx` files, no React/Babel runtime, and no build step anywhere in this project.

---
