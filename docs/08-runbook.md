# Runbook — NextSketch Website Rebuild

**Version:** 2.12 · **Date:** 2026-12-17 · **Status:** Active (V4 live). 2.12: HubSpot as the only lead destination (decision-log #101): every lead, a waitlist entry included, goes to its HubSpot form and HubSpot alone decides what the visitor sees; the site writes no Sheet row, makes no Asana task and sends no email, so the smoke test checks HubSpot (Submissions, the contact, its lists, HubSpot's own emails), the lead path needs no env var, the Apps Script sections are the record, and the monitoring, failure modes and access map follow; what Nate removes after the merge is in build-note 62. Before that, 2.11: website forms to HubSpot (decision-log #100): how to check a lead reached HubSpot and its lists, why previews land in HubSpot's Spam, the hidden fields never to remove, the `lead-hubspot:` logs, a smoke-test step and four failure modes; `LEADS_SHEET_WEBHOOK_URL` is set for Preview too. Before that, 2.10: the share picture (decision-log #99): how to check it, and how to get a fresh preview from an app that keeps an old one (new section and failure mode). Before that, 2.9: The V4 production smoke test passed on www.nextsketch.com (2026-12-10), and found that **no email arrives, Nate's alerts included**: the test sender reaches only the Resend account's own address, and `NOTIFY_EMAIL` is another one (a new failure mode below); the domain is on Vercel, which the Domain migration section did not say. Before that, V4 unit 13 (launch sweep): the V4 smoke test runs on production after the launch merge, because the preview deployments have no lead env vars (they are set for Production only, below); step 5 uses a guide page's box, since the pop-up now offers the newest guide (#96), and the pop-up and an honest failure get their own steps; the call email needs `LEAD_FROM_EMAIL` to reach a visitor; the #94 script is deployed (checked 2026-12-10); the email-first test is retired with the old site. Before that, V4 unit 09 (decision-log #93, #94): the Guides page, three guides, and the Apps Script now records each guide in Asked For, so the redeploy before launch is the #94 script (check: `"version": "2026-12-10 V4 upsert, Asked For per guide (#83, #94)"`), and the smoke test covers a second guide. Before that, V4 unit 05 (decision-log #88): the two old service routes redirect for good to Step 3, live in `next.config.ts` (§Redirects). Before that, V4 unit 03 (decision-log #84): calls are booked by email, so the smoke test has no booking step. Before that, V4 unit 02 (decision-log #82, #83): the smoke test covers the call form and one person, one lead, and the #83 Apps Script redeploy (check it with a GET on the web app URL); before that, the smoke test covers the free guide card (decision-log #76); before that, reconciled to the as-built pipeline (Sprint 03 doc audit); the smoke test covers the waitlist band (decision-log #58) and the email-first modal's two steps (#65), and the Apps Script redeploy #65 needs
**Answers:** How do we run it?
**References:** `07-technical-spec.md` (what's deployed)

> **Reconciliation tags (Sprint 03 audit, 2026-06-22):** **CURRENT** (true as-built) · **CHANGED** (rewritten to as-built) · **DEFERRED** (planned, not executed). The Sprint 02 ⚠ flag notes (monitoring, failure modes) are now **ratified into the sections below** and the flags retired. The Webflow→Vercel domain cutover is documented but **not executed** (decision-log #5, parked).

---

## Deployment process — **CURRENT**

1. Work merges to `main` on GitHub (`Helios35/nextsketch-website`, private — decision-log #2).
2. Vercel auto-builds and deploys `main` to production; every branch/PR gets a preview URL.
3. CI gate: build fails on banned-term grep hit (Rule 3.2/3.4) or type errors.
4. Verify after deploy: run the **Production smoke test** below. **HubSpot is the record** (decision-log #101): when triaging "no lead", check the form's **Submissions** and **Spam** tabs in HubSpot first, then the Vercel logs under `lead-hubspot:`. *(Until #101 the Sheet was the durable record and the first place to look.)*

## Production smoke test (lead capture) — **CHANGED (decision-log #101)**

**HubSpot only (#101).** Run on **production** (www.nextsketch.com) after the merge, **once HubSpot's follow-up emails are live** (the guide and call workflows on, their emails published). A preview works for steps 1 to 7 too, but its submissions land in each form's **Spam** tab as "Unregistered Site Domain" (§HubSpot): read them there and release one to see the contact. **Use addresses that can receive mail** (for example `hello+smoke-call@nextsketch.com`): HubSpot's emails go to the address typed. Wait three seconds after opening a form before sending (the minimum-time guard). The site sends no email and writes no Sheet row: everything below is checked in HubSpot and the inboxes.

1. **A general button:** open the form from the hero's "Book a 20-minute call". Press "Book a 20-minute call" with no step picked: "Pick a step, or Not sure yet." shows under the steps. Pick a step, fill Your name (two words), Work email and Company, add a note, "Book a 20-minute call" → "Got it. Your request is in." In HubSpot → Marketing → Forms → **Book a Call** → **Submissions**: the submission is there (not Spam). The contact has First Name and Last Name, Company, "Which step are you looking at?", Message and `ns_lead_form` **Website talk to us**, an IP country, and is in **Talk-to-us requests** and **Emailable leads**. The call email ("Website call follow-up", asking for a few times that work) reaches the test address, and hello@nextsketch.com gets HubSpot's notification.
2. **The same person again:** open the form from a step button ("Plan your tool" on `/services/internal-tool` picks Step 2), the **same email**, another step → success. HubSpot shows a second submission on **the same contact** (no new contact), with the new step. Whether a second call email goes is the workflow's re-enrollment setting (one person, one lead, #83, is HubSpot's now).
3. **Not sure yet:** a new email with "Not sure yet" → its contact's step reads "Not sure yet".
4. **A guide, for someone already in HubSpot:** on `/guides`, sign up for the big card's guide with the email from step 1 → the PDF downloads and "It's downloading now. A copy is on its way to your inbox." shows. **Keeping AI in Check Guide** → Submissions has it; the same contact now has `ns_lead_form` **Website guide**, Guide name "The Small Business Guide to Keeping AI in Check" and Guide link `https://www.nextsketch.com/guides/small-business-guide-to-keeping-ai-in-check.pdf`, and is in **Guide downloads**; the guide email ("Website guide follow-up") arrives, naming and linking that guide.
5. **A guide page's box:** in a private window, open `/guides/small-business-guide-to-growing-your-ai`, fill the box after the open paragraphs with a new email → the rest opens right there (nothing downloads); the guide form has the submission with that guide's name and link, and its guide email names Growing Your AI.
6. **The pop-up, a new person (#96):** in a private window on `/`, scroll half a screen → the card offers The Small Business Guide to Keeping AI in Check. Close it → a "Free guide" strip sits in the bottom-right corner for the rest of the visit; it never shows on `/pricing`, `/guides` or a guide page. Open the card from the strip and sign up with a new email → the PDF downloads as "The Small Business Guide to Keeping AI in Check.pdf"; the guide form has it. Reload and scroll: no card and no strip.
7. **The waitlist band (#58, #101):** on `/`, under What we build's cards, a new email → "Join the Waitlist" → "You're on the list. We'll email you when it's ready." **Website Waitlist** → Submissions has it; the contact has `ns_lead_form` **Website waitlist** and is in **Emailable leads**. **No email goes to the visitor** (the site promises none now); hello@nextsketch.com gets HubSpot's notification.
8. **Honest failure (Rule 2.7):** fill the call form, turn the browser's network off (DevTools → Network → Offline) and press "Book a 20-minute call" → "That didn't go through. Your answers are safe.", the answers on screen and an email link that carries them (subject "Call request: my answers"); nothing reaches HubSpot. Turn the network back on. A guide form shows "That didn't go through. Try again, or email hello@nextsketch.com and we'll send it over." and downloads nothing.
9. **Nothing else is written:** the Vercel logs for these requests show no `lead-delivery:` or `lead-notify:` lines (those modules are gone) and no `lead-hubspot:` line (no failure). Delete the test contacts after, or keep them, as Nate decides.

**The V4 smoke test that checked the Sheet, Asana and Resend (#82 to #94): RETIRED by #101.** It ran on production at the V4 launch (2026-12-10, build-note 59) and is in this runbook's version 2.11 (git history).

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

## HubSpot (CRM, the only lead destination): **CHANGED (decision-log #101; new with #100)**

Every lead the site collects is submitted to its HubSpot form (portal `52391494`): a guide sign-up, whichever guide, to **"Keeping AI in Check Guide"**, a call request to **"Book a Call"**, a waitlist entry to **"Website Waitlist"** (#101). Each carries `ns_lead_form` (`website_guide`, `website_talk_to_us` or `website_waitlist`) and, for a guide, `ns_guide_name` and `ns_guide_link`; and where it came from: the visitor's `hubspotutk` cookie, their IP address (a public IPv4 address only, from Vercel's `x-real-ip`) and the page's address and title. HubSpot's lists filter on `ns_lead_form`: a guide sign-up lands in **Guide downloads** and **Emailable leads**, a call request in **Talk-to-us requests** and **Emailable leads**, a waitlist entry in **Emailable leads**. **HubSpot alone decides what the visitor sees** (#101): the site answers success only once HubSpot accepted the submission; a refusal, an error or no answer within 8 seconds is the honest failure (Rule 2.7). The site writes no Sheet row, makes no Asana task and sends no email (`07-technical-spec.md` §HubSpot hand-off).

**HubSpot's own follow-ups** (built in HubSpot, not the site): each form has one simple workflow that sends an email after a submission: **"Website guide follow-up"** (its subject and link fill from `ns_guide_name` and `ns_guide_link`) on the guide form, **"Website call follow-up"** (asks for a few times that work) on Book a Call, and **no email for the waitlist**. hello@nextsketch.com gets each form's real-time notifications and the daily spam digest. HubSpot emails only **marketing contacts**: all three forms set new contacts as marketing contacts. Contacts made any other way (an import, the API) are not, so a workflow does not email them.

**Check it:** the smoke test above (steps 1 to 7), or for one lead:

1. Submit it **on www.nextsketch.com** with a test address.
2. In HubSpot → Marketing → Forms → the form → **Submissions**: the submission is there, under the contact. If it is under **Spam** instead, read the reason (below).
3. Open the contact: `ns_lead_form` is set, and for a guide `ns_guide_name` and `ns_guide_link` (the guide's title and `https://www.nextsketch.com/guides/{slug}.pdf`); a call has its step ("Which step are you looking at?"), company, message and last name; the IP country is filled.
4. The contact is in its lists (Segments): Guide downloads or Talk-to-us requests, and Emailable leads.
5. The workflow's email reaches the test address (not for the waitlist). Delete the test contacts after.

**Previews land in Spam.** All three forms have HubSpot's bot filtering on, and a submission from a page that is not on one of the account's site domains is blocked as **"Unregistered Site Domain"**: every Vercel preview (`*.vercel.app`) is one. It is still "accepted", so the preview shows success. To check a preview, open the form's **Spam** tab → the submission → **Content** (what HubSpot kept), and **Release** it to create the contact; or add the preview domain to HubSpot's site domains. Production pages pass.

**"Accepted" has a limit** (#101's locked decision): HubSpot answers before it checks a submission, so one it later files as spam, or whose value it drops, was still a success to the visitor. The site cannot see that without reading the contact back, which needs a key. The Submissions and Spam tabs are the check.

**HubSpot keeps only fields that are on the form.** The values the visitor doesn't type are hidden fields on each form: **Lead form** on all three (its default the form's own value), **Last Name** on the guide form and Book a Call, **Guide name** and **Guide link** on the guide form. **Never remove them**, and when the site starts sending a new value, add its hidden field to the form and publish first, or HubSpot drops it silently.

**A new guide needs nothing here:** its name and link come from its `GUIDES` entry, and HubSpot accepts any text in both.

**Book a Call's step options:** the site sends each step as the option's internal value (`HUBSPOT_STEP_OPTIONS` in `src/lib/hubspot.ts`). Renaming an option's label is fine; deleting and re-making one changes its value, and the map has to follow, or HubSpot refuses every call request until it does.

**Logs:** a refusal or failure logs in Vercel under `lead-hubspot:` with the status or HubSpot's error type (never the lead's values), and **that visitor saw the honest failure** with the escape hatch. A run of them means HubSpot is refusing every submission of that kind (a form unpublished or deleted, a hidden field's property removed, a step option re-made): fix it in HubSpot.

**The tracking code** (`js.hs-scripts.com/52391494.js`) is on every page and sets HubSpot's cookies (`hubspotutk` and three others). Every site form carries `data-hs-do-not-collect="true"`, because HubSpot's "collect data from website forms" is on: without it each form would also reach HubSpot as a "non-HubSpot form". HubSpot's cookie banner is off, so none shows (Nate's call, 2026-12-16: revisit if the site markets to the EU or UK).

## Environment variables — **CHANGED (decision-log #101)**

**Since #101 the lead path reads no env var.** HubSpot's portal and form IDs are public and live in `src/lib/hubspot.ts`, so a preview behaves like production with no setup. Set in Vercel project settings; never committed. Local dev uses `.env.local` (gitignored). Names only here; values live in Vercel.

| Var | Purpose | In Vercel |
|---|---|---|
| `NEXT_PUBLIC_APOLLO_APP_ID` | The Apollo visitor tracker (`apollo-tracker.tsx`), public by design | Production and Preview |

**Read by nothing since #101, to remove after the merge (owner cleanup, build-note 62):** `LEADS_SHEET_WEBHOOK_URL` (Production and Preview since #100), `ASANA_ACCESS_TOKEN`, `RESEND_API_KEY` and `NOTIFY_EMAIL` (Production only); `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` were never set. Removing them changes nothing the site does; leaving them is harmless but misleading.

**The record (until #101):**

| Var | Purpose | Gating |
|---|---|---|
| `LEADS_SHEET_WEBHOOK_URL` | Apps Script web-app URL for the "Inbound Leads" Sheet; appended a row (the waitlist; before V4, step 1 and the guide card) or updated one (#65's step 2; in V4 a call request or guide sign-up from an email already there, #83), returned 2xx on success | **Durable record — gated capture success.** Unset ⇒ every capture honestly reported not-ok. |
| `ASANA_ACCESS_TOKEN` + `ASANA_PROJECT_ID` | Opened a task in the Asana "Inbound Leads" project | Best-effort. Unset ⇒ task skipped (it always was: the project ID was never set). |
| `RESEND_API_KEY` | Resend key for the visitor's email (the call email in V4, #82; the guide email, #76; once per person, #83) + Nate's alert | Notification only (best-effort, via `after()`). |
| `NOTIFY_EMAIL` | Recipient of Nate's alert (`[Call request]`, `[Guide lead]`, `[Waitlist]`; `[Lead …]` before V4) | Unset ⇒ alert skipped. |
| `LEAD_FROM_EMAIL` *(optional)* | Verified branded sender for Resend | Never set: Resend's test sender delivered only to the account's own address, so from the V4 launch until #101 no site email reached a visitor or Nate (the V4 production smoke test, 2026-12-10). |

## The "Inbound Leads" Sheet and its Apps Script — **RETIRED by #101 (the record)**

The Sheet was the system of record from Sprint 02 (#7) until #101, written by an Apps Script web app (`scripts/inbound-leads.gs`, build-note 14; the #94 version was deployed on 2026-12-10). **Since #101 the site never calls it.** The repo copy of the script is removed (it is in git history, last at `0a093ed`), and so are this section's redeploy steps (runbook version 2.11). **Nate's steps after the merge** (build-note 62): make the Sheet read-only (archive it; don't delete it: it holds every lead from before HubSpot, the past ones already imported into HubSpot), and undeploy the Apps Script web app or leave it unused; its `/exec` URL is the value of `LEADS_SHEET_WEBHOOK_URL`, which then goes from Vercel.

## Domain migration — Webflow → Vercel (one-time cutover) — **DEFERRED** (parked, decision-log #5)

Documented plan; **not executed**. Today's production bar is the Vercel `*.vercel.app` URL, not the `nextsketch.com` move. Owner confirms the domain currently points to Webflow and the owner controls it. **Found 2026-12-10 (V4 launch):** `nextsketch.com` and `www.nextsketch.com` are attached to the Vercel project and verified, and `www.nextsketch.com` serves this site (the bare domain answers 308 to it); the V4 smoke test ran there. So the move has happened at least for the website records; this section and decision-log #5 still read as parked until Nate says when it ran and which steps below are closed.

1. Build complete and validated on the Vercel preview / `*.vercel.app` domain first.
2. In Vercel: add `nextsketch.com` + `www.nextsketch.com` to the project. Vercel shows required DNS records.
3. At the DNS host (check where the nameservers point before cutover): replace Webflow records with Vercel's (`A 76.76.21.21` apex, `CNAME cname.vercel-dns.com` www, per Vercel's instructions at cutover time).
4. Do NOT cancel/delete the Webflow site until DNS has fully propagated and production is verified (keep it 1–2 weeks as fallback).
5. Verify SSL issued by Vercel, both apex and www resolve, www → apex redirect works.
6. **Email caution:** `hello@nextsketch.com` MX records are independent of the website records — do not touch MX / TXT (SPF/DKIM) entries during cutover. (SPF/DKIM **are** edited separately for a sending domain — a different task from the website A/CNAME cutover. Done for HubSpot on 2026-12-16: two DKIM CNAMEs, `hs1-52391494._domainkey` and `hs2-52391494._domainkey`, and HubSpot's include in the one SPF record, at GoDaddy; DMARC already existed. Resend's domain was never verified, and Resend is retired by #101.)

## Redirects (set in `next.config`) — **CHANGED: the service routes' are live (V4, #88)**; the Webflow ones **DEFERRED** (verify at cutover)

**Live (V4 unit 05, decision-log #88; on the live site since the V4 launch merge; checked on the sprint preview in unit 13):** `/services/agentic-system` and `/services/product` → `/services/agentic-systems` (Step 3), **308 Permanent Redirect**, in `next.config.ts` → `redirects()` (the destination is `STEP_ROUTES[3]`). A query string is carried over (`/services/product?utm_source=x` → `/services/agentic-systems?utm_source=x`); a trailing slash is first normalised by Next (`/services/product/` → `/services/product`, then Step 3). An old block anchor (`/services/product#new-product`) lands on Step 3 at the top: the browser keeps the fragment and it matches nothing there. **To check after a deploy:** `curl -sI https://<host>/services/product` shows `308` and `location: /services/agentic-systems`, and so does `/services/agentic-system`. Redirects run before the filesystem, so a page file at an old path would never be served; the old files are gone. Changing the destination is a one-line edit to `STEP_ROUTES[3]` or the config, and a permanent redirect is cached by browsers, so treat it as permanent.

**Deferred:** `/projects`, `/projects/*`, `/about-us`, `/contact-us` → `/` (301). Old Webflow URLs die gracefully; preserves residual link equity. A domain-cutover item — verify when the cutover runs (decision-log #5).

## Monitoring — **CHANGED (decision-log #101)**

- **Vercel Analytics:** traffic + Web Vitals (review weekly post-launch).
- **Lead pipeline:** any week with zero submissions AND nonzero traffic → manually run the smoke test (silent pipeline failure is failure mode #1). **HubSpot is the source of truth** (#101): each form's **Submissions** and **Spam** tabs, and the daily spam digest hello@nextsketch.com gets.
- **Failures:** a refusal, failure or timeout logs in Vercel under `lead-hubspot:`, and each is a visitor who saw the honest failure (and may have used the escape hatch instead). One now and then is HubSpot having a moment; a run of them is something to fix in HubSpot (§HubSpot).
- **Email:** HubSpot sends every follow-up now (the guide email, the call email; its notifications to hello@nextsketch.com). Its email and workflow reports show sends, bounces and unsubscribes. The site sends none, so there are no `lead-notify:` lines any more.
- *The record (until #101):* Sheet and Asana outcomes logged under `lead-delivery:`, Resend sends under `lead-notify:`; the Sheet was the source of truth.

## Common failure modes — **CHANGED (decision-log #101)**

| Symptom | Likely cause | Fix |
|---|---|---|
| Every form shows "That didn't go through" | HubSpot refuses or doesn't answer: Vercel logs under `lead-hubspot:` give the status and error type. A form unpublished or deleted, its ID changed, or HubSpot down | Fix it in HubSpot (republish the form; a new form ID goes in `HUBSPOT_FORM_IDS`, `src/lib/hubspot.ts`). The visitors saw the escape hatch: check hello@nextsketch.com for their mail |
| Call requests fail while guide sign-ups work, or call requests reach HubSpot without their step | Book a Call's step options were re-made, so their internal values changed: HubSpot refuses the value (logged under `lead-hubspot:`) or drops it after answering 200 | Update `HUBSPOT_STEP_OPTIONS` in `src/lib/hubspot.ts` to the new values (HubSpot's property settings show them) |
| The visitor saw success, but the lead is not in the form's Submissions | It is in the form's **Spam** tab (bot filter; "Unregistered Site Domain" on every preview), or HubSpot dropped it after answering 200 (the limit of "accepted", #101) | Release it from Spam, or add the contact by hand (§HubSpot) |
| A HubSpot contact has no `ns_lead_form` (so it is in no list), no guide name or link, or no last name | That field is not on the HubSpot form: HubSpot keeps only fields on the form (a hidden field removed, or the form rebuilt) | Add it back as a hidden field and publish; set the value on the affected contacts by hand |
| A lead got no guide email or call email | The form's workflow is off, its email unpublished (it needs a footer address), the contact is not a marketing contact, or it was enrolled before and re-enrollment is off | Fix the workflow or email in HubSpot; reply to the lead by hand meanwhile. The site sends no email (#101) |
| A website lead shows in HubSpot twice, once as a "non-HubSpot form" | A site `<form>` lost `data-hs-do-not-collect` while HubSpot's form collection is on | Put the attribute back on that form |
| A shared link shows no picture, a blank box or an old picture | The app kept the preview it made before the change (or before #99) | Add `?v=2` to the link for a fresh preview; check the page source names `https://www.nextsketch.com/share-picture.jpg` and that the picture opens in a private window (§Share picture) |
| Site down after DNS change | Wrong/partial DNS records | Re-check Vercel domain panel; rollback DNS to Webflow values if needed |

**Retired with #101 (the record):** the Sheet webhook unset or failing (every capture failed), a pre-#65 or pre-#83 Apps Script (stray or duplicate rows), Asana tasks missing, Resend's missing key, unverified domain and 403s to `NOTIFY_EMAIL`, and previews failing without the Sheet variable. None can happen now: the site calls none of them (runbook version 2.11 has the old rows).

*(There is no rate-limit / `429` failure mode: rate limiting was never implemented — in-memory per-IP limiting is unreliable on Vercel serverless; deferred to its own unit with a shared store if abuse appears — build-note 09 §3.)*

## Rollback procedure — **CURRENT**

Vercel → Deployments → previous good deployment → "Promote to Production" (instant). For DNS-level disaster in week 1–2 of a cutover: restore Webflow DNS records (Webflow site kept live as fallback).

## Access and credentials map — **CURRENT**

| Asset | Who holds access |
|---|---|
| GitHub repo (`Helios35/nextsketch-website`, private) | Nathan (owner) |
| Vercel project | Nathan |
| Domain/DNS | Nathan (registrar — record here at cutover) |
| Google Sheet "Inbound Leads" + Apps Script (retired by #101: archive read-only after the merge) | Nathan |
| HubSpot (portal `52391494`: the three forms, the lists, the workflows and emails, the sending domain, the tracking code) | Nathan |
| Asana "Inbound Leads" project + access token (retired by #101: revoke the token after the merge) | Nathan |
| Resend account (retired by #101: revoke the API key after the merge) | Nathan |
| `hello@nextsketch.com` inbox (the escape hatch; HubSpot's notifications and spam digest since #101) | Nathan |
