# Build Note 61: Website Forms to HubSpot

**Date:** 2026-12-16 · **Branch:** `feature/hubspot-forms` · **Base:** `main` @ `b4b5d75` (PR #70, the share picture)
**Status:** COMPLETE, waiting on Nate's review. Every guide sign-up and call request now reaches its HubSpot form with the hidden contact values, lands in the right HubSpot lists, and still reaches the Google Sheet, which still decides success. Visitors see no change. All four gates green. No PR: Nate opens it, **into `main`**.
**Decision:** **#100**. Next free row **#101**, next build note **62**.
**Brief:** "Website forms to HubSpot" (`Briefs\Brief - Website forms to HubSpot.md` in the OneDrive project folder, 2026-12-16). The brief asks for this note as `Website_Forms_HubSpot_BUILD_NOTES.md`; a copy under that name sits beside the brief, and this file is the repo's record.

---

## Pre-flight

- `main` fetched and clean (`b4b5d75`); `feature/hubspot-forms` cut from it (the brief's own example name).
- Read: `CLAUDE.md` / `AGENTS.md`, the Next 16 docs for `after()` (it takes a promise, `node_modules/next/dist/server/after/after.d.ts`) and `next/script`, the lead pipeline (`route.ts`, `schema.ts`, `qualify.ts`, `lead-delivery.ts`, `lead-format.ts`, `guide-signup.ts`), and `docs/07` and `08`.
- **Every form that collects a lead, and how it submitted before this unit** (all through one seam, `submitQualification` → `POST /api/qualify` → `deliverLead`, which writes the Sheet through the Apps Script webhook and gates success on it):
  1. **Guide sign-up**, `kind: "guide"`, from three places, all through `useGuideSignup` and `GuideSignupForm`: the pop-up (`guide-offer.tsx`, root layout), the Guides page's big card (`guide-feature.tsx`), and each guide page's box (`guide-gate.tsx`).
  2. **The call form ("Book a Call")**, `kind: "call"`, the modal (`qualification-modal.tsx`).
  3. **The waitlist band**, `kind: "waitlist"`, on Home under What we build (`waitlist-band.tsx`). **Not listed in the brief** (a judgment call, below).
- **HubSpot, read before any code** (the HubSpot connector, read-only): portal `52391494` on the `na1` data center (its tracking loader says `data-hsjs-hublet="na1"`); the properties `ns_lead_form` (dropdown: `website_guide`, `website_talk_to_us`, `meta_guide_form`, `meta_call_form`), `ns_guide_name` and `ns_guide_link` (text) exist, and `ns_guide` does not (archived, as the brief says); the lists filter on `ns_lead_form` only (Guide downloads: `website_guide` or `meta_guide_form`; Talk-to-us requests: `website_talk_to_us` or `meta_call_form`; Emailable leads: any value, unsubscribers excluded). The forms' fields (seen in the editor, in Nate's Chrome): the guide form had First Name and Email; Book a Call had "Which step are you looking at?" (`step_of_interest`, options with generated values whose labels match the site's), First Name, Email, Company Name and Message. Neither had hidden fields. Both editors said "Saved with unpublished changes".

## What was built

- **`src/lib/hubspot.ts`**: the public HubSpot values in one place: `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_IDS` (`guide`, `call`), the tracking script address, `hubSpotSubmitUrl()`, the `ns_lead_form` values (`HUBSPOT_LEAD_FORM`) and `HUBSPOT_STEP_OPTIONS` (each `StepChoice` to `step_of_interest`'s generated option value). No env vars: every value is public (the portal ID is in the tracking script's own address), so a preview behaves like production with no setup.
- **`src/lib/lead-hubspot.ts`** (server-only): `toHubSpotSubmission()` builds the body for the v3 unauthenticated endpoint (`POST https://api.hsforms.com/submissions/v3/integration/submit/{portal}/{formId}`, `fields` with `objectTypeId: "0-1"`, `submittedAt`, `context`); `hubSpotContextOf()` reads the visitor's `hubspotutk` cookie from the request and the `page` the browser sent, leaving out any value HubSpot would refuse (a token that isn't 32 hex characters, an address that isn't http(s)), since HubSpot refuses a whole submission over one bad context value; `sendLeadToHubSpot()` posts it with an **8s timeout**, logs a refusal (status and HubSpot's error types only, never values) or a failure under `lead-hubspot:`, and **never rejects**. A waitlist entry returns without sending.
- **`src/app/api/qualify/route.ts`**: after validation, `after(sendLeadToHubSpot(payload, hubSpotContextOf(request, payload.page)))`, before `deliverLead`. The send starts at once, beside the Sheet write, and `after()` keeps the function alive until it settles, so **the response never waits on HubSpot**, and the Sheet's verdict is untouched. It runs whatever the Sheet says (a builder call, below). A refused entry (honeypot, sub-3s, malformed) never reaches it.
- **`src/lib/schema.ts`**: every kind takes an optional `page: { url (≤2048), title (≤512) }`, with `.catch(undefined)`, so a missing or malformed value is dropped, never a reason to refuse a lead. The Sheet and Asana don't read it.
- **`src/lib/qualify.ts`**: `submitQualification` adds `page: { url: location.href, title: document.title }` to every entry, at the one seam every form submits through.
- **`src/components/hubspot-tracker.tsx`**, mounted in the root layout beside the Apollo tracker: `next/script` with HubSpot's loader (`https://js.hs-scripts.com/52391494.js`, `id="hs-script-loader"`, `afterInteractive`). Every link on the site is a plain `<a>`, so every page is a full load and the tracking code counts each page itself; client-side page views are not needed (a first version pushed them, then was removed when the check below showed they never fire).
- **`data-hs-do-not-collect="true"`** on the guide form (`guide-signup-form.tsx`, all three surfaces), the call form and the waitlist form. HubSpot's "collect data from website forms" is on for the account (its loader includes `collectedforms.js`, which watches for new forms, modals included, and skips a form carrying that attribute, read from its source); without it every site form would reach HubSpot a second time as a "non-HubSpot form". Invisible: no style reads it.
- **`src/lib/lead-delivery.ts`**: only its comment, which said there was no HubSpot path.

### The values each submission carries

| HubSpot field | Guide form ("Keeping AI in Check Guide") | Book a Call |
|---|---|---|
| `email` | the email | the work email |
| `firstname` | the first word of the name | the first word of the name |
| `lastname` | the rest of the name (left out for a one-word name) | the same |
| `ns_lead_form` | `website_guide` | `website_talk_to_us` |
| `ns_guide_name` | the guide's `title` | not sent |
| `ns_guide_link` | `https://www.nextsketch.com` + the guide's `pdf` | not sent |
| `company` | not sent | the company |
| `step_of_interest` | not sent | the step's option value (`HUBSPOT_STEP_OPTIONS`) |
| `message` | not sent | the note, when there is one |
| context `hutk` | the `hubspotutk` cookie, when set | the same |
| context `pageUri`, `pageName` | the page's address and title | the same |

**Where the guide's name and link come from:** the guide's own entry in `GUIDES` (`src/content/guide.ts`): `guideOf(payload)` finds it by the sign-up's slug (a sign-up naming none is The Small Business Guide to AI, as everywhere else), `ns_guide_name` is its `title`, `ns_guide_link` its `pdf` on the live site. A new guide added the normal way (a `GUIDES` entry, its files) sends its own name and link with no other change, and HubSpot accepts any text in both.

**Renamed:** nothing. `ns_guide` (archived) is not used anywhere.

## The HubSpot side

**The first preview test hit the brief's stop condition.** Both forms answered 2xx, but HubSpot kept only the fields on the form: the guide test kept First Name and Email, the call test Company, First Name, the step, Message and Email; Last Name and every `ns_` value were absent from each submission's content. I stopped and reported. **Nate: "You add them."** In each form's editor (Nate's Chrome):

