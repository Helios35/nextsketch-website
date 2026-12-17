# Technical Spec — NextSketch Website Rebuild

**Version:** 3.4 · **Date:** 2026-12-16 · **Status:** Active (3.4: website forms to HubSpot, decision-log #100: every call request and guide sign-up is also submitted to its HubSpot form, best-effort, after the response (§HubSpot hand-off); HubSpot's tracking code on every page; the payload's `page`; `LEADS_SHEET_WEBHOOK_URL` set for Preview too; `hubspot.ts`, `lead-hubspot.ts` and `hubspot-tracker.tsx` in the tree. 3.3: the share picture, decision-log #99: the root layout sets one `og:image` for every page by its full live address; `public/share-picture.jpg`. 3.2: the V4 production smoke test found that no email arrives, Nathan's alerts included, while the interim sender is in use and `NOTIFY_EMAIL` is not the Resend account's own address; 3.1: V4 unit 13: launch sweep. The V4 site is the as-built site: nine prerendered pages and the 404 (§System overview), the tree as it is on the launch branch, with every dormant file named (§Project structure), and the env vars as Vercel holds them on 2026-12-10: the lead pipeline's four set for Production only, `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` set nowhere (§Environment variables). Nate deployed the #94 Apps Script on 2026-12-10. 3.0.8: the free guide card's browser storage, decision-log #96: the sign-up in `localStorage` for good, the closed card in `sessionStorage` for the visit; no cookie. 3.0.7: `guides/[slug]/page.tsx`, the guide pages, prerendered from `GUIDES` with each guide's whole text in the HTML; `guide-article.tsx`, `guide-pieces.tsx`, `guide-diagrams.tsx`, `rich-text.tsx`, the client gate `guide-gate.tsx` and `src/content/guide-pages/`; the guide sign-up's `download: false` and the form's `gate` tone, decision-log #95. 3.0.6: `guides/page.tsx`, `guide-feature.tsx`, `more-guides.tsx`, `guide-signup-form.tsx`, `inner-page.tsx`, `accented.tsx` and `src/lib/guide-signup.ts`, the guide sign-up's one client path, decision-log #93; `next.config.ts` gives every guide's PDF its headers; 3.0.5: `what-we-do-section.tsx` (a client component), `src/content/what-we-do.ts`, `intake-triage-diagram.tsx`, `product-support-diagram.tsx` (was `product-team-diagram.tsx`), decision-log #91; 3.0.4: Home's V4 sections, `HOME_QUESTIONS` in `faq.ts`, `ProcessPhases`, and the levels band dormant, decision-log #90; 3.0.3: the three step pages, their redirects in `next.config.ts`, `step-pages.ts` and `arrow-link.tsx`, decision-log #88; 3.0.2: `faq-section.tsx` live again as the questions pattern, and `pricing.ts` keyed by step, decision-log #85 and #87; 3.0.1: calls are booked by email until the calendar sprint, decision-log #84: the call email asks for times; no booking tool is integrated; 3.0: the call form and one person, one lead, decision-log #82 and #83: the `call` kind, the Sheet upsert and its Asked For column, the reply the site reads, the call email once per person and Nathan's alert every time; the email-first kinds, `lead_id`, `updateLead` and `notifyFollowup` retired (§Data model, §API design, §Delivery seam, §Notification, §Business logic); 2.9.1: `src/content/steps.ts` joins the tree as the one place a price lives, and `PRICES` reads from it, decision-log #79; 2.9: the Work files dormant in the tree, decision-log #78; `PRICES` holds one monthly per offer, #77; 2.8: the free guide card, decision-log #76: the `guide` kind, its Sheet row and Asana task, the guide email in place of the auto-reply (linked from the request's origin), the PDF's headers in `next.config.ts`, `guide-offer.tsx`, `src/content/guide.ts`, `src/lib/guide-offer.ts` and `public/guides/`; 2.7: the email-first modal, decision-log #65 as amended the same day: the `quick` and `followup` kinds, step 1's two names, the lead ID, the Sheet update and the follow-up alert; 2.6: the About team, decision-log #63 and #64: `team-avatar.tsx`, `use-loop-video.ts`, `public/team/`, the portrait placeholder deleted; 2.5: the waitlist band's third payload kind, `waitlist`, decision-log #58, and the two offerings' tree, #53; 2.4: `hero-cta.tsx` left the tree, folded into `<Button>`, build-note 34): reconciled to the as-built lead pipeline (Sprint 03 doc audit); route count and project structure updated for the service routes (#30); the scroll-scrubbed video components and their engine removed from the tree (#46); styling, fonts, motion and the hero loop's assets reconciled to the fin Zen Linen dark rebrand (#47 to #50)
**Answers:** How is it built?
**References:** `05-business-rules.md` (logic to implement) · `06-taxonomy.md` (names/values) · `08-runbook.md` (ops) · Live code: `src/app/api/qualify/route.ts`, `src/lib/{schema,lead-delivery,lead-format,lead-notify,lead-hubspot,hubspot,qualify}.ts`, `scripts/inbound-leads.gs`

> **Reconciliation tags (Sprint 03 audit, 2026-06-22):** **CURRENT** (true as-built) · **CHANGED** (rewritten to as-built) · **DEFERRED** (not shipped). The Sprint 02 ⚠ flag notes (integrations, env, API, data model) are now **rewritten into the as-built spec below** and the flags retired. Where this doc and the code disagree, the **code wins** — this spec was traced from it.

> **REVIEW NOTES**
> 1. *(closed)* **Email provider** — **Resend** was chosen and is live (account owner-owned). Used for **notification only** (the visitor's call or guide email + Nathan's alert; the auto-reply until #82), not as the lead record.

---

## System overview — **CHANGED**

**Nine statically-prerendered pages and the 404** (V4): the dark scrolling home page, `/pricing` (decision-log #23, 2026-08-25), the **three step pages** `/services/ai-strategy-setup`, `/services/internal-tool` and `/services/agentic-systems` (#88), `/guides` (#93) and **a page per guide** under `/guides/<slug>` (#95; three guides, built by `generateStaticParams`), with **exactly one serverless API route** for lead submission (`POST /api/qualify`). The two old service routes, `/services/product` and `/services/agentic-system`, are **308 permanent redirects to Step 3** in `next.config.ts` (#88), config only. *(Before V4: four pages, the home page, `/pricing` and those two service routes, #30.)* Adding routes did **not** add a server surface: every page prerenders to static HTML at build and sells nothing. **No database, no auth, no CMS, and no backend beyond that one route — ever** (decision-log #8, unchanged by #23). Content is code (typed constants in `src/content/*.ts`), since canonical copy is locked and changes are owner decisions. The durable lead record is an external **Google Sheet** (+ a best-effort Asana task); the site stores nothing server-side.

## Tech stack — **CURRENT** (versions as-built)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript) · React 19 | `/api/qualify` is a Route Handler using native `Request`/`Response` and `after()` from `next/server` |
| Styling | **Tailwind CSS v4** | **CHANGED (decision-log #47, #48).** The token layer is `src/app/globals.css`: fin's Zen Linen **dark** values (the only theme; no light set, no toggle) as raw custom properties on `:root`, republished into Tailwind's namespaces by an `@theme inline` bridge, the way fin builds it. Tailwind's stock colour, radius, shadow, text-shadow and drop-shadow namespaces are cleared first (`initial`), so only the site's tokens compile and a component never writes a hex (`06-taxonomy.md` §5). Every radius step derives from one `--radius` token (#48), so a bare `rounded` compiles to nothing. `color-scheme: dark` renders native UI dark |
| Animation | CSS keyframes, `motion-safe`-gated | The live hero + modal use CSS keyframes (no `motion/react` import: the `no-restricted-imports` rule). The design system binds the redesign sections to the same contract (`04-ux-spec.md` §Motion), so `motion` (Framer) is installed but has no planned consumer; uninstalling it is a future cleanup call. **CHANGED (#47):** fin's motion rule binds, with every animation at 200ms or less (the marquee is ambient and exempt), and one `prefers-reduced-motion: reduce` block in `globals.css`'s base layer sets every transition to 0s and every animation to 0.01ms (so `animationend` still fires) site-wide, so no component has to remember |
| Fonts | `next/font/google` | **CHANGED (decision-log #47).** **Inter** (`--font-inter`: the interface, body and every figure) + **Playfair Display** (`--font-playfair-display`, normal and italic: display headings and the brand voice) + **JetBrains Mono** (`--font-jetbrains-mono`: labels), loaded in `layout.tsx` and mapped to `font-sans` / `font-serif` / `font-mono` in `globals.css`; self-hosted at build, zero layout shift (decision-log #1). Space Grotesk is retired |
| Email | **Resend** (`resend` SDK) | The visitor's call or guide email (once per person, #83) + Nathan's alert (every time) — **best-effort notification**, via `after()` (Rule 2.5) |
| Lead record | Google Apps Script web-app webhook (Sheet) + Asana REST API | Plain `fetch` POSTs — **no SDK dependency added** |
| CRM | **HubSpot** form submissions (#100) | Plain `fetch` to HubSpot's unauthenticated forms endpoint, best-effort, after the response; no key, no SDK |
| Validation | **Zod v4** | Discriminated-union schema for the lead payload, shared client/server (`src/lib/schema.ts`) |
| Analytics | `@vercel/analytics`; HubSpot's tracking code (#100) | Vercel's is cookieless; HubSpot's loads after hydration on every page and sets `hubspotutk`, `__hstc`, `__hssc` and `__hssrc` |
| Hosting | **Vercel** (production = `main`; branches = preview) | |
| Repo | GitHub **`Helios35/nextsketch-website`**, **private** (decision-log #2) | `main` is production |

## Data model — **CHANGED** (no database; the Zod union is the contract, the Sheet is the record)

**No database** (decision-log #8). The durable record is the **Google Sheet "Inbound Leads"** (system of record) plus a best-effort **Asana** task. The **Zod discriminated union** (`src/lib/schema.ts`) is the de-facto data contract. **Since decision-log #82 (V4) there are three kinds:** `call`, the call form's request (the lead); `guide`, a guide sign-up's name and email, from the pop-up (#76), the Guides page's big card (#93) or a guide page's box (#95), naming its guide (a lead); and `waitlist`, the Services waitlist band's email (#58; not a lead, but the same seam). The email-first form's `quick` and `followup` (#65) **retired with #82**; their values stay exported because the Sheet's older rows hold their labels and the dormant step 2 copy is typed by them.

```
LeadPayload = CallPayload | WaitlistPayload | GuidePayload   // on `kind`

CallPayload {                 // #82: the call form
  kind: "call"
  step: "step_1" | "step_2" | "step_3" | "not_sure"   // required; "Not sure yet" counts (D10)
  name: string (1..100); email: valid email; company: string (1..100)
  details?: string (1..1000)                         // the optional note
  _hp?: ""; _t: number ≥ 3000 (timed from the form opening)
}

GuidePayload {                // #76: the free guide card; the Guides page's big card, #93
  kind: "guide"; guide?: slug in GUIDES (#93; none = the pop-up's guide)
  name: string (1..100); email: valid email
  _hp?: ""; _t: number ≥ 3000 (timed from the card appearing)
}

WaitlistPayload {             // #58
  kind: "waitlist"; email: valid email
  _hp?: ""; _t: number ≥ 3000
}
```

**The page context (#100).** Every kind may also carry `page: { url (up to 2048 characters), title (up to 512) }`, the address and title of the page the form was sent from, which `submitQualification` adds to every entry. Lenient on purpose: a missing or malformed value is dropped (`.catch(undefined)`), never a reason to refuse a lead. Only the HubSpot hand-off reads it; the Sheet and Asana do not.

**Sheet record (the durable row). `toSheetRecord` (`src/lib/lead-format.ts`) flattens every kind into the **same 12 columns, in this order** — so the Apps Script column mapping never branches (`scripts/inbound-leads.gs`; build-note 14):

`timestamp · lead_type · signal · name · email · company · project_type · readiness · authority · validation · details · lead_id`

Stored values are the **display labels** the visitor saw. A call request writes `name`, `email`, `company`, the step's label into `project_type` ("Step 1 · AI Strategy & Setup", "Not sure yet", from the form's own copy) and the note into `details`, under `lead_type: call` and `[Call request]`; the qualifier columns and `lead_id` stay empty. A guide lead fills `name`, `email`, `lead_type: guide` and `[Guide lead]` (#76). A waitlist entry fills `email`, `lead_type: waitlist` and `[Waitlist]` (#58). Rows the email-first form wrote keep their values (`quick`, `partial`, `qualified`, `flagged`, `exploring`, their labels and Lead IDs).

**Sheet upsert (one person, one lead, #83).** A call request or a guide sign-up is sent as `toSheetUpsert`: the record plus `action: "upsert"` and `asked_for: "call" | "guide"`. The script finds the **newest row whose Email matches** (case ignored; waitlist rows never match). No row: it appends one. A row: it updates it in place: `name`, `company` and `project_type` take the new value when it is not blank; a new note is added under the old `details` with its date (`YYYY-MM-DD: note`), so nothing is lost; `lead_type` and `signal` take the new values unless a guide sign-up would downgrade someone who asked for a call; `timestamp`, `email` and `lead_id` never change. Its **Asked For** column (found by its header and added after the last used column the first time, like Lead ID) lists `call`, `guide` or `call, guide`, and **since #94 each guide by its slug**: a guide sign-up's upsert carries `guide: "<slug>"` beside `asked_for: "guide"`, the script records `guide:<slug>` (a call first, then guides in the order taken; a value never twice; an older plain `guide` kept and read by the site as The Small Business Guide to AI), and the record's `details` is "Guide: <title>", dated on a repeat, so the row lists every guide taken. The site sends a guide's email unless that guide is already listed (`askedBefore`, `lead-format.ts`). A script older than #94 ignores the slug and records a plain `guide`, so nothing fails whichever is deployed first; for a row older than the column, it is read from the row's Lead Type (every email-first type and `call` mean "call", `guide` means "guide"). The reply is `{ ok: true, upserted: true, created, asked_before }`. A waitlist entry is still a plain append. **The script still accepts the older bodies** (the plain append and #65's `action: "update"` by Lead ID and Email); since the V4 launch nothing sends the update. A `GET` on the web app's URL shows its `version`, so a redeploy can be checked without writing a row. **Nate deployed the #94 script on 2026-12-10**: the `GET` shows "2026-12-10 V4 upsert, Asked For per guide (#83, #94)".

## API design — **CHANGED**

`POST /api/qualify` — **the only server-side surface.**
- **Accepts:** `LeadPayload` JSON. Validated with `leadPayloadSchema` (the discriminated union). The discriminator enforces the right shape per `kind`; a call request needs a step, a name, an email and a company; every kind requires an empty honeypot and `_t ≥ 3000` (Rule 2.8). The retired kinds (`quick`, `followup`) are refused like any unknown kind. **Server-side re-validation is the security boundary** — honeypot/too-fast/malformed submissions reject here even on a direct POST.
- **Does:** hands the validated entry to `deliverLead` (the durable seam); on a durable success, schedules `after(() => notifyLead(payload, delivery, origin))` so the visitor's email and Nathan's alert run **after** the response is flushed (best-effort; an email failure can never block or reverse the capture). `delivery` is what the Sheet reported (#83); `origin` (`new URL(request.url).origin`) is for the guide email's link. Reports `{ ok }` **honestly** — success only once the entry is durably recorded.
- **Also (#100):** right after validation it starts `sendLeadToHubSpot(payload, hubSpotContextOf(request, payload.page))` and hands the promise to `after()`, so the HubSpot submission runs beside the Sheet write and never holds the response; it never rejects and never changes `{ ok }` (§HubSpot hand-off).
- **Returns:** `200 {ok:true}` (durably recorded) · `503 {ok:false}` (valid but not deliverable — destination unreachable or not yet configured) · `400 {ok:false}` (validation reject or malformed JSON) · `500 {ok:false}` (unexpected thrown error) · `405` (non-POST, Next default). The body is a **generic `{ ok }`** on every rejection — a probe is never told which guard tripped. The client reads `ok` + HTTP-ok and runs Rule 2.7 on anything but `ok:true`. The `lead_id` that step 1 returned retired with #82.
- **No rate limit.** The pre-pivot `429`/"5-per-hour in-memory per IP" was **never implemented** (unreliable on Vercel serverless; build-note 09 §3). There is also no application-level request-body size cap beyond Vercel's platform limit (~4.5 MB) and the schema's field caps. Both sit in the same deferred abuse-hardening bucket.

## Delivery seam — **CHANGED** (`src/lib/lead-delivery.ts`)

`deliverLead(payload): Promise<Delivery | null>` attempts both destinations concurrently (`Promise.allSettled` — one throwing can't short-circuit the other) and **gates success on the Sheet**. `Delivery` is `{ created, askedBefore }` (#83); `null` means the Sheet did not durably record the entry.
- **Google Sheet "Inbound Leads"** — the **durable system of record**. A single `fetch` POST to the owner-provided Apps Script web-app webhook (`LEADS_SHEET_WEBHOOK_URL`): the upsert for a call request or guide sign-up, the plain record for a waitlist entry. Any non-2xx or missing URL resolves `null` → capture reports not-ok (no fake success). Timeout 10s. Chosen over a service account + `googleapis` to add **no dependency** (smallest diff). The upsert's reply is read for `created` and `asked_before`; **a reply without `upserted: true`** (a script older than #83, which appends the record as a row and answers a plain `{ ok: true }`) is logged and counts as a new person: the lead is saved, so it is not a failure; a repeat just isn't merged until the script is redeployed.
- **Asana "Inbound Leads" project** — **best-effort**, for leads only: a waitlist entry is never tasked (decision-log #58, owner direction 2026-10-15). A call request is tasked as `[Call request] <name>, <step>` with the contact details, step and note in the notes; a guide lead as `[Guide lead] <name>` (#76). A repeat gets a task of its own (the Sheet is the one row per person). `POST https://app.asana.com/api/1.0/tasks` with a Bearer token (`ASANA_ACCESS_TOKEN`, `ASANA_PROJECT_ID`). A failure/missing config is logged but **never fails the capture** — the Sheet is the record. Timeout 8s. **No task is made today:** `ASANA_PROJECT_ID` is not set in Vercel (checked 2026-12-10, §Environment variables), so every capture skips the task and logs "ASANA_ACCESS_TOKEN / ASANA_PROJECT_ID not set".
- **Resiliency model (decided in build-note 10):** the Sheet gates success; Asana is best-effort. Every reported success is genuinely, durably recorded; a flaky Asana can't manufacture a false failure for a saved lead. Accepted trade-off: a Sheet-fail/Asana-succeed case reports not-ok, and a retry can create a duplicate Asana task (cheaper than a lost lead; dedupe by hand).
- **Retired with #82:** `updateLead` and `toSheetUpdate` (#65's step 2 update). The script keeps its `update` action; nothing sends it since the V4 launch.

## HubSpot hand-off: **NEW (decision-log #100)** (`src/lib/lead-hubspot.ts`, `src/lib/hubspot.ts`)

`sendLeadToHubSpot(payload, context)` submits a call request or a guide sign-up to its **HubSpot form** through HubSpot's **unauthenticated forms endpoint**, `POST https://api.hsforms.com/submissions/v3/integration/submit/52391494/{formId}` (portal `52391494`, on HubSpot's `na1` data center; no key exists, so nothing can leak). Not the contacts API: HubSpot's lists and its emails trigger on the form submission (the brief's locked decision). A waitlist entry is not sent (no HubSpot form for it).
- **Forms (`HUBSPOT_FORM_IDS`):** every guide sign-up, whichever guide, goes to "Keeping AI in Check Guide" (`9f7017b5-fdc9-42c4-b74d-b9d17db4ba84`); every call request to "Book a Call" (`cb17cbaf-57d0-41b1-bcd9-685400a1c3b6`).
- **Fields** (`toHubSpotSubmission`, all on the contact, object `0-1`): `email`; `firstname` (the name's first word) and `lastname` (the rest, left out for a one-word name); `ns_lead_form` (`website_guide` or `website_talk_to_us`, `HUBSPOT_LEAD_FORM`); for a guide, `ns_guide_name` (its `title`) and `ns_guide_link` (`https://www.nextsketch.com` + its `pdf`, never the request's host), from its `GUIDES` entry through `guideOf`, so a new guide needs no change here; for a call, `company`, `step_of_interest` (the step's option value in `HUBSPOT_STEP_OPTIONS`: HubSpot generated the values, and the options' labels match the site's step labels) and `message` (the note, when given). `submittedAt` is the time in milliseconds.
- **Context** (`hubSpotContextOf`): `hutk` from the request's `hubspotutk` cookie (only a 32-character hex token), `pageUri` and `pageName` from the payload's `page` (only an http(s) address; a blank title is left out). A value HubSpot would refuse is left out rather than sent, because one bad context value fails the whole submission. No `ipAddress` is sent (HubSpot's submission view notes its absence).
- **HubSpot keeps only fields that are on the form.** Both forms carry a **hidden field** for every value above that the visitor doesn't type (added in HubSpot on Nate's go, #100): **Lead form** (its default the form's own value) and **Last Name** on both, **Guide name** and **Guide link** on the guide form. A new value sent from here needs its hidden field on the form first; without one HubSpot drops it with no error.
- **Best-effort, never in the visitor's way:** the route starts it right after validation and hands the promise to `after()`, so it runs beside the Sheet write and the response never waits; it runs whatever the Sheet says; 8s timeout. A non-2xx is logged as `lead-hubspot: HubSpot refused the {kind} submission ({status}: {errorTypes})`, a throw or timeout as `lead-hubspot: the {kind} submission to HubSpot failed ({name}: {message})`; never a value. It never rejects and never changes `{ ok }`. HubSpot answers 200 and checks the data later, so a bad value can also vanish with no log line: the form's Submissions and Spam tabs are the check.
- **Spam:** both forms have HubSpot's bot filtering on. A submission whose page is not on one of the account's site domains goes to the form's **Spam** tab as "Unregistered Site Domain": that is every preview deployment (`*.vercel.app`). Pages on `www.nextsketch.com` pass.
- **Tracking code** (`hubspot-tracker.tsx`, in the root layout): HubSpot's loader `https://js.hs-scripts.com/52391494.js` through `next/script` (`afterInteractive`), on every page. It sets `hubspotutk` (and `__hstc`, `__hssc`, `__hssrc`) on the site's own domain, which is why the route can read it. Every link is a plain `<a>`, so each page is a full load that it counts itself (client-side navigation would need `_hsq` `setPath` and `trackPageView` calls). The loader also brings HubSpot's form collector ("collect data from website forms", on for the account); every site form opts out with `data-hs-do-not-collect="true"`. HubSpot's cookie banner is not switched on, so none shows; the tracking code adds only a hidden frame.

## Notification — **CHANGED** (`src/lib/lead-notify.ts`)

`notifyLead(payload, delivery, origin)` fires up to **two emails via Resend**, concurrently and best-effort (`Promise.allSettled`), only after a durable capture. **The visitor's email goes once per person per thing asked for (#83):** if `delivery.askedBefore` already has this kind, it is skipped. **Nathan's alert goes every time.**
- **Call email** (`sendCallEmail`, `LEAD_CALL_EMAIL`, #82) — to the visitor, the first time they ask for a call: subject "Your 20-minute call with NextSketch", greeting the first word of the name, naming the step they picked (or, for "Not sure yet", saying we'll help them pick), and asking them to reply with a few times that work (#84: calls are booked by email until the calendar sprint). It makes no "two business days" promise. Reply-to is `hello@nextsketch.com`. Builder DRAFT.
- **Alert to Nathan** (`NOTIFY_EMAIL`) for a call request (`sendCallAlert`) — subject `[Call request] <name>, <step>`, with ` (again)` when the person asked for a call before; body: a line saying the person was already in the Sheet and their row was updated (when it was), then name, email, company, step, note and the capture time. Reply-to is the lead's address.
- **Guide email** (`sendGuideEmail`, #76) — to the visitor, the first time they ask for a guide (since #93's amendment for the guide named in the sign-up: its title in the subject and opening, its PDF as the link, its own `emailPointer` line; for The Small Business Guide to AI every word is as below): subject "Your copy of The Small Business Guide to AI", one paragraph greeting the first word of the name and closing on a **link** to `/guides/small-business-guide-to-ai.pdf` on the request's origin (never an attachment), the checklist pointer, the reply line and the sign-off. Reply-to is `hello@nextsketch.com`. Nathan's alert for it (`sendGuideAlert`) is under `[Guide lead] <name>`, tagged ` (again)` on a repeat, with the same "already in the Sheet" line.
- **Waitlist** — the alert only, under `[Waitlist]`, with no visitor email (#58).
- **Retired with #82:** the email-first auto-reply (`LEAD_AUTOREPLY_QUICK`, replaced by the call email) and the step 2 follow-up alert (`notifyFollowup`; its copy is dormant).
- **Sender:** `LEAD_FROM_EMAIL` (verified branded sender) if set, else Resend's interim `onboarding@resend.dev` (decision-log #9 / Decision 3) so email works pre-DNS. HTML user fields are escaped; send errors are logged sanitized (code + status + message, never a raw object). **As of 2026-12-10 `LEAD_FROM_EMAIL` is set in no Vercel environment**, so every email goes from the interim sender. Resend delivers that sender's mail only to the Resend account's own address, so **a real visitor's call email or guide email does not arrive** until `nextsketch.com` is verified in Resend and `LEAD_FROM_EMAIL` is set (`08-runbook.md`). The lead is still saved. **Nathan's alert does not arrive either** (the V4 production smoke test, 2026-12-10: every send answered 403, because `NOTIFY_EMAIL` is not the account's own address), so until then the Sheet is the only notice of a request. Pointing `NOTIFY_EMAIL` at the account's own address brings the alerts back before the domain is verified. V4 books calls by email (#84), so a new caller gets no email from the site meanwhile.

## Business logic implementation — **CURRENT**

- The call form (#82): one screen in `QualificationModal` (form, then success or the Rule 2.7 fallback). The step question is checked first, on the submit button's click ("Book a 20-minute call", #84), before the browser validates the fields. A step button picks its step through `openModal(step)`; a general button picks none. The off-ramp and the step 2 state machine (#65) retired.
- The call form, the waitlist band and the free guide card (#76) share one submit seam (`submitQualification` → `/api/qualify`); downstream code branches on `kind` (Unit 04, #58, #82) — no parallel system. **Since #93 the guide sign-up is one client path in `src/lib/guide-signup.ts`** (`useGuideSignup`: the client-side re-validation, the anti-bot timing from a caller's `startedAt`, the submit, the download after `ok: true`, the `downloaded` mark), used by the pop-up and the Guides page's big card alike, each through `GuideSignupForm`, and since #95 by each guide page's box (`download: false`). Nothing server-side changed: all three send the same `kind: "guide"` payload.
- **The free guide card's storage (#96).** Two browser-storage keys, no cookie, nothing about the visitor (`src/lib/guide-offer.ts`): `localStorage` `nextsketch:guide-offer` holds a sign-up for good (`downloaded`, a guide sign-up anywhere; `form`, a saved call request), which ends the offer and opens every guide; `sessionStorage` `nextsketch:guide-offer-visit` holds `closed` once the card is closed, so the strip shows for the rest of that visit (a browser session: the tab, reloads included) and the card returns on the next. #76's permanent `closed` value is cleared on first run. Both are read through `useSyncExternalStore` (pending on the server and during hydration, so the card and strip never render server-side) and change through one custom event in the tab; a sign-up in another tab arrives through `storage`. Where storage throws, module variables stand in for that page's life.
- **The guide pages' gate (#95).** Each `/guides/{slug}` is prerendered (SSG: `generateStaticParams` over `GUIDES`, `dynamicParams = false`, so any other slug is a 404; a guide in `GUIDES` with no text in `src/content/guide-pages/` fails the build). **The whole guide is in the served HTML** (D13): the open part, the rest, the rebuilt diagrams' words and the PDF link. The client gate (`GuideGate`) only hides the rest from people: while locked it carries `data-locked` (15rem tall, faded by a CSS mask), `aria-hidden` and `inert`, with the name and email box after it. **The box submits through the guide sign-up path** (`useGuideSignup(..., { download: false })` → `submitQualification` → `/api/qualify` as `kind: "guide"` naming the guide, #93, #94): on `ok: true` the rest opens and takes focus and the `downloaded` mark is set; nothing downloads. **Asked once:** the gate reads the browser mark (`isGuideSignedUp`) after hydration; before that, **an inline script it renders** sets `<html data-guide-open>` when the mark is `downloaded` or `form` (`GUIDE_OFFER_KEY`, `SIGNED_UP_MARKS`), and `globals.css` opens the rest and hides the box off that attribute, so a signed-up reader's page never flashes the box or jumps at hydration (checked with the JS chunks blocked). No cookie, nothing new stored. The PDF stays `noindex` (`next.config.ts`). Search markup for gated text (e.g. a paywalled-content schema) and a sitemap are not in this unit (the brief's out-of-scope list).
- **The submit seam adds the page (#100):** `submitQualification` sends `page` (the address and title the visitor is on) with every entry, for HubSpot. Every site form (`GuideSignupForm` on all three guide surfaces, the call form, the waitlist band) carries `data-hs-do-not-collect="true"`, so HubSpot's form collection never captures it a second time.
- Language rules (§3): all copy in `src/content/*.ts`; a CI check greps the built output for Rule 3.2/3.4 banned terms and fails the build on a hit.

## Auth and permissions — **CURRENT**

None. All public. `/api/qualify` is the only mutation surface, protected by the Rule 2.8 guards. The no-backend invariant (decision-log #8) is binding: anything that appears to need a database, login, or a second server surface stops and returns to the owner.

## Error handling — **CURRENT**

- API: structured JSON errors, no stack traces to the client; failures `console.error`-logged for Vercel (sanitized — `name: message`, never the raw thrown value).
- Client: a non-2xx / network failure → Rule 2.7 preserve-and-fallback UI. The free guide card, and since #93 the Guides page's big card, downloads the PDF only on `ok: true` (#76). **Since #93's amendment a guide sign-up names its guide** (`guide`, a slug in `GUIDES`; optional, and a sign-up naming none, such as a page cached from before, means the pop-up's guide; an unknown slug fails validation). The guide email takes that guide's title in its subject and opening, links that guide's PDF and carries its `emailPointer`; Nate's alert and the Asana task name it (`guideOf`, `lead-format.ts`). **The Sheet records which guide since #94** (Sheet upsert, above): the one-email rule counts per guide, so a person who took one guide still gets the email for another, and Nate's repeat line names each guide by title.
- Global: Next.js error boundary + custom 404 (PRD F12).
- Sheet-side: the Apps Script appends the row **then** returns 200; any error throws → non-2xx → site reports not-ok (no catch-and-return-200). Formula injection is neutralized on write (apostrophe-prefix on `= + - @`). (build-note 14.)

## Dependencies and integrations — **CHANGED**

Resend (email — best-effort, via `after()`) · `next.config.ts` `headers()`: each guide's PDF is served `Content-Disposition: inline` under its own title as the filename (for example `filename="The Small Business Guide to AI.pdf"`) and `X-Robots-Tag: noindex` (#76; every guide since #93) · `next.config.ts` `redirects()`: the two old service routes, 308 to Step 3 (#88) · **Google Apps Script webhook** (Sheet system of record — plain POST, no SDK) · **Asana REST API** (best-effort task — no SDK) · Vercel Analytics (cookieless → no cookie banner) · Google Fonts via `next/font` (build-time only). **HubSpot** (#100): form submissions, best-effort after the response, and its tracking code on every page (§HubSpot hand-off); no Klaviyo path; no booking tool is integrated (calls are booked by email, #84; a calendar comes in its own sprint once HubSpot is set up, call O3). No cookies → no cookie banner required.

## Environment variables — **CHANGED** (the lead pipeline's are server-only, no `NEXT_PUBLIC_` prefix)

| Var | Purpose | Gating | In Vercel (checked 2026-12-10) |
|---|---|---|---|
| `LEADS_SHEET_WEBHOOK_URL` | Apps Script web-app URL that writes the Sheet row (an append, or since #83 an upsert) | **Durable record — gates capture success.** Unset ⇒ every capture honestly reports not-ok. **Set first.** | Production and Preview (Preview added 2026-12-16, #100) |
| `ASANA_ACCESS_TOKEN` + `ASANA_PROJECT_ID` | Asana "Inbound Leads" task | Best-effort. Unset ⇒ task skipped; capture still succeeds. | Token: Production only. **Project ID: not set** (so no task is made) |
| `RESEND_API_KEY` | Resend auth for the visitor's email + Nathan's alert | Notification only (best-effort). Unset ⇒ emails skipped; lead still captured. | Production only |
| `NOTIFY_EMAIL` | **Recipient of Nathan's alert (`[Call request]`, `[Guide lead]`, `[Waitlist]`)** — distinct from the `hello@nextsketch.com` escape hatch, the reply-to of the visitor's emails | Unset ⇒ alert skipped (the visitor's email unaffected). | Production only |
| `LEAD_FROM_EMAIL` *(optional)* | Verified branded sender (`"NextSketch <hello@nextsketch.com>"`) | Unset ⇒ sends from Resend's interim onboarding domain (decision-log #9), which delivers only to the Resend account's own address; set once DNS verifies. | **Not set** |
| `NEXT_PUBLIC_APOLLO_APP_ID` | The Apollo visitor tracker (`apollo-tracker.tsx`), public by design | Unset ⇒ no tracker. | Production and Preview |

**What that means (2026-12-10).** Production captures leads. Its emails go from the interim sender, which reaches only the Resend account's own address; neither a visitor nor `NOTIFY_EMAIL` is that address, so in the V4 production smoke test no email arrived, Nathan's alerts included (§Notification). **Since 2026-12-16 previews have `LEADS_SHEET_WEBHOOK_URL`** (#100, Nate's OK), so a preview capture writes a real Sheet row and succeeds; the other lead variables stay Production only, so a preview sends no email. (Until then a preview reported not-ok, and the V4 launch's lead tests ran on production, V4 unit 13.) HubSpot needs no variable: its IDs are public and in `src/lib/hubspot.ts`. Values live only in Vercel; none is in the repo.

## Project structure — **CURRENT** (as-built)

```
src/
  app/            layout.tsx (the dark `background` shell, the three
                  next/font families, modal provider; #47; the
                  free guide card, #76; the share picture for
                  every page, `openGraph.images` by its full live
                  address, #99; HubSpot's tracking
                  code, #100),
                  page.tsx (home, V4, #90 to #92: the hero with the
                  trust strip at its foot, then What we do, What we
                  build with the waitlist band under its cards, #58,
                  Process mapping with the phases, Who you work with,
                  Questions and the next step),
                  pricing/page.tsx (the standalone route, #23),
                  guides/page.tsx (every free guide, #93),
                  guides/[slug]/page.tsx (a page per guide, SSG,
                  the whole guide in the HTML, #95),
                  services/ai-strategy-setup, internal-tool and
                  agentic-systems/page.tsx (the three step pages,
                  #88; the old services/product and
                  services/agentic-system redirect to Step 3 from
                  next.config.ts; no /services index),
                  globals.css (the token layer: fin Zen Linen dark,
                  #47; also the hero's all-edge `hero-fade` mask,
                  #50), not-found.tsx (dark since #47), favicon.ico
                  (recoloured, #49),
                  api/qualify/route.ts (the only server surface)
  components/     hero.tsx + hero-loop.tsx + capability-strip.tsx,
                  site-nav.tsx (the Guides button and the menu, #97),
                  site-footer.tsx (the seven links, #97),
                  what-we-do-section.tsx (client, #91),
                  services-section.tsx (What we build: the step
                  cards, #90), manifesto-section.tsx +
                  process-section.tsx (Process mapping and its
                  phases, #90), about-section.tsx + team-avatar.tsx
                  (Who you work with, the flip cards, #63, #92),
                  final-cta-section.tsx (the next step),
                  the diagrams (diagram.tsx + diagram-stage.tsx,
                  the primitives; agentic-diagrams.tsx,
                  product-diagrams.tsx, intake-triage-diagram.tsx,
                  product-support-diagram.tsx,
                  weekly-reporting-diagram.tsx,
                  process-map-diagram.tsx; #60 to #62, #91),
                  pricing-tiers.tsx (the /pricing grid, #25; one
                  tier per step since #85), offer-tab.tsx (a step's
                  tab, #85; its offer form has no live caller),
                  service-page.tsx + service-process.tsx (the step
                  pages' shared layout, #88), service-cta.tsx (a
                  step card's button), arrow-link.tsx (the coral
                  text link, #88), page-glow.tsx (the dotted glow,
                  #68), apollo-tracker.tsx, hubspot-tracker.tsx
                  (HubSpot's tracking code, #100), social-icon.tsx,
                  arrow-icon.tsx, close-icon.tsx, plus-icon.tsx,
                  container.tsx,
                  proof-band.tsx + waitlist-band.tsx (the home
                  bands, #58), guide-offer.tsx (the free guide
                  card, #76), guide-signup-form.tsx (the guide
                  sign-up form, shared by the pop-up and the Guides
                  page, #93), guide-feature.tsx + more-guides.tsx
                  (the Guides page's big card and grid, #93),
                  inner-page.tsx (the inner pages' lockup, measure
                  and close, shared by /pricing, the step pages and
                  /guides, #93), accented.tsx (a heading's coral
                  payoff phrase), guide-article.tsx +
                  guide-pieces.tsx + guide-diagrams.tsx (a guide
                  page's text, its pieces and its rebuilt
                  flowcharts, #95), guide-gate.tsx (the name and
                  email box, client, #95), rich-text.tsx (a
                  guide's **bold** and [link](href) marks),
                  scroll-reveal.tsx,
                  parallax.tsx, section-heading.tsx, brand-wordmark.tsx,
                  faq-section.tsx (the questions pattern, revived
                  by #87; /pricing first),
                  qualification-modal(-provider).tsx (the call form,
                  #82), modal-trigger.tsx, step-mark.tsx (a step's
                  colour mark, #80, #82),
                  button.tsx (variant + size, #26; the hero's `large`
                  size, build-note 34)
                  (DORMANT, on disk, compiled by the gates, imported
                   by no page (traced from every entry point, V4 unit
                   13): work-section.tsx + work-rail.tsx (the Work
                   band, #78); level-mark.tsx + levels-band.tsx (the
                   five levels, #90, D8); service-block-visual.tsx
                   (the old service routes' block visuals, #88);
                   fit-section.tsx, testimonials-section.tsx,
                   hero-section.tsx, sketch-accent.tsx, reveal.tsx,
                   placeholder.tsx (the retired paper plan); delete
                   vs. keep is an open owner call, build-note 08)
  content/        copy.ts (the live site, nav, footer, hero, Home
                  sections and 404 copy; `SITE.url` and
                  `SHARE_PICTURE`, #99; retired-plan copy dormant),
                  steps.ts (the three steps of V4, #79: names,
                  prices, terms, buttons and colour marks; the one
                  place a price lives), pricing.ts (the /pricing
                  tiers by step and its questions, #85, #87),
                  step-pages.ts (the three step pages' content, #88;
                  names, prices and buttons read from steps.ts),
                  services.ts (live: What we build's heading copy and
                  the waitlist band's, #58, #90; dormant exports:
                  SERVICES, PRICES, SERVICE_NEED, SERVICE_PAGE_HREF,
                  SERVICES_CTA, the two offerings, read by no live
                  file), what-we-do.ts (#91), diagrams.ts (every
                  diagram's strings), faq.ts (HOME_QUESTIONS, #90; the
                  old FAQ_ITEMS dormant; the step pages' questions
                  live in step-pages.ts), modal.ts (MODAL_CALL, the
                  success, failure and escape hatch live; the
                  email-first form's copy dormant), email.ts (the
                  call email, the guide email and the alerts; the
                  #65 follow-up alert dormant),
                  guide.ts (the guide list GUIDES, newest first, the
                  pop-up's and the Guides page's copy, #76, #93),
                  guide-pages/ (each guide's words, block by block,
                  in its PDF's order, #95: types.ts, index.ts,
                  copy.ts and one file per guide)
                  (DORMANT: levels.ts, the five levels, #90;
                   service-pages.ts, the two old routes' content,
                   #88; work.ts, the Work band, #78)
  lib/            types.ts (SectionId, ROUTES, STEP_ROUTES, guideRoute,
                  sectionHref, the Step and StepPage types, #79, #88;
                  PricingTier, TeamMember, FaqItem; dormant types for
                  the levels, the offerings and the old service
                  pages), use-loop-video.ts (the looping-clip playback
                  contract, hero and avatars, #64), use-mounted.ts,
                  use-reduced-motion.ts, schema.ts (Zod union),
                  qualify.ts (submit seam), guide-offer.ts (the
                  sign-up mark and the visit's closed card, #96;
                  isGuideSignedUp, "asked once", #93), guide-signup.ts
                  (the guide sign-up's one client path, #93),
                  lead-delivery.ts, lead-format.ts, lead-notify.ts,
                  hubspot.ts (the HubSpot portal, form IDs and
                  values, #100), lead-hubspot.ts (the HubSpot
                  hand-off, #100)
                  (DORMANT: motion.ts)
public/           hero-loop.mp4 + hero-loop-poster.jpg (the hero loop,
                  #46; since #50 the delivered hero-loop-sketch footage
                  and its first-frame poster, byte-identical, installed
                  at these paths), work/ (the #work screenshots, dormant, #78),
                  team/ (the five members' clips {id}.mp4 as delivered +
                  {id}-poster.jpg, #63, #66, #92), placeholders/ (empty
                  since #63 retired the About portrait; the naming
                  convention's home), guides/ (each guide's PDF and
                  cover, {slug}.pdf + {slug}-cover.png, #76, #93, and
                  its pictures in {slug}/, #95), share-picture.jpg
                  (the share picture, #99: the poster cut to
                  1200 by 630)
scripts/          inbound-leads.gs (the Apps Script reference copy; build-note 14)
                  check-banned-terms.mjs (the Rule 3.2/3.4 gate)
```
