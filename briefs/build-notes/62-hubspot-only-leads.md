# Build Note 62: HubSpot as the Only Lead Destination

**Date:** 2026-12-17 · **Branch:** `feature/hubspot-only-leads` · **Base:** `main` @ `0a093ed` (PR #71, website forms to HubSpot)
**Status:** COMPLETE, waiting on Nate's review **and the merge gate** (HubSpot's guide and call emails live). Every lead the site collects goes to its HubSpot form, and HubSpot alone decides what the visitor sees. The site writes no Sheet row, makes no Asana task and sends no email. Visitors see no change. All four gates green. No PR: Nate opens it, **into `main`**, once the emails are live.
**Decision:** **#101**. Next free row **#102**, next build note **63**.
**Brief:** "HubSpot as the only lead destination" (`Briefs\Brief - HubSpot as the only lead destination.md` in the OneDrive project folder, 2026-12-16). The brief asks for this note as `HubSpot_Only_Leads_BUILD_NOTES.md`; a copy under that name sits beside the brief, and this file is the repo's record.

---

## Pre-flight

- `main` fetched and clean (`0a093ed`, matching `origin/main`); `feature/hubspot-only-leads` cut from it (the brief's own example name).
- Read: `CLAUDE.md` / `AGENTS.md`, build note 61, the context transfer from the #100 session, the lead path (`route.ts`, `lead-hubspot.ts`, `hubspot.ts`, `lead-delivery.ts`, `lead-format.ts`, `lead-notify.ts`, `email.ts`, `schema.ts`, `qualify.ts`, the three forms), and the Next 16 docs on the client IP (`NextRequest.ip` is gone since Next 15; the docs point at `@vercel/functions`' `ipAddress()`).
- **Every place the site wrote to the Sheet, made an Asana task or sent email through Resend:**
  - **Sheet:** `src/lib/lead-delivery.ts` (`writeLeadToSheet`, `postToSheet`, `readUpsertReply`, `Delivery`: the write that gated success) and `src/lib/lead-format.ts` (`toSheetRecord`, `toSheetUpsert`, `askedValue`, `askedBefore`, `isAskKind`, `AskKind`, the signal labels); `route.ts` awaited `deliverLead`; `scripts/inbound-leads.gs`, the repo's copy of the Apps Script.
  - **Asana:** `createAsanaTask` (`lead-delivery.ts`) and `toAsanaTask` (`lead-format.ts`).
  - **Resend:** all of `src/lib/lead-notify.ts` and `src/content/email.ts`, the `resend` package, each guide's `emailPointer` (`guide.ts`, read only by the site's guide email), and the route's `after(() => notifyLead(...))`.
  - **Env vars** (none in the repo): `LEADS_SHEET_WEBHOOK_URL` (Production and Preview), `ASANA_ACCESS_TOKEN`, `RESEND_API_KEY`, `NOTIFY_EMAIL` (Production), `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` (never set). Local `.env.local` holds only `NEXT_PUBLIC_APOLLO_APP_ID`.
  - **Docs:** 00 to 08, the decision log and the scope lock (the README names none). The old briefs in `briefs/` and earlier build notes are history and were left alone.
  - **Still needed by HubSpot:** `firstName` and `guideOf` from `lead-format.ts`.
- **Every form that submits a lead, and where each went before this unit** (all through one seam, `submitQualification` → `POST /api/qualify`):
  1. **Guide sign-up** (`kind: "guide"`): the pop-up (`guide-offer.tsx`), the Guides page's card (`guide-feature.tsx`) and each guide page's box (`guide-gate.tsx`), through `useGuideSignup` and `GuideSignupForm`. Sheet (gate), Asana (skipped), Resend (403), HubSpot's guide form (best-effort).
  2. **The call form** (`kind: "call"`, `qualification-modal.tsx`). The same path, to Book a Call.
  3. **The waitlist band** (`kind: "waitlist"`, `waitlist-band.tsx`). Sheet (gate) and a Resend alert only; not HubSpot.
- **Does anything read the Sheet's history?** Only the upsert's reply (`asked_before`), which decided whether a visitor got an email again. It goes with Resend. Nothing else in the site reads the Sheet.
- **The owner prerequisites** (as the brief states them on 2026-12-16): the waitlist form and its ID exist; the past leads are imported; marketing contacts on for all three forms; the sending domain authenticated; the follow-up emails and workflows built, **off and unpublished** (no footer address in HubSpot). Not re-checked in HubSpot's settings beyond what the preview test touched (below).
- **The site promises email in five lines, not the brief's three:** "We'll email you a copy too." (guide forms' small print), "It's downloading now. A copy is on its way to your inbox." (guide success), "We'll email you a PDF copy too." (a guide page's box), "Next we email you to set a time. No pitch, no pressure." (the call form) and "We'll email you to set a time for the call." (call success). HubSpot's two emails cover all five; the words are unchanged. The waitlist's "We'll email you when it's ready." promises a later email, not one now.