- **Keeping AI in Check Guide:** Last Name, Guide name, Guide link and Lead form added as **hidden** fields; Lead form's default **Website guide**. Published.
- **Book a Call:** Last Name and Lead form added as **hidden** fields; Lead form's default **Website talk to us**. Published.
- Lead form keeps the property's four options. Nothing else was touched: no field, list, email, workflow or setting. Both editors had "unpublished changes" before I started; HubSpot shows no list of them, and the draft's fields and words matched each live form's preview, so publishing them went ahead with the fields (told to Nate before his go).

**Preview submissions go to HubSpot's Spam** as "Unregistered Site Domain": the preview's `vercel.app` address is not one of the account's site domains. A probe naming `https://www.nextsketch.com/` as its page went through as a normal submission, so production pages pass. For the re-test I **released my two test submissions from Spam** (each form's Spam tab → Release; the guide form's one workflow is off and the lists feed nothing, so no email went out).

**Other HubSpot actions, each on Nate's yes:** a deliberately bad-email probe of the endpoint (to see whether it rejects off-form fields without making a contact) returned 200 and left a contactless submission on each form; Nate said delete them, and I did.

## Checks

**Gates (final tree):** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ (the same 13 routes, every page still prerendered) · `npm run banned-terms` ✓ (112 files).

