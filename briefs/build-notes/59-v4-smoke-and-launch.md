# Build Note 59: V4 Unit 13, Smoke Pass, Paperwork and Launch

**Date:** 2026-12-10
**Brief:** `V4-Sprint\brief-v4-13-smoke-and-launch.md` (project folder), read after `brief-v4-00-sprint-rules.md`
**Branch:** `v4/13-launch`, off `sprint/v4` @ `e6063cb` (units 01 to 12 merged, PR #55 to #66)
**Decision rows:** **#98** (two smoke-pass fixes, Nate's call). Next free: **#99** and note **60**.
**Owner (review):** Nate

---

## Pre-flight

- **Start conditions, both met:** units 01 to 12 are merged into `sprint/v4` (`e6063cb`, PR #66), and Nate redeployed the lead Apps Script: the `/exec` URL returns `"version": "2026-12-10 V4 upsert, Asked For per guide (#83, #94)"` (Nate, at the unit's start).
- Clean tree on `sprint/v4`; `v4/13-launch` cut from it.
- Read: brief 00, brief 13, the runbook, the sprint plan, the mock-ups' README, and the DRAFT, call and "For Nate" sections of build notes 47 to 58.

## The preview, and three calls made before the lead tests

**The sprint preview cannot reach the Sheet.** Vercel's env list for the `nextsketch` project (read through the Vercel connector, names and targets only, no values):

| Var | Target |
|---|---|
| `LEADS_SHEET_WEBHOOK_URL`, `RESEND_API_KEY`, `NOTIFY_EMAIL`, `ASANA_ACCESS_TOKEN` | **Production only** |
| `NEXT_PUBLIC_APOLLO_APP_ID` | Production and Preview |
| `ASANA_PROJECT_ID`, `LEAD_FROM_EMAIL` | **not set anywhere** |

So a lead sent on the preview would show the failure screen and write nothing. The runbook said these vars were set for "Production and Preview"; that was out of date (fixed in the sweep). The brief says to stop and tell Nate, which I did. **Nate's answers (2026-12-10):**

1. **The lead tests run on production after the launch merge**, not on the preview. (A deviation from the brief's outcome 3, on Nate's call.)
2. **Test address: `hello@nextsketch.com`.** Until `LEAD_FROM_EMAIL` is set on a verified domain, Resend's test sender delivers only to the Resend account's own address.
3. **A 23-hour Vercel share link** for the sprint deployment (`nextsketch-gm8cnegsw…`, `e6063cb`), so a headless browser could check the preview itself. Created 2026-12-10, expires 2026-12-11 17:49. The token stays out of the repo.

To prove the lead pipeline before launch anyway, I ran a full local rehearsal (outcome 3, below) against the repo's real Apps Script. It is a rehearsal, not the brief's preview test: the real Sheet and Resend are checked on production after the merge.

## What was checked, and how

All checks ran in headless Chrome over CDP against a production build of the branch (`next start`, :3100), with `main` built beside it from `git archive` (:3102) for the weight comparison. Scripts live in the session scratchpad, never the repo.

### 1. Every page at 360, 768, 1280 and 1920, against the mock-ups

- **Captured:** Home, `/pricing`, the three step pages, `/guides`, each guide page (gated, and Keeping AI in Check signed up), the 404, the call form (from a general button, its end, and from "Plan your tool"), the pop-up and its strip: **69 captures** in `.claude/v4-13-shots/` (gitignored), after the fixes below.
- **Compared** side by side with `Mockups\screens\full` at 1280 against the boards' 1440 (Home, Pricing, the three steps, Guides, the guide page, the call form), and the phone width (360) page by page. Every page follows its board's order and copy. The differences are the recorded calls: the trust strip at the foot of the hero, the phases as the live accordion (build-note 52), the hero's audience line (call O6), real guides in place of "Guide title" cards with Keeping AI in Check in the big card (build-note 55), the form's "Book a 20-minute call" and its line (unit 03, #84), and the price line on the step pages (DRAFT, #89).
- **Overflow:** no page at any width scrolls sideways, and no element pokes past the viewport outside a clipping parent (44 page and width pairs).
- **Accessibility, every page:** one `h1`, no heading skips, no duplicate ids, every image has `alt`, every input a label, one `main`, `lang="en"`, and a visible focus ring on the first 40 tab stops (the step cards' name links show focus on the whole card, #70's pattern, as on `main`). The one note: the 404 carries Home's title, as it does on `main`.

### 2. Every button works

Every `mailto` anchor on every page was clicked and the form's picked step read back. **40 of 40:** each "Start with Step 1", "Plan your tool" and "Scope your system" (Home, `/pricing`, its step page) opens the form with its step; each "Book a 20-minute call" (Home's hero and close, the three step pages, `/guides`, the three guide pages) opens it with none; the guide pages' `hello@nextsketch.com` is a plain email link. Every internal link answers 200 and every `#anchor` exists on its page (`/#what-we-do`, `/#faq` and the rest); the PDFs answer 200.

### 3. Leads land, end to end (local rehearsal; production after launch)

A production build wired to a local recorder (`LEADS_SHEET_WEBHOOK_URL` → the repo's real `scripts/inbound-leads.gs` running on an in-memory sheet; `RESEND_BASE_URL` → recorded emails), driven in a real browser, each "private window" a fresh browser. **31 of 31:**

- **The form:** from the hero, nothing picked → "Pick a step, or Not sure yet."; then a full send → "Got it. Your request is in."; **one row** (`call`, `[Call request]`, Step 1, the company, the note, Asked For `call`); **one** call email asking for times; Nate's `[Call request] Robin Test, Step 1 · AI Strategy & Setup`.
- **A repeat email** (other capitals, from "Plan your tool"): **no second row** (the row takes Step 2, the new company, the new note under the old one with its date), an alert ending "(again)", **no second visitor email**.
- **Not sure yet:** one new row reading "Not sure yet"; the email says we'll help pick the step.
- **The Guides page card** (same person): the PDF downloads, no new row, Asked For `call, guide:small-business-guide-to-keeping-ai-in-check`, one guide email linking that guide, the `[Guide lead]` alert saying they were already in the Sheet; again in a private window: no guide email, alert "(again)".
- **A guide page's box** (Growing Your AI, same person): locked, then opened right there, nothing downloads; Asked For lists both guides; its own guide email; the alert names the guide taken before.
- **The pop-up** (a new person, Home): it offers Keeping AI in Check; one guide row, the PDF, one guide email; after sign-up no card and no strip.
- **Forced failure:** the webhook answering 500 → the call form's fallback ("That didn't go through. Your answers are safe.", the answers on screen, the mailto "Call request: my answers" carrying them) and the guide form's ("That didn't go through. Try again, or email hello@nextsketch.com and we'll send it over."); nothing written or sent. The network cut off (CDP `Fetch.failRequest`) → the same fallback.

The two emails as sent (the step's caption and the guide's link vary):

```
Hi Robin,

Thanks for asking for a 20-minute call. We'll start the call with Step 1 · AI Strategy & Setup.

Reply to this email with a few times that work and we'll set it up.

Nate, NextSketch
```

```
Hi Robin, here's your copy of The Small Business Guide to Keeping AI in Check: Download the guide (<site>/guides/small-business-guide-to-keeping-ai-in-check.pdf).

Start with the six questions near the end. Answer them with whoever does the job today, before your first agent goes in.

Want help with the rest? Just reply to this email.

Nate, NextSketch
```

### 4. Old links land

- **Locally and on the preview** (curl with the share link's cookie): `/services/agentic-system` and `/services/product` answer **308** to `/services/agentic-systems`; `?utm_source=x` is carried over; a trailing slash is normalised first. `/no-such-page` answers 404.
- **In a browser, with old anchors** (`#email-triage`, `#weekly-reporting`, `#quoting-and-intake`, `#document-and-data-entry`, `#new-product`, `#product-completion`, `#product-support`, `#levels-heading`, `#process`, `#faq`): **22 of 22** land on Step 3 ("Agentic Systems: AI Agents Built Into Your Work | NextSketch") at the top, the fragment kept and matching nothing there.

### 5. The copy holds up

Every text node, every `alt`, `aria-label`, `title` and `placeholder`, the page title and the search tags of every page (plus the form, the pop-up, the strip and both fallbacks through the rehearsal):

- **No em or en dash** in any rendered string or email. In `src/` the only ones left are server log lines and form copy no page imports (the #65 questions in `modal.ts`).
- **No banned term** (`npm run banned-terms`, clean).
- **$2,998 shows only as Step 2's price:** Home's Step 2 card, `/pricing`'s Step 2 tier and Step 2's own price line.
- **No placeholder** ("Guide title", headshot stand-ins, grey "stays as it is" labels, brackets, `{{ }}`).
- **Nothing promises a booking calendar.** Every "calendar" on the site is a client's own calendar (the step pages' examples and the guides' text). The form's heading keeps the board's "pick a time" next to "Next we email you to set a time." (build-note 49's call).
- **No "Agentic System Integration", "AI Product Development" or level wording** anywhere rendered. "Start a conversation" appears only inside the guides' own words (their PDFs' closing line), and "new product" only in Step 3's board copy.

### 6. Nothing live reads the old offer data or the level tokens

The import graph traced from every entry point (`src/app/**` pages, layout, not-found, the route and `globals.css`): **95 live files, 15 dormant**: `fit-section`, `hero-section`, `level-mark`, `levels-band`, `placeholder`, `reveal`, `service-block-visual`, `sketch-accent`, `testimonials-section`, `work-rail`, `work-section`, `levels.ts`, `service-pages.ts`, `work.ts`, `motion.ts`. The two live importers of `services.ts` take only V4 copy (the section's eyebrow, headline, intro, and the waitlist band); no live file reads `SERVICES`, `PRICES`, `SERVICE_NEED` or `SERVICE_PAGE_HREF`; every live `OfferTab` passes a `step`. `globals.css` has no level token (only a comment recording their retirement). **The dormant files still compile** (`npm run typecheck` and `npm run lint` cover all of `src/`).

### 7. Page weights against `main`

Bytes over the wire, cache off, 1280 wide, pop-up shut:

| Route | `main` first load | V4 first load | `main` scrolled to the end | V4 scrolled to the end |
|---|---|---|---|---|
| `/` | 5,716 KB | 5,975 KB | 26,848 KB | 39,156 KB |
| `/pricing` | 428 KB | 438 KB | 428 KB | 438 KB |
| `/services/agentic-system` on `main`, Step 3 on V4 | 457 KB | 447 KB | same | same |
| `/services/product` on `main`, Step 2 (`/services/internal-tool`) on V4 | 451 KB | 447 KB | same | same |
| Step 1, `/guides`, a guide page, the 404 | (new) | 446, 482, 460, 378 KB | | 446, 482, 558, 378 KB |

- **Home is heavier, and only because of Caroline's and Devin's files:** their posters (63 and 62 KB) load with the page; their clips (7.5 and 4.2 MB) load once About is on screen. JavaScript is 15 KB more (What we do and the guide pieces); the rest of the first-load gap is the hero video buffering a little further in the same 2.5 seconds (the same file). CSS is 79 KB less.
- `/pricing` is 10 KB heavier (4 KB JavaScript, small HTML and a 3 KB request the V4 pages share); every step page is lighter than the old service routes.
- **Nate's call: launch as is**; owner exports of the five team clips near 960×960 can drop in at the same paths after launch (on the decision log's "Still open").

## Fixes (each on Nate's call, decision row #98)

1. **The call form's intro on a general button.** The board's intro ends "The step you clicked is already picked.", which showed even when a "Book a 20-minute call" button opened the form with no step. Now that sentence shows only when the form opened with a step (`MODAL_CALL.body` + `MODAL_CALL.bodyStepPicked`, in `qualification-modal.tsx` on `initialStep`). The board's words, unchanged; no new copy. Checked from six openers (8 of 8 with the motion check below).
2. **What we do's motion over the 200ms ceiling.** A row's region opened over 350ms and its colours changed over 250ms (unit 07 recorded both; the binding contract in `04-ux-spec.md` §Motion, #47, caps every transition at 200ms). All four now run in 200ms (`what-we-do-section.tsx`); under reduced motion they are 0s, as before.

After the fixes: a fresh build, the 40 buttons and links again (40/40), the copy scan again (unchanged), the lead rehearsal again (31/31), and the screenshots retaken.

## The paperwork (outcome 8)

**Docs swept for old offer and route wording** so they describe V4 as built, history kept and marked RETIRED where it was the live record before V4 (each doc's version line says so):

- `README.md`: nine pages, the redirects, the one lead route; the banned-terms gate in the commands and CI line.
- `01-vision.md` 2.6: the offer (three steps), the audience (#90), the call form in place of the email-first modal, the as-built pages, success metrics (one row per person, Asana not live), the off-ramp retired, guides as lead magnets, nine pages.
- `02-prd.md` 3.5: overview, offer, goals, user stories, F1, F3, F6, F7, F9, F13, the new F14 (guides), N4, N5, the acceptance criteria.
- `03-site-architecture.md` 3.15: the sitemap (old routes as 308s, the call form overlay), navigation (per-page mounts, `PageLockup`, the seven links, how the step pages are reached), Home's record marked pre-V4, the old offering pages RETIRED, user flows, access (the guide box is an ask, not a lock).
- `04-ux-spec.md` 4.25, `05-business-rules.md` 3.12, `06-taxonomy.md` 3.20, `07-technical-spec.md` 3.1: swept the same way (07's file tree now matches `src/`, its env var table records the targets above).
- `08-runbook.md` 2.8: the V4 smoke test runs on production (not a preview, which has no lead vars); a test address that can receive mail; step 5 uses a guide page's box (since #96 the pop-up offers the newest guide, the same as step 4's); new step 6 (the pop-up and strip) and step 7 (an honest failure by switching the network off, touching nothing in Vercel); the env vars as found; `LEAD_FROM_EMAIL` explained for V4; the #94 script recorded as deployed; two new failure modes; the email-first test marked RETIRED.
- `decision-log.md`: row #98; the numbering paragraph (runs to #98, next #99); **"Still open" rewritten for V4**: launch items (the lead tests on production, `LEAD_FROM_EMAIL`, Asana), owner files (the six guides, two in and four to come; Home's weight and the clips; covers and posters; the four things that read wrong in the AI guide), every DRAFT group, every unit's open builder calls, what comes next (the booking calendar sprint, the sitemap and search markup, the design system refresh O9 with the audit's open items, an em-dash check, the Webflow switch, delete-or-keep dormant files), small recorded items, and outside-the-repo files. A "Resolved at the V4 launch" paragraph lists what V4 closed or retired (the #94 redeploy, Caroline and Devin, the levels', two offerings' and email-first modal's open lines, and others). The old list's text is kept in git history.

Docs 04 to 07 were swept by three parallel helpers on this branch under the same rules; I reviewed their reports, spot-checked their env and route tables, and checked every docs change for dashes: no file gained one (each added line's dashes were already on the line it replaced).

## Gates (final tree)

`npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓. *(Corrected after the launch: its file count moved between 58 and 112 because, in this OneDrive folder, some `.next` directories (the guides and step pages) read as links, which the scan's walk does not follow, so a local run can skip those pages. CI builds on Linux and passed the gate on PR #67 and #68, and this unit's own copy scan read every page's rendered text.)* The `main` baseline in `.claude/base` was deleted before linting (it makes eslint scan its `.next`).

## DRAFT lines

**None new.** The intro fix uses the board's words. Every earlier DRAFT line stays on the decision log's "Still open" list.

## Deviations from the brief

- **The lead tests did not run on the preview** (Nate's call): the preview has no lead env vars. They run on production after the launch merge (runbook steps 1 to 7); the local rehearsal stands in until then.
- **Screenshots** are in `.claude/v4-13-shots/` (gitignored), as every unit's have been, not committed with this note.
- Two fixes beyond copy checks (#98), both on Nate's yes.

## Not checked

Safari, Firefox, iOS and Android (Chromium only); a 2x screen; a real screen reader; the real Sheet and Resend (production, after the merge); Nate's walk on his phone.

## Launch steps (outcome 9)

1. **Nate:** open the PR from `v4/13-launch` **into `sprint/v4`**, review it on its preview (the form's intro, What we do), merge.
2. **Nate's go**, then he opens **the launch PR from `sprint/v4` into `main`**. CI runs the four gates. Merging deploys production.
3. **After it deploys, together:**
   - `curl -sI https://<production host>/services/product` and `/services/agentic-system` → `308`, `location: /services/agentic-systems`.
   - The **production smoke test** in `08-runbook.md` (V4, steps 1 to 7) with `hello@nextsketch.com`, Nate watching the Sheet: the call email asking for times, the repeat with no second row and no second email, Not sure yet, the Guides card, a guide page's box, the pop-up and strip, the honest failure.
   - Delete the test rows.
4. **Right after launch (owner):** verify `nextsketch.com` in Resend and set `LEAD_FROM_EMAIL` for Production; set `ASANA_PROJECT_ID` if the Asana task is wanted. *(Corrected after the launch: the plan was to reply to each `[Call request]` alert by hand, but no alert arrives either; see "The launch, as run".)*

## The launch, as run (2026-12-10)

- **PR #67** (this unit) merged into `sprint/v4` (`8684b71`); **PR #68**, the launch, merged `sprint/v4` into `main` (`f03ceda`), both opened at Nate's request. Production deployment `dpl_8cbz11…`, READY.
- **The live host is `www.nextsketch.com`** (the bare domain answers 308 to it; `nextsketch-two.vercel.app` also serves it). The docs called the domain move parked; it is recorded on the "Still open" list to reconcile.
- **Old links on production:** `/services/agentic-system` and `/services/product` answer 308 to `/services/agentic-systems`; the query string is kept; a trailing slash is normalised first; `/no-such-page` answers 404.
- **The smoke test** (`08-runbook.md`, V4 steps 1 to 7), in a real browser on the live site, 13:48 to 13:50 local time, Nate watching the Sheet. The main test person used `hello@nextsketch.com` (Nate's pick); the two steps that need a new person used `v4-smoke-not-sure@example.com` and `v4-smoke-popup@example.com`, reserved addresses that reach no one.

| Step | Done | Screen |
|---|---|---|
| 1 | Hero "Book a 20-minute call": no step, the intro without "already picked"; sent empty ("Pick a step, or Not sure yet."), then Step 1 | Pass |
| 2 | "Plan your tool": Step 2 picked, the intro with "already picked"; sent as `Hello@NextSketch.com` | Pass |
| 3 | "Not sure yet", a new person | Pass |
| 4 | The Guides page card, then again in a fresh window | Pass (the PDF both times) |
| 5 | Growing Your AI's box: the rest opened, nothing downloaded | Pass |
| 6 | The pop-up offers Keeping AI in Check, closes to the strip, stays off `/pricing`, `/guides` and a guide page; sign-up from the strip; then no card and no strip | Pass |
| 7 | The network cut off: the fallback, the answers kept, the mailto carrying them; nothing sent | Pass |

  My script first misread step 4's thank-you (it looked inside the form; the line renders beside it), so its first round is confirmed by the PDF download and the logs, and the script was fixed before the rest.
- **The logs:** seven `/api/qualify` requests, each "lead recorded in Sheet"; no "did not merge it by email", so the #94 script merged both repeats; the repeat call and the repeat guide sign-up attempted no visitor email (the once-per-person rule); no Asana task (`ASANA_PROJECT_ID` unset).
- **The Sheet:** exactly the three expected rows (Nate checked): `hello@nextsketch.com` as one call lead on Step 2 with both notes, three dated guide lines and Asked For `call, guide:small-business-guide-to-keeping-ai-in-check, guide:small-business-guide-to-growing-your-ai`; the Not sure yet row; the pop-up's guide row. Nate deletes them.
- **Found: no email arrives, Nate's alerts included.** Every Resend send answered 403 ("You can only send testing emails to your own email address"; 422 for the `example.com` addresses): the interim sender delivers only to the Resend account's own login address, and neither `hello@nextsketch.com` nor `NOTIFY_EMAIL` is that address. Leads are safe; the Sheet is the only notice of a request until it is fixed. The launch-day plan to reply to each alert by hand rested on the alert arriving, so the runbook, the technical spec, the decision log and this note were corrected. **Stopgap:** set `NOTIFY_EMAIL` (Production) to the account's own address and redeploy. **Fix:** verify `nextsketch.com` in Resend and set `LEAD_FROM_EMAIL`.

## For Nate

- **Open the PR from `v4/13-launch` into `sprint/v4`**, then, after your go, the launch PR from `sprint/v4` into `main`. I'll run the production smoke test with you once it deploys.
- **Until `LEAD_FROM_EMAIL` is set, no email arrives at all, your alerts included** (found after the launch, below): watch the Sheet for new leads and reply by hand, or point `NOTIFY_EMAIL` at your Resend login address to get the alerts back.
- **Owed, none blocking launch:** the four remaining guides; smaller exports of the five team clips; the 1024px AI guide cover; fixes to the AI guide's PDF (the four "read wrong" items); a yes or a change on the DRAFT lines and builder calls on the "Still open" list.
- The share link to the sprint preview expires 2026-12-11 17:49; nothing else was created in Vercel.