## What was built

- **`src/app/api/qualify/route.ts`**: after validation, `await sendLeadToHubSpot(payload, hubSpotContextOf(request, payload.page))`; `{ ok: true }` (200) when it resolves `true`, `{ ok: false }` (503) when not, 400 for a rejected entry as before, 500 (logged by name and message only) for an unexpected throw. No `after()`, no Sheet, no Asana, no email. A rejected entry never reaches HubSpot.
- **`src/lib/lead-hubspot.ts`**: now the whole lead path.
  - `toHubSpotSubmission` takes every kind: guide and call as #100 built them, and **a waitlist entry to "Website Waitlist"** with `email` and `ns_lead_form` `website_waitlist` only.
  - `sendLeadToHubSpot` no longer skips the waitlist, and **its answer is the visitor's**: `true` on a 2xx; `false` on a non-2xx, a network failure or no answer within `HUBSPOT_TIMEOUT_MS` (8s, #100's bound, kept). It never rejects. Logs (never a value): `lead-hubspot: HubSpot refused the {kind} submission ({status}: {errorTypes}). The visitor was shown the honest failure (Rule 2.7); the lead is not in HubSpot.` and `lead-hubspot: the {kind} submission to HubSpot failed ({name}: {message}). …`.
  - **The visitor's IP** (`HubSpotContext.ipAddress`): `visitorIp(request)` reads Vercel's `x-real-ip` and keeps it only if it is a **public IPv4 address** (`node:net` `isIPv4`, then private, loopback, link-local, carrier-NAT, multicast, documentation, benchmarking and other reserved ranges out).
  - `guideOf` and the name split moved in from `lead-format.ts`.
- **`src/lib/hubspot.ts`**: `HUBSPOT_FORM_IDS.waitlist` = `15a1e8c5-0490-4377-bf86-e117eefc1ca0`, `HUBSPOT_LEAD_FORM.waitlist` = `website_waitlist`; comments.
- **Comments only** (no behaviour): `schema.ts`, `qualify.ts`, `guide-signup.ts`, `guide-offer.tsx`, `guide-feature.tsx`, `qualification-modal.tsx`, `waitlist-band.tsx` (its opt-out comment said "Not sent to HubSpot"), `services.ts`, `guide.ts`.

### The values each submission carries

| HubSpot field | Guide form ("Keeping AI in Check Guide") | Book a Call | Website Waitlist (new) |
|---|---|---|---|
| `email` | the email | the work email | the email |
| `firstname` / `lastname` | first word / the rest | the same | not sent |
| `ns_lead_form` | `website_guide` | `website_talk_to_us` | `website_waitlist` |
| `ns_guide_name`, `ns_guide_link` | the guide's title and live PDF address | not sent | not sent |
| `company`, `step_of_interest`, `message` | not sent | as #100 | not sent |
| context `hutk` | the `hubspotutk` cookie, when valid | the same | the same |
| context `ipAddress` (new) | public IPv4 from `x-real-ip` | the same | the same |
| context `pageUri`, `pageName` | the page's address and title | the same | the same |

## What was removed

`src/lib/lead-delivery.ts`, `src/lib/lead-notify.ts`, `src/lib/lead-format.ts`, `src/content/email.ts`, `scripts/inbound-leads.gs`, the `resend` package (`package.json`, and in `package-lock.json` only `resend` and its own four dependencies: `postal-mime`, `standardwebhooks`, `@stablelib/base64`, `fast-sha256`; `npm uninstall` also wanted to drop unrelated optional `@emnapi/*` entries, so the lockfile was edited by hand to keep the change to these), `PersonPayload` (`schema.ts`) and each guide's `emailPointer` (`guide.ts`). Their words, for the record (git has them, last at `0a093ed`):