**Local, against a production build** (`next start` :3101 with the Sheet webhook pointed at a recorder that runs the repo's real `scripts/inbound-leads.gs` in a Node `vm`, and HubSpot's host redirected to the same recorder by a `--require` preload, so the app code has no test hook; scripts in the session scratchpad):

1. **API, 105 checks:** each of the three guides sends the guide form with its own name and link, the names split, the cookie and page context, no stray fields, and still writes the Sheet upsert (without `page`); a sign-up naming no guide is The Small Business Guide to AI; every call step maps to its option value, the note only when given; the waitlist never reaches HubSpot; bad context values are dropped and a malformed `page` never costs the lead; a honeypot or sub-3s entry reaches neither destination; HubSpot answering 400, 500, dropping the connection or hanging leaves the visitor's `ok: true` unchanged and the Sheet row written, and the hang did not hold the response (4ms); with the Sheet down the visitor gets the honest 503 and HubSpot still gets the lead. 8 of 9 runs passed every check; one run, right after a server restart, missed one check I did not capture and could not reproduce in 8 more runs.
2. **Logs:** each failure logs once, with the status or error type only: `HubSpot refused the guide submission (400: INVALID_EMAIL)`, `(500)`, `failed (TypeError: fetch failed)`, `failed (TimeoutError: …)` at 8s.
3. **Real UI, 55 checks** (headless Chrome, HubSpot's hosts blocked so nothing reached the account): the tracking tag on all ten routes and the 404, every form opted out of collection, the Guides card (PDF downloads, the page's address and title and the cookie arrive), a guide page's box (no download, its own guide), the pop-up with HubSpot failing (the guide still downloads), the call form with HubSpot hanging (the confirmation in about 110ms); links are full page loads; no console errors beyond blocked third-party loads.
4. **The forms look the same:** every form screenshot, idle, at 1280 and 390 (the Guides card, a guide page's box, the waitlist band, the pop-up, the call form) compared with a `main` build pixel by pixel: 9 of 10 identical. The tenth, the pop-up at 1280, differed only because my local `main` build never drew the pop-up's cover (it made no request for it); the live site draws it, as the branch does.
5. **HubSpot's tracking code, live, on a page load** (no submission): it loads its loader, analytics, form collector and banner script, sends its page view, and sets `hubspotutk`, `__hstc`, `__hssc` and `__hssrc`. No cookie banner or chat appears; it adds one hidden frame (`display: none`, 0 by 0).

**On the preview** (`feature/hubspot-forms`, redeployed after Preview got the Sheet variable; through Nate's Chrome, test emails `hello+hubspot-test-guide@nextsketch.com` and `hello+hubspot-test-call@nextsketch.com`):

6. Both forms showed the visitor the same result as before (the guide opened; "Got it. Your request is in."), no console errors, the tracking tag and `hubspotutk` present.
7. **The Sheet got both, twice:** rows for the two emails, then updated in place by the re-test (the second guide and note added with dates), no extra rows.
8. **HubSpot accepted each** (no `lead-hubspot:` log line; only the expected Asana and Resend skips, unset on Preview).
9. **After the hidden fields, stored on the contacts:** the guide contact has First Name, Last Name "Test Guide", `ns_lead_form` `website_guide`, `ns_guide_name` "The Small Business Guide to Growing Your AI" and its live link; the call contact has Last Name "Test Call", company, message, `step_of_interest` = Step 2's option and `ns_lead_form` `website_talk_to_us`. Each conversion is named "{page title}: {form name}", and each contact has a first page from the tracking cookie.
10. **The lists:** the guide contact is in Guide downloads and Emailable leads, the call contact in Talk-to-us requests and Emailable leads.

## Deviations from the brief

- **The HubSpot forms were changed** (hidden fields added, both published), which the brief's guardrails rule out, after the stop-and-report the brief asks for and on Nate's go.
- **`LEADS_SHEET_WEBHOOK_URL` is set for Preview too** (Nate's OK), so the Sheet half of the preview test could run. Previews now write real rows.
- **The preview tests reached HubSpot only by release from Spam** (unregistered domain), not by the forms alone.

## Judgment calls (each waiting on a yes or a change)

1. **The waitlist band is not sent to HubSpot.** It is a lead form the brief doesn't list, there is no HubSpot form for it, and the code calls it interest in a product, not a lead. It still goes to the Sheet. Recommendation: leave it out until there is a HubSpot form for it.
2. **The name split:** first word to First Name, the rest to Last Name, as every greeting the site sends already uses the first word. The Sheet keeps the name as typed.
3. **HubSpot gets the lead even when the Sheet fails.** The visitor sees the honest failure and may retry; HubSpot may then hold two submissions for the same contact. Chosen so a lead is never lost from both.
4. **`ns_guide_link` always names the live site**, so a link HubSpot emails never points at a preview (the site's own guide email uses the host the form was sent from).
5. **No visitor IP is sent.** HubSpot's submission view warns it "could affect your form analytics" and lists the location as "Invalid country". Easy to add from Vercel's forwarded header; left out because the brief names the cookie, the address and the title.
6. **The opt-out attribute on every form**, so HubSpot's form collection (on for the account) never doubles a submission.
7. **The HubSpot values live in code, not env vars**, since every one is public.
8. **The Lead form defaults** (the form's own value), so a submission to either form lands in its list even if a value were ever missing.
9. **The site now sets HubSpot's cookies** (it was cookieless apart from Apollo's tracker). HubSpot's cookie banner is not switched on, so none shows; whether one is needed is Nate's call.

## Not checked

A real production submission (the preview stands in; production pages pass HubSpot's domain check, seen with the probe, not a real lead); Safari, Firefox, iOS and Android; HubSpot's future auto-emails (out of scope).

## For Nate

- **Open the PR from `feature/hubspot-forms` into `main`.** After it deploys, submit one of each on www.nextsketch.com; they should appear in each form's Submissions tab (not Spam) and in the lists.
- **Delete the test data:** the two test contacts (`hello+hubspot-test-guide@nextsketch.com`, `hello+hubspot-test-call@nextsketch.com`), the two Spam test submissions left (615595890508, 615637939765, or let HubSpot drop them after 90 days), and the Sheet rows for those two emails.
- **Decide:** keep Preview on `LEADS_SHEET_WEBHOOK_URL` or set it back to Production only; the judgment calls above; and both forms' "Set new contacts as marketing contacts: Off" before HubSpot's marketing emails start.
