# Runbook — NextSketch Website Rebuild

**Version:** 2.11 · **Date:** 2026-12-16 · **Status:** Active (V4 live). 2.11: website forms to HubSpot (decision-log #100): how to check a lead reached HubSpot and its lists, why previews land in HubSpot's Spam, the hidden fields never to remove, the `lead-hubspot:` logs, a smoke-test step and four failure modes; `LEADS_SHEET_WEBHOOK_URL` is set for Preview too. Before that, 2.10: the share picture (decision-log #99): how to check it, and how to get a fresh preview from an app that keeps an old one (new section and failure mode). Before that, 2.9: The V4 production smoke test passed on www.nextsketch.com (2026-12-10), and found that **no email arrives, Nate's alerts included**: the test sender reaches only the Resend account's own address, and `NOTIFY_EMAIL` is another one (a new failure mode below); the domain is on Vercel, which the Domain migration section did not say. Before that, V4 unit 13 (launch sweep): the V4 smoke test runs on production after the launch merge, because the preview deployments have no lead env vars (they are set for Production only, below); step 5 uses a guide page's box, since the pop-up now offers the newest guide (#96), and the pop-up and an honest failure get their own steps; the call email needs `LEAD_FROM_EMAIL` to reach a visitor; the #94 script is deployed (checked 2026-12-10); the email-first test is retired with the old site. Before that, V4 unit 09 (decision-log #93, #94): the Guides page, three guides, and the Apps Script now records each guide in Asked For, so the redeploy before launch is the #94 script (check: `"version": "2026-12-10 V4 upsert, Asked For per guide (#83, #94)"`), and the smoke test covers a second guide. Before that, V4 unit 05 (decision-log #88): the two old service routes redirect for good to Step 3, live in `next.config.ts` (§Redirects). Before that, V4 unit 03 (decision-log #84): calls are booked by email, so the smoke test has no booking step. Before that, V4 unit 02 (decision-log #82, #83): the smoke test covers the call form and one person, one lead, and the #83 Apps Script redeploy (check it with a GET on the web app URL); before that, the smoke test covers the free guide card (decision-log #76); before that, reconciled to the as-built pipeline (Sprint 03 doc audit); the smoke test covers the waitlist band (decision-log #58) and the email-first modal's two steps (#65), and the Apps Script redeploy #65 needs
**Answers:** How do we run it?
**References:** `07-technical-spec.md` (what's deployed)

> **Reconciliation tags (Sprint 03 audit, 2026-06-22):** **CURRENT** (true as-built) · **CHANGED** (rewritten to as-built) · **DEFERRED** (planned, not executed). The Sprint 02 ⚠ flag notes (monitoring, failure modes) are now **ratified into the sections below** and the flags retired. The Webflow→Vercel domain cutover is documented but **not executed** (decision-log #5, parked).

---

## Deployment process — **CURRENT**

1. Work merges to `main` on GitHub (`Helios35/nextsketch-website`, private — decision-log #2).
2. Vercel auto-builds and deploys `main` to production; every branch/PR gets a preview URL.
3. CI gate: build fails on banned-term grep hit (Rule 3.2/3.4) or type errors.
4. Verify after deploy: set the env vars below, then run the **Production smoke test** below. The **Sheet is the durable record** — not the email (email is best-effort notification). When triaging "no lead," check the Sheet first.

## Production smoke test (lead capture) — **CHANGED (V4, decision-log #82, #83)**

**V4 (the call form).** Run on **production** after the V4 launch merge, **after** the env vars below are set **and the #94 Apps Script is deployed** (below; a `GET` on the `/exec` URL shows `"version": "2026-12-10 V4 upsert, Asked For per guide (#83, #94)"`; deployed and checked 2026-12-10). **Not on a preview deployment:** the lead env vars are set for Production only, so a lead sent on a preview shows the failure screen and writes nothing (that makes a preview a safe place to see the fallback, step 7). Production writes to the real Sheet, so these rows are real: delete them afterwards. **Use an address that can receive mail:** until `LEAD_FROM_EMAIL` is set on a verified domain, Resend's test sender delivers only to the Resend account's own address, its login (unit 13 used `hello@nextsketch.com`, which is not it, so no email arrived on 2026-12-10; the Sheet and the logs carried the test). Wait three seconds after opening a form before sending (the minimum-time guard).

1. **A general button:** open the form from the hero's "Book a 20-minute call". No step is picked. Press "Book a 20-minute call" with nothing picked: "Pick a step, or Not sure yet." shows under the steps. Pick a step, fill Your name, Work email and Company, add a note, "Book a 20-minute call" → "Got it. Your request is in." There is no calendar and no booking step (#84): the visitor's email asks for a few times that work, and Nate sets the call by replying. Confirm **one Sheet row** (`lead_type: call`, signal `[Call request]`, the step's label in Project / Needs, the company, the note in Details, **Asked For** `call`), an Asana task (only once `ASANA_PROJECT_ID` is set; not live at launch), **one** email to the visitor ("Your 20-minute call with NextSketch", naming the step and asking for a few times that work, with nothing about a calendar invite) and Nate's `[Call request] <name>, <step>` alert.
2. **The same person again:** open the form from a step button ("Plan your tool" on `/services/internal-tool` picks Step 2), use the **same email** (any capitals), another step and another note → success. Confirm **no new row**: the same row now shows the new step, the new company if it changed, and the new note under the old one with its date. Nate gets a second alert ending "(again)" that says the row was updated; the visitor gets **no** second email.
3. **Not sure yet:** a new email with "Not sure yet" → one row reading "Not sure yet"; the visitor's email says we'll help them pick the step.
4. **The guide, for someone already in the Sheet:** on `/guides`, sign up for the big card's guide with the email from step 1 → the PDF downloads; **no new row** (Asked For becomes `call, guide:small-business-guide-to-keeping-ai-in-check`, the row stays a call lead, and Details gains a dated "Guide: The Small Business Guide to Keeping AI in Check"); one guide email to the visitor, naming and linking that guide; Nate's `[Guide lead]` alert names the guide and says they were already in the Sheet. Sign up again for the same guide with that email (a private window, since the page asks once) → no second guide email; Nate's alert ends "(again)".
5. **A second guide, same person (#94):** in another private window, open `/guides/small-business-guide-to-growing-your-ai` and fill the box after the open paragraphs with the same email → "Keep reading" opens the rest right there (nothing downloads); its guide email arrives (a different guide), Asked For lists both guides, and Nate's alert says which guide they took before. *(Until unit 13 this step used the pop-up, which offered The Small Business Guide to AI; since #96 the pop-up offers the newest guide, the same one as step 4.)*
6. **The pop-up, a new person (#96):** in a private window on `/`, scroll half a screen → the card offers The Small Business Guide to Keeping AI in Check. Close it → a "Free guide" strip sits in the bottom-right corner for the rest of the visit; it never shows on `/pricing`, `/guides` or a guide page. Open the card from the strip and sign up with a new email → the PDF downloads as "The Small Business Guide to Keeping AI in Check.pdf", one row (`lead_type: guide`, `[Guide lead]`), one guide email, Nate's alert. Reload and scroll: no card and no strip.
7. **Honest failure (Rule 2.7):** fill the call form, then turn the browser's network off (DevTools → Network → Offline) and press "Book a 20-minute call" → "That didn't go through. Your answers are safe.", the answers on screen and an email link that carries them (subject "Call request: my answers"); nothing is written. Turn the network back on. A preview deployment shows the same screen for any send (no webhook there), and so does a guide form ("That didn't go through. Try again, or email hello@nextsketch.com and we'll send it over.").
8. **HubSpot (#100):** after steps 1 and 4, in HubSpot each form's **Submissions** tab shows its submission (not **Spam**), the contact has `ns_lead_form` (and for the guide `ns_guide_name` and `ns_guide_link`), and it is in its lists: Talk-to-us requests or Guide downloads, and Emailable leads (§HubSpot). Delete the test contacts after.

**The email-first form (#65): RETIRED at the V4 launch merge (#82).** Kept as the pre-V4 record; do not run it on the V4 site. It ran on production while production served the #65 site.

1. **Step 1 only:** open the modal → first name, last name, email + check one box → "Talk to Us" → step 2 opens ("Got it. Want to tell us more?") → close it. Confirm all four artifacts: one Sheet row (`lead_type: quick`, signal `[Lead — quick]`, the two names joined in Name, a Lead ID in the last column), an Asana task, the lead auto-reply ("Hi <first name>,"), and Nate's `[Lead — quick]` alert.
2. **Step 1 + all of step 2:** email + both boxes → answer the four questions on a non-exploring path → company, "tell us about it" → "Let's See if We're a Fit" → success. Confirm it is **still one Sheet row**, now with every answer (`lead_type: qualified` or `flagged`), **one** extra email to Nate (subject ending "(follow-up)", same Lead ID), and no second auto-reply or Asana task.
3. **Skip, and still exploring:** step 1, then "Skip for now" → success, and no follow-up alert. Again with "I'm still exploring" on Q1 → Next → the off-ramp message; the row reads `[Lead — exploring]`.
3a. **Waitlist band (#58):** on `/`, in Services under the two cards, enter an email → "Join the Waitlist" (wait three seconds after load; the minimum-time guard applies). Confirm the on-page "You're on the list…" line, a Sheet row (`lead_type: waitlist`, signal `[Waitlist]`, email only), Nate's `[Waitlist]` alert, and **no** Asana task and **no** auto-reply.
3b. **Free guide card (#76):** on `/` (or a service route; on `sprint/v4`, a step page), scroll half a screen: the indigo card slides up. Enter a name and an email, wait three seconds after it appears (the minimum-time guard), "Download the guide". Confirm the PDF downloads as "The Small Business Guide to AI.pdf" and the thank-you shows; one Sheet row (`lead_type: guide`, signal `[Guide lead]`, name and email only); an Asana task `[Guide lead] <name>`; Nate's `[Guide lead]` alert; and **one** email to the visitor, "Your copy of The Small Business Guide to AI", whose link opens the PDF (no attachment, no auto-reply). Reload: the card does not come back. Confirm it never shows on `/pricing`. To test again, clear the site's data (the flag is `localStorage` `nextsketch:guide-offer`). The visitor email needs `LEAD_FROM_EMAIL` on a verified domain to reach an outside address, the same as the auto-reply.
4. **Honest failure (no fake success):** temporarily point `LEADS_SHEET_WEBHOOK_URL` at a failing/empty value and submit → the modal shows "That didn't go through — your answers are safe." (since V4: "That didn't go through. Your answers are safe.") with answers preserved + the escape hatch (Rule 2.7); restore the webhook after.
5. **As-built checks:** modal renders full-height on mobile (≤375px); reduced-motion users get no animation; banned-terms gate green (CI).

## Share picture (link previews): **CHANGED (new, decision-log #99)**

When someone shares a page in Slack, LinkedIn, a text message or an email, the app shows the page's title, its description and **the share picture**: `public/share-picture.jpg`, the home hero's picture cut to 1200 by 630 with the drawn "Customer calls" box in the middle (so apps that crop the edges or show a small square still show it). One picture for every page, set once in `src/app/layout.tsx` from `SHARE_PICTURE` and `SITE.url` (`src/content/copy.ts`).

**Check it:**

1. **The page source** of any page (view source, or `curl -s https://www.nextsketch.com/pricing | grep og:image`) has `<meta property="og:image" content="https://www.nextsketch.com/share-picture.jpg"/>`, plus its width (1200), height (630), type and alt, and `twitter:card` `summary_large_image`. The address is the live site's on every deployment, previews included: apps cannot fetch from a preview (it sits behind the Vercel login), so a preview's tags point at the picture on the live site, which only has a new picture once it is merged.
2. **The picture** opens at `https://www.nextsketch.com/share-picture.jpg` in a private browser window, with no login.
3. **A real preview:** post a page link in Slack, paste one into LinkedIn's Post Inspector (`linkedin.com/post-inspector`, which also re-reads the page on demand), and text one to a phone.

**Apps keep an old preview for a while** (hours in some, days in others), so a link shared before a change can still show the old card, or the blank box from before #99. **Add `?v=2` to the end of the link** (then `?v=3`, and so on): to the app it is a new link, so it reads the page again and shows a fresh preview. The page is the same.

**Changing the picture:** save the new one under a **new file name** in `public/` and point `SHARE_PICTURE.path` at it (and its width and height, if they change): apps also keep the old picture by its address. Keep the address absolute, as now. Do not switch to an `opengraph-image.*` file in `src/app/`: on a Vercel preview, Next.js points that at the preview's own address. A page that sets its own `openGraph` replaces the layout's whole (Next.js merges metadata shallowly), so it must name a picture too.

## HubSpot (CRM): **CHANGED (new, decision-log #100)**

Every call request and guide sign-up is also submitted to its HubSpot form (portal `52391494`): a guide sign-up, whichever guide, to **"Keeping AI in Check Guide"**, a call request to **"Book a Call"**, with `ns_lead_form` (`website_guide` or `website_talk_to_us`) and, for a guide, `ns_guide_name` and `ns_guide_link`. HubSpot's lists filter on `ns_lead_form`: a guide sign-up lands in **Guide downloads** and **Emailable leads**, a call request in **Talk-to-us requests** and **Emailable leads**. The waitlist band is not sent. The Google Sheet still gets every submission and still decides what the visitor sees; HubSpot is sent beside it after the response, best-effort, so a HubSpot problem never reaches the visitor (`07-technical-spec.md` §HubSpot hand-off).

**Check it:**

1. Submit a guide sign-up and a call request **on www.nextsketch.com** (test addresses; HubSpot's emails are off today).
2. In HubSpot → Marketing → Forms → the form → **Submissions**: the submission is there, under the contact. If it is under **Spam** instead, read the reason (below).
3. Open the contact: `ns_lead_form` is set, and for the guide `ns_guide_name` and `ns_guide_link` (the guide's title and `https://www.nextsketch.com/guides/{slug}.pdf`); the call has its step ("Step of interest"), company, message and last name.
4. The contact is in its lists (Segments): Guide downloads or Talk-to-us requests, and Emailable leads.
5. Delete the test contacts after.

**Previews land in Spam.** Both forms have HubSpot's bot filtering on, and a submission from a page that is not on one of the account's site domains is blocked as **"Unregistered Site Domain"**: every Vercel preview (`*.vercel.app`) is one. To check a preview, open the form's **Spam** tab → the submission → **Content** (what HubSpot kept), and **Release** it to create the contact; or add the preview domain to HubSpot's site domains. Production pages pass.

**HubSpot keeps only fields that are on the form.** The values the visitor doesn't type are hidden fields on each form: **Lead form** and **Last Name** on both, **Guide name** and **Guide link** on the guide form (added 2026-12-16). **Never remove them**, and when the site starts sending a new value, add its hidden field to the form and publish first, or HubSpot drops it silently.

**A new guide needs nothing here:** its name and link come from its `GUIDES` entry, and HubSpot accepts any text in both.

**Book a Call's step options:** the site sends each step as the option's internal value (`HUBSPOT_STEP_OPTIONS` in `src/lib/hubspot.ts`). Renaming an option's label is fine; deleting and re-making one changes its value, and the map has to follow.

**Logs:** a refusal or failure logs in Vercel under `lead-hubspot:` with the status or HubSpot's error type (never the lead's values). HubSpot answers 200 and checks the data later, so a value it rejects afterwards leaves no log line: the form's Submissions and Spam tabs are the record.

**The tracking code** (`js.hs-scripts.com/52391494.js`) is on every page and sets HubSpot's cookies (`hubspotutk` and three others). Every site form carries `data-hs-do-not-collect="true"`, because HubSpot's "collect data from website forms" is on: without it each form would also reach HubSpot as a "non-HubSpot form".

## Environment variables — **CHANGED**

Set in Vercel project settings; never committed. **Since 2026-12-16 (#100) `LEADS_SHEET_WEBHOOK_URL` is set for Production and Preview** (Nate's OK), so a preview writes real Sheet rows; set it back to Production only if previews should stop. The rest is **as found on 2026-12-10 (V4 unit 13):** `LEADS_SHEET_WEBHOOK_URL`, `RESEND_API_KEY`, `NOTIFY_EMAIL` and `ASANA_ACCESS_TOKEN` are set for **Production only** (Preview has none of them, so leads on a preview deployment fail honestly and write nothing); `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` are **not set anywhere**. This doc once said Production and Preview. Local dev uses `.env.local` (gitignored). All server-only (no `NEXT_PUBLIC_`). Names only here — values live in Vercel.

| Var | Purpose | Gating |
|---|---|---|
| `LEADS_SHEET_WEBHOOK_URL` | Apps Script web-app URL for the "Inbound Leads" Sheet; appends a row (the waitlist; before V4, step 1 and the guide card) or updates one (#65's step 2; since V4 a call request or guide sign-up from an email already there, #83), returns 2xx on success | **Durable record — gates capture success.** Unset ⇒ every capture honestly reports not-ok (no fake success). **Set this first.** |
| `ASANA_ACCESS_TOKEN` + `ASANA_PROJECT_ID` | Open a task in the Asana "Inbound Leads" project | Best-effort. Unset ⇒ task skipped, capture still succeeds. |
| `RESEND_API_KEY` | Resend key for the visitor's email (the call email since V4, #82; for a guide lead the guide email, #76; once per person, #83) + Nate's alert | Notification only (best-effort, via `after()`). Unset ⇒ emails skipped, lead still captured. |
| `NOTIFY_EMAIL` | Recipient of Nate's alert (`[Call request]` since V4, `[Guide lead]`, `[Waitlist]`; `[Lead …]` before) | Unset ⇒ alert skipped (the visitor's email unaffected). |
| `LEAD_FROM_EMAIL` *(optional)* | Verified branded sender (e.g. `"NextSketch <hello@nextsketch.com>"`) | Unset ⇒ sends from Resend's interim onboarding domain (decision-log #9); set once DNS verifies. **Since V4 this matters:** a call is booked by replying to the call email (#84), and Resend's test sender delivers only to the Resend account's own address, so until this is set a visitor gets no call email and no guide email. **Nate's alert does not arrive either** while `NOTIFY_EMAIL` is any other address (the V4 production smoke test, 2026-12-10: every send answered 403); the lead is in the Sheet. Stopgap: point `NOTIFY_EMAIL` at the account's own address. |

The "Inbound Leads" Apps Script ships as `scripts/inbound-leads.gs` (build-note 14) — paste it into the bound Sheet, deploy as a Web app (*Execute as: Me*, *Who has access: Anyone*), and use the `/exec` URL as `LEADS_SHEET_WEBHOOK_URL`. The script neutralizes spreadsheet formula injection on write (apostrophe-prefix on `= + - @`).

**Redeploy for V4 (decision-log #83, #94) — Nate, before the V4 launch merge (unit 13). Done: on 2026-12-10 the `/exec` URL returned the #94 version.** The site's V4 call form and guide sign-ups send an **upsert** that only the #83 script understands, and since #94 a guide sign-up names its guide, which the **#94** script (the one in `scripts/inbound-leads.gs` now) records in Asked For as `guide:<slug>`. Deploy the #94 script; it is #83's plus that. It still takes everything the live site sends today (appends, and #65's step 2 updates by Lead ID), so **it can be deployed any time before launch without breaking the live site**. Steps:

1. Open the "Inbound Leads" Sheet → **Extensions → Apps Script**.
2. Select everything in the editor and paste the whole of `scripts/inbound-leads.gs` from `main` (from `sprint/v4` before the launch merge) over it. Save.
3. **Deploy → Manage deployments →** the existing Web app **→ Edit (pencil) → Version: New version → Deploy.** Keep *Execute as: Me* and *Who has access: Anyone*. The `/exec` URL does not change, so nothing changes in Vercel.
4. **Check it without writing a row:** open the `/exec` URL in a browser. It should show `"version": "2026-12-10 V4 upsert, Asked For per guide (#83, #94)"`. (The #83-only script shows `"2026-12-09 V4 upsert (#83)"`; the #65 script shows no `version`.)
5. The first V4 upsert adds an **Asked For** header after the last used column (right of Lead ID); no existing row or column moves. Older rows have no Asked For value; the script reads them from their Lead Type. A plain `guide` in Asked For (from before #94) stays as it is; the site reads it as The Small Business Guide to AI.

**If the #83-only script is deployed instead of #94's**, nothing fails: it ignores the guide's slug and records a plain `guide` for every guide, which the site reads as The Small Business Guide to AI. So a repeat of one of the newer guides can get its email again, and someone who took a newer guide first gets no email for The Small Business Guide to AI (the download still works for both). Deploying #94's script ends that.

If V4 goes live before this redeploy, nothing is lost: the old script appends each call request as a new row, so repeats are not merged and a repeat visitor gets the call email again. Vercel logs read "did not merge it by email. Is the #83 Apps Script deployed?" under `lead-delivery:`.

**Updating the script (decision-log #65 and any later change):** paste the whole new file over the old one in the bound script, save, then **Deploy → Manage deployments → the existing Web app → Edit (pencil) → Version: New version → Deploy**. Editing the existing deployment keeps the `/exec` URL, so `LEADS_SHEET_WEBHOOK_URL` does not change. (A *new* deployment gets a new URL, which would then have to be set in Vercel.) **Deploy the #65 script before the #65 site goes live:** the new script still takes the old site's appends, but the old script would append a step 2 update as a stray half-empty row (the site reports that step 2 as failed). The first append after the update adds the **Lead ID** header after the last used column; no existing row or column moves.

## Domain migration — Webflow → Vercel (one-time cutover) — **DEFERRED** (parked, decision-log #5)

Documented plan; **not executed**. Today's production bar is the Vercel `*.vercel.app` URL, not the `nextsketch.com` move. Owner confirms the domain currently points to Webflow and the owner controls it. **Found 2026-12-10 (V4 launch):** `nextsketch.com` and `www.nextsketch.com` are attached to the Vercel project and verified, and `www.nextsketch.com` serves this site (the bare domain answers 308 to it); the V4 smoke test ran there. So the move has happened at least for the website records; this section and decision-log #5 still read as parked until Nate says when it ran and which steps below are closed.

1. Build complete and validated on the Vercel preview / `*.vercel.app` domain first.
2. In Vercel: add `nextsketch.com` + `www.nextsketch.com` to the project. Vercel shows required DNS records.
3. At the DNS host (check where the nameservers point before cutover): replace Webflow records with Vercel's (`A 76.76.21.21` apex, `CNAME cname.vercel-dns.com` www, per Vercel's instructions at cutover time).
4. Do NOT cancel/delete the Webflow site until DNS has fully propagated and production is verified (keep it 1–2 weeks as fallback).
5. Verify SSL issued by Vercel, both apex and www resolve, www → apex redirect works.
6. **Email caution:** `hello@nextsketch.com` MX records are independent of the website records — do not touch MX / TXT (SPF/DKIM) entries during cutover. (SPF/DKIM **are** edited separately to verify the Resend sending domain — a different task from the website A/CNAME cutover.)

## Redirects (set in `next.config`) — **CHANGED: the service routes' are live (V4, #88)**; the Webflow ones **DEFERRED** (verify at cutover)

**Live (V4 unit 05, decision-log #88; on the live site since the V4 launch merge; checked on the sprint preview in unit 13):** `/services/agentic-system` and `/services/product` → `/services/agentic-systems` (Step 3), **308 Permanent Redirect**, in `next.config.ts` → `redirects()` (the destination is `STEP_ROUTES[3]`). A query string is carried over (`/services/product?utm_source=x` → `/services/agentic-systems?utm_source=x`); a trailing slash is first normalised by Next (`/services/product/` → `/services/product`, then Step 3). An old block anchor (`/services/product#new-product`) lands on Step 3 at the top: the browser keeps the fragment and it matches nothing there. **To check after a deploy:** `curl -sI https://<host>/services/product` shows `308` and `location: /services/agentic-systems`, and so does `/services/agentic-system`. Redirects run before the filesystem, so a page file at an old path would never be served; the old files are gone. Changing the destination is a one-line edit to `STEP_ROUTES[3]` or the config, and a permanent redirect is cached by browsers, so treat it as permanent.

**Deferred:** `/projects`, `/projects/*`, `/about-us`, `/contact-us` → `/` (301). Old Webflow URLs die gracefully; preserves residual link equity. A domain-cutover item — verify when the cutover runs (decision-log #5).

## Monitoring — **CURRENT**

- **Vercel Analytics:** traffic + Web Vitals (review weekly post-launch).
- **Lead pipeline:** any week with zero captures AND nonzero traffic → manually run the smoke test (silent pipeline failure is failure mode #1). The **Sheet is the source of truth** — check it, not just the inbox.
- **Email (Resend):** since V4 (#82, #83) Resend sends Nate's **alert** on every call request and guide sign-up, and the visitor **one** email the first time they ask for each (the call email, the guide email); before V4, **two** emails per step 1 capture — the lead **auto-reply** and Nate's **alert** — plus Nate's **follow-up alert** when step 2 adds anything (#65). All are fired via `after()` **only after** the durable Sheet write, so a Resend outage degrades notification but never the captured lead. Sends are logged in Vercel under `lead-notify:`; delivery failures/bounces show in the Resend dashboard. Interim sender (decision-log #9): until `LEAD_FROM_EMAIL` is set, email sends from Resend's onboarding domain — Nate's alert arrives only if `NOTIFY_EMAIL` is the Resend account's own address (on 2026-12-10 it was not, so none arrived); the visitor's emails (since V4 the call email and the guide emails) reach only the account's own verified address until DNS verifies.
- **Delivery logs:** Sheet/Asana outcomes log in Vercel under `lead-delivery:` (incl. "Asana task NOT created — lead is safe").
- **HubSpot (#100):** failures log under `lead-hubspot:`. Now and then, compare a week's Sheet rows with the two HubSpot forms' Submissions (and Spam): HubSpot can drop a value it rejects after answering 200, with no log line (§HubSpot).

## Common failure modes — **CURRENT**

| Symptom | Likely cause | Fix |
|---|---|---|
| Modal always "didn't go through" (no capture) | `LEADS_SHEET_WEBHOOK_URL` unset/wrong, or the Apps Script not returning 2xx | Set/fix the webhook in Vercel env, redeploy; check Vercel logs under `lead-delivery:` |
| Step 1 works, but every step 2 shows "didn't go through" (and stray half-empty rows appear) | The Sheet still runs the pre-#65 Apps Script, which appends instead of updating | Deploy the current `scripts/inbound-leads.gs` as a new version of the existing deployment (above); Vercel logs read "did not confirm the follow-up update" under `lead-delivery:`. Delete the stray rows by hand |
| V4: a repeat visitor gets a second row and a second call email | The Sheet still runs a script older than #83, which appends the upsert as a row | Deploy the #83 `scripts/inbound-leads.gs` (above); check the `/exec` URL shows its `version`. Vercel logs read "did not merge it by email" under `lead-delivery:`. Merge the extra rows by hand |
| Sheet row appears but no Asana task | `ASANA_ACCESS_TOKEN` / `ASANA_PROJECT_ID` unset/invalid (best-effort) | Set/fix in Vercel env; the lead is safe in the Sheet meanwhile (log: "Asana task NOT created") |
| Capture works but no emails | `RESEND_API_KEY` unset/revoked/quota, or `NOTIFY_EMAIL` unset | Set/rotate in Vercel env; check Resend logs + Vercel `lead-notify:` logs (the lead is already captured) |
| Lead emails in spam / auto-reply not reaching arbitrary recipients | Branded domain not verified in Resend (still on interim sender) | Verify `nextsketch.com` SPF/DKIM in Resend, set `LEAD_FROM_EMAIL` |
| V4: a visitor says no call email came, so they never got to reply with times | `LEAD_FROM_EMAIL` unset: the test sender delivers only to the Resend account's address | The lead is in the Sheet with their email: reply to them by hand; then verify the domain in Resend, set `LEAD_FROM_EMAIL` (Production) and redeploy |
| V4: no `[Call request]` or `[Guide lead]` alert arrives, though the Sheet has the row | Sending from the test sender (`LEAD_FROM_EMAIL` unset) to a `NOTIFY_EMAIL` that is not the Resend account's own address: Resend answers 403, logged as `lead-notify: alert send error … (403)` (the V4 production smoke test, 2026-12-10) | Stopgap: set `NOTIFY_EMAIL` (Production) to the account's own address and redeploy. Fix: verify the domain and set `LEAD_FROM_EMAIL` |
| Every send on a preview deployment shows "That didn't go through" | `LEADS_SHEET_WEBHOOK_URL` is not set for Preview (it is since #100; this returns if it is set back to Production only) | Add Preview to the variable, or test on production. Previews write to the real Sheet |
| A lead is in the Sheet but not in HubSpot | HubSpot refused or failed (`lead-hubspot:` in the Vercel logs), or the page was not on a registered site domain (the form's **Spam** tab, "Unregistered Site Domain"; every preview) | Release it from Spam, or add the contact by hand; the visitor was not affected (§HubSpot) |
| A HubSpot contact has no `ns_lead_form` (so it is in no list), no guide name or link, or no last name | That field is not on the HubSpot form: HubSpot keeps only fields on the form (a hidden field removed, or the form rebuilt) | Add it back as a hidden field and publish; set the value on the affected contacts by hand |
| A website lead shows in HubSpot twice, once as a "non-HubSpot form" | A site `<form>` lost `data-hs-do-not-collect` while HubSpot's form collection is on | Put the attribute back on that form |
| Call requests reach HubSpot without their step | Book a Call's step options were re-made, so their internal values changed | Update `HUBSPOT_STEP_OPTIONS` in `src/lib/hubspot.ts` to the new values (HubSpot's property settings show them) |
| A shared link shows no picture, a blank box or an old picture | The app kept the preview it made before the change (or before #99) | Add `?v=2` to the link for a fresh preview; check the page source names `https://www.nextsketch.com/share-picture.jpg` and that the picture opens in a private window (§Share picture) |
| Site down after DNS change | Wrong/partial DNS records | Re-check Vercel domain panel; rollback DNS to Webflow values if needed |

*(There is no rate-limit / `429` failure mode: rate limiting was never implemented — in-memory per-IP limiting is unreliable on Vercel serverless; deferred to its own unit with a shared store if abuse appears — build-note 09 §3.)*

## Rollback procedure — **CURRENT**

Vercel → Deployments → previous good deployment → "Promote to Production" (instant). For DNS-level disaster in week 1–2 of a cutover: restore Webflow DNS records (Webflow site kept live as fallback).

## Access and credentials map — **CURRENT**

| Asset | Who holds access |
|---|---|
| GitHub repo (`Helios35/nextsketch-website`, private) | Nathan (owner) |
| Vercel project | Nathan |
| Domain/DNS | Nathan (registrar — record here at cutover) |
| Google Sheet "Inbound Leads" + Apps Script | Nathan |
| HubSpot (portal `52391494`: the two forms, the lists, the tracking code) | Nathan |
| Asana "Inbound Leads" project + access token | Nathan |
| Resend account | Nathan |
| `hello@nextsketch.com` inbox + `NOTIFY_EMAIL` (alert) inbox | Nathan |