- The Small Business Guide to AI: 'Start with the "map one job this week" checklist near the end. It shows you where your first agent should go.' (owner copy, #76)
- Keeping AI in Check: "Start with the six questions near the end. Answer them with whoever does the job today, before your first agent goes in." (DRAFT)
- Growing Your AI: 'Start with "Grade the AI you have now" near the end. It shows how far the AI you already use can go.' (DRAFT)

**Renamed:** nothing. **Moved:** `firstName` (now the inline split in `nameFields`) and `guideOf` into `lead-hubspot.ts`.

## Checks

**Gates (final tree):** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ (the same 13 routes, every page still prerendered) · `npm run banned-terms` ✓ (111 files: one fewer than #100's 112, since `email.ts` is gone).

**Local, against a production build** (`next start` :3101 with a `--require` preload that sends HubSpot's host to a local stand-in and logs **every outbound request** the server makes, and with all six old env vars **set**, pointing at traps, to prove nothing reads them; scripts in the session scratchpad, nothing in the repo):

1. **API, 159 checks, all passed:**
   - each guide (and a sign-up naming none) sends the guide form its name, link and split name;
   - every call step maps to its option, the note only when given;
   - the waitlist sends exactly `email` and `ns_lead_form` `website_waitlist` to its own form;
   - the cookie, IP and page context arrive. **29 IP cases:** public IPv4 sent (trimmed); private, loopback, link-local, carrier-NAT, multicast, broadcast, documentation and benchmarking addresses, IPv6, IPv4-mapped IPv6, a list, a leading zero, out of range, empty and garbage all left out, and the lead still accepted;
   - bad cookie, page and title values are dropped, and a malformed `page` never costs the lead;
   - honeypot, sub-3s, missing timing, bad email, unknown guide, a retired kind, no kind and malformed JSON all answer 400 and send nothing;
   - **HubSpot answering 400, 500, dropping the connection or hanging, for each kind:** 503 `{ok:false}`; the hang answered at 8.0 to 9.5s, the others in under 2s;
   - **the only outbound host was HubSpot's forms endpoint** (57 requests), and no Sheet, Asana or Resend trap was hit.
2. **Logs:** one line per failure, status or error type only (`(400: INVALID_EMAIL)`, `(500)`, `(TypeError: fetch failed)`, `(TimeoutError: …)`), never a value; nothing on success.
3. **Real UI, 50 checks, all passed** (headless Chrome, HubSpot's own hosts blocked):
   - every form still opts out of collection;
   - **Guides card**: with HubSpot refusing, the failure line, answers kept, the escape hatch, nothing downloaded, not marked signed up; on the retry, success, the right values and the PDF download.
   - **a guide page's box**: with HubSpot dropping the connection, still locked with the answers kept; on the retry it opens, nothing downloads, its own guide.
   - **the pop-up**: with HubSpot failing, the failure line, nothing downloaded; on the retry, success and the download.
   - **the call form**: with HubSpot hanging, still waiting at 1.5s with no success, then "That didn't go through. Your answers are safe." at 8.05s with every answer shown and in the mailto; Back keeps them; the retry shows "Got it. Your request is in." / "We'll email you to set a time for the call."
   - **the waitlist band**: with HubSpot refusing, its own failure copy with the email shown; Back keeps it; the retry shows "You're on the list. We'll email you when it's ready.", sent to Website Waitlist with exactly two fields.
   - no console errors.
4. **The rest of the site is unchanged:** every prerendered page (11 HTML files) of this branch and of a `main` build is identical once scripts and asset hashes are stripped. Only the client bundles differ, where each guide's `emailPointer` left the data.

**On the preview** (`nextsketch-git-feature-hubspot-only-leads-nate-1285s-projects.vercel.app`, deployment `dpl_2DixrS5d6L3bpiTzZcQf3vsv9S6Q`, commit `9406539`; through Nate's Chrome; the PDF download was caught in the page and recorded instead of saved):

5. **All five lead forms showed their usual success**, each after a `200` from `/api/qualify`:
   - the Guides card (`hello+hs101-card@nextsketch.com`): the download of "The Small Business Guide to Keeping AI in Check.pdf" fired;
   - Growing Your AI's box (`hello+hs101-gate@`): the rest opened, nothing downloaded;
   - the pop-up on Home (`hello+hs101-popup@`): its thank-you, the download;
   - the waitlist band (`hello+hs101-waitlist@`);
   - the call form from "Plan your tool" (`hello+hs101-call@`, Step 2): "Got it. Your request is in.".
   
   No console errors.
6. **The preview's Vercel logs show nothing** for these requests: no `lead-hubspot:` failure, and none of the Asana, Resend or Sheet lines that every capture logged before.
7. **Each reached its HubSpot form's Spam tab** ("Unregistered Site Domain", as build note 61 says previews do), **with every value**:
   - the three guide submissions: First Name, Last Name, Email, Guide name and Guide link (Keeping AI in Check for the card and the pop-up, Growing Your AI for the box), Lead form "Website guide";
   - the call: Company Name, First Name, "Step 2 · Internal Tool", Last Name, Message, Email, Lead form "Website talk to us";
   - the waitlist: Email, Lead form "Website waitlist".
8. **Released one per form** (the card 615754953033, the call 615764827812, the waitlist 615755212814). Each made a **marketing contact** with its values:
   - in the right lists: the card in **Guide downloads** and **Emailable leads**, the call in **Talk-to-us requests** and **Emailable leads**, the waitlist in **Emailable leads**;
   - each conversion named "{page title}: {form name}".
9. **The IP reaches HubSpot and places the contact:** all three contacts read United States / Illinois / Chicago. The call and waitlist contacts have **0 page views**, so their location is not from the tracking cookie. #100's production test contacts, sent with no IP, read **Ashburn, Virginia**: the Vercel function's own region. HubSpot's Spam view still says "Location: Invalid country" for a blocked submission, with or without the IP, so that line is no test.
10. **`www.nextsketch.com` and the preview host have no IPv6 (AAAA) record** (checked against 8.8.8.8), so every visitor reaches the site over IPv4.

## Deviations from the brief

- **More rows marked than the brief lists:** besides #7, #8, #58, #76, #83 and #84, the decision log marks **#9** (Resend, superseded), **#94** (Asked For, superseded) and **#100** (narrowed), since #101 directly changes each.
- **The runbook's Apps Script redeploy steps and the old V4 smoke test are replaced, not kept inline:** they describe operating a retired system. Each section says it is retired and points at the runbook's version 2.11 in git for the full text; the tech spec does the same for the Sheet record, the delivery seam and notification (its version 3.4).
- **The repo's `scripts/inbound-leads.gs` is removed.** I read "don't delete the Sheet or its Apps Script" as the live Sheet and the deployed script in Google (untouched) and outcome 5 ("nothing left in … scripts") as the repo copy. A judgment call, below.
- **Three preview submissions were released** (one per form, as the brief asks). They created three marketing contacts (below). **Correction (2026-12-17, later the same day):** the two follow-up workflows had been switched on at about 7:46 to 8:07 AM CST, before the releases (about 8:11 to 8:13 AM), so the card and call releases each sent one real email to their own test address: "Website guide follow-up" to `hello+hs101-card@nextsketch.com` and "Website call follow-up" to `hello+hs101-call@nextsketch.com` (each email showed one delivery). The waitlist has no workflow.

## Judgment calls (each waiting on a yes or a change)

1. **How long the visitor waits:** 8 seconds (#100's bound, kept), then the honest failure. Every preview submission came back inside the 3 seconds the test waited. Shorter risks turning a slow-but-working HubSpot into a false failure (the visitor then retries, which HubSpot merges into one contact); longer is a long spinner. No extra client-side timer: the server bound covers HubSpot.
2. **How the IP is read on Vercel:** `x-real-ip`, which Vercel sets from the connecting address and doesn't take from the visitor (Vercel's docs: identical to `x-forwarded-for`, which it overwrites to stop spoofing); `@vercel/functions`' `ipAddress()` reads the same header, so no package was added for one line.
3. **Only a public IPv4 address is sent.** HubSpot can refuse a submission with `INVALID_IP_ADDRESS` (its documented error types), and a refusal now costs the visitor their lead. The site has no IPv6 address, so no visitor arrives on one today; if Vercel or the DNS ever adds IPv6, those visitors would go unplaced until HubSpot's acceptance of IPv6 is tested. Reserved addresses place nobody, so they are left out too.
4. **Every HubSpot non-acceptance answers 503**, the status the Sheet's failure used, so the API contract is unchanged (the client only reads `ok`).
5. **The repo copy of the Apps Script and each guide's `emailPointer` are removed** rather than kept dormant (outcome 5). Both are in git; the pointer lines are quoted above in case HubSpot's guide email ever gains per-guide lines.
6. **Nothing reads the Sheet's history** (pre-flight), so nothing had to stay for it.
7. **Copy that promises what HubSpot doesn't do yet:** the five email lines (pre-flight) are true only once HubSpot's two workflows are on: that is the merge gate. Two smaller gaps, known from the #100 session: HubSpot's guide email has no per-guide "Start with…" line, and its call email doesn't name the step picked. Neither is promised on the page.

## Not checked

- A real production submission (it needs the merge, then the merge gate's emails).
- Real HubSpot refusing, failing or hanging: the stand-in did that locally, since probing HubSpot leaves real submissions (build note 61).
- HubSpot's emails as a lead receives them in an inbox (previewed with the test contacts only; see the merge-gate check below).
- Safari, Firefox, iOS and Android.

## For Nate

**Before the merge (the gate):** add the footer address in HubSpot, publish "Website guide follow-up" and "Website call follow-up", switch their two workflows on, then open the PR from `feature/hubspot-only-leads` into `main`.

**After the merge:**

1. **Production test:** one of each lead form on www.nextsketch.com: the guide pop-up, the Guides card, a guide page's box, the call form and the waitlist band. Each lands in its form's **Submissions** (not Spam), in the right lists, and the guide and call ones get HubSpot's email (runbook §Production smoke test).
2. **Owner cleanup** (each changes nothing the site does; the site reads none of them now):
   - In Vercel (`nextsketch` → Settings → Environment Variables), remove `LEADS_SHEET_WEBHOOK_URL` (Production and Preview), `ASANA_ACCESS_TOKEN`, `RESEND_API_KEY` and `NOTIFY_EMAIL`. `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` were never set.
   - Revoke the Asana personal access token and the Resend API key at their providers (and close the Resend account and the Asana "Inbound Leads" project if nothing else uses them).
   - Make the "Inbound Leads" Sheet read-only (archive it; don't delete it).
   - Undeploy the Apps Script web app (Deploy → Manage deployments → Archive), or leave it unused; nothing calls it.
3. **Test data from this unit** (delete or keep, your call):
   - contacts `hello+hs101-card@nextsketch.com` (270977541534), `hello+hs101-call@nextsketch.com` (270977116564) and `hello+hs101-waitlist@nextsketch.com` (270983364733), all marketing contacts;
   - two unreleased guide submissions in the guide form's Spam tab (615754378274, the box; 615752073126, the pop-up), which HubSpot deletes on 2027-03-17.
4. **Decide:** the judgment calls above.

## The merge-gate check (2026-12-17, after Nate said the gate should be done)

Read in HubSpot, nothing changed:

- **The footer address is set** (Next Sketch LLC, 36 North Cass Ave, Unit #5162, Westmont, IL 60559), and "Website guide follow-up" and "Website call follow-up" are **published**. Previewed with the test contacts, both render as built: "Hi Test, here's your copy of The Small Business Guide to Keeping AI in Check:" with that guide's link, and "Hi Test, / Thanks for asking for a 20-minute call. / Reply to this email with a few times that work and we'll set it up.", each with the footer.
- **Book a Call's workflow is on** and sends "Website call follow-up". Re-enrollment is on.
- **The guide form's workflow is on, but sends a different email: "AI Guide Download"** (published 8:27 AM CST, the workflow edited 8:29 AM, both by Carol), not "Website guide follow-up". Re-enrollment is on. Its preview, with a contact whose first name is "Test":
  - the heading reads **"Hello Carol here is how to get hours back with AI, safely."** for two test contacts whose first name is "Test": the greeting holds a token (the editor's thumbnail shows "Hello [first name]"), but not one that reads the lead's first name, so guide leads would be greeted as Carol;
  - it always names and links **The Small Business Guide to Keeping AI in Check**, whatever guide the sign-up was for, so a sign-up on the Growing Your AI or Small Business Guide to AI page gets the wrong guide;
  - its "Book a Call" button links to a HubSpot meetings page (`meetings.hubspot.com/nathan-ivy`), where #84 books calls by email, with no booking link, until the calendar sprint;
  - smaller: the from name is "Nathan Ivy" (the drafts said "NextSketch"), and two images' alt text is "Design sem nome" (an export name), which shows in plain-text mail.
- **So the gate was met for calls, not yet for guides.** Recommendation: point the guide form's workflow back at "Website guide follow-up" (or fix "AI Guide Download": a first-name token, and `ns_guide_name` and `ns_guide_link` tokens in place of the fixed guide) before the merge. Re-enrollment on both means a repeat request gets the email again: Nate's call (#83 left it to the workflows).
- **Done the same day, on Nate's go ("Switch it back"):** in the guide form's editor → Automation (edits to a live simple workflow publish at once), the workflow's "Send email" step now sends **"Website guide follow-up"** again; the workflow page reads "Send Website guide follow-up", **ON**. Nothing else changed: the form was not republished, "AI Guide Download" is untouched (still published, now attached to no workflow), and re-enrollment stays on for both workflows. **The merge gate is met.**

