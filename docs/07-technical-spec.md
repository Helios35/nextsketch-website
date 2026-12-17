# Technical Spec — NextSketch Website Rebuild

**Version:** 3.5 · **Date:** 2026-12-17 · **Status:** Active (3.5: HubSpot as the only lead destination, decision-log #101: every entry, a waitlist entry included, is submitted to its HubSpot form and the route answers with HubSpot's verdict (§API design, §HubSpot hand-off); the visitor's IP is sent; the delivery seam, notification, the Sheet record, the Apps Script and the `resend` package are gone (§Delivery seam, §Notification); the lead path reads no env var (§Environment variables); `lead-delivery.ts`, `lead-format.ts`, `lead-notify.ts`, `email.ts` and `scripts/inbound-leads.gs` leave the tree. 3.4: website forms to HubSpot, decision-log #100: every call request and guide sign-up is also submitted to its HubSpot form, best-effort, after the response (§HubSpot hand-off); HubSpot's tracking code on every page; the payload's `page`; `LEADS_SHEET_WEBHOOK_URL` set for Preview too; `hubspot.ts`, `lead-hubspot.ts` and `hubspot-tracker.tsx` in the tree. 3.3: the share picture, decision-log #99: the root layout sets one `og:image` for every page by its full live address; `public/share-picture.jpg`. 3.2: the V4 production smoke test found that no email arrives, Nathan's alerts included, while the interim sender is in use and `NOTIFY_EMAIL` is not the Resend account's own address; 3.1: V4 unit 13: launch sweep. The V4 site is the as-built site: nine prerendered pages and the 404 (§System overview), the tree as it is on the launch branch, with every dormant file named (§Project structure), and the env vars as Vercel holds them on 2026-12-10: the lead pipeline's four set for Production only, `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` set nowhere (§Environment variables). Nate deployed the #94 Apps Script on 2026-12-10. 3.0.8: the free guide card's browser storage, decision-log #96: the sign-up in `localStorage` for good, the closed card in `sessionStorage` for the visit; no cookie. 3.0.7: `guides/[slug]/page.tsx`, the guide pages, prerendered from `GUIDES` with each guide's whole text in the HTML; `guide-article.tsx`, `guide-pieces.tsx`, `guide-diagrams.tsx`, `rich-text.tsx`, the client gate `guide-gate.tsx` and `src/content/guide-pages/`; the guide sign-up's `download: false` and the form's `gate` tone, decision-log #95. 3.0.6: `guides/page.tsx`, `guide-feature.tsx`, `more-guides.tsx`, `guide-signup-form.tsx`, `inner-page.tsx`, `accented.tsx` and `src/lib/guide-signup.ts`, the guide sign-up's one client path, decision-log #93; `next.config.ts` gives every guide's PDF its headers; 3.0.5: `what-we-do-section.tsx` (a client component), `src/content/what-we-do.ts`, `intake-triage-diagram.tsx`, `product-support-diagram.tsx` (was `product-team-diagram.tsx`), decision-log #91; 3.0.4: Home's V4 sections, `HOME_QUESTIONS` in `faq.ts`, `ProcessPhases`, and the levels band dormant, decision-log #90; 3.0.3: the three step pages, their redirects in `next.config.ts`, `step-pages.ts` and `arrow-link.tsx`, decision-log #88; 3.0.2: `faq-section.tsx` live again as the questions pattern, and `pricing.ts` keyed by step, decision-log #85 and #87; 3.0.1: calls are booked by email until the calendar sprint, decision-log #84: the call email asks for times; no booking tool is integrated; 3.0: the call form and one person, one lead, decision-log #82 and #83: the `call` kind, the Sheet upsert and its Asked For column, the reply the site reads, the call email once per person and Nathan's alert every time; the email-first kinds, `lead_id`, `updateLead` and `notifyFollowup` retired (§Data model, §API design, §Delivery seam, §Notification, §Business logic); 2.9.1: `src/content/steps.ts` joins the tree as the one place a price lives, and `PRICES` reads from it, decision-log #79; 2.9: the Work files dormant in the tree, decision-log #78; `PRICES` holds one monthly per offer, #77; 2.8: the free guide card, decision-log #76: the `guide` kind, its Sheet row and Asana task, the guide email in place of the auto-reply (linked from the request's origin), the PDF's headers in `next.config.ts`, `guide-offer.tsx`, `src/content/guide.ts`, `src/lib/guide-offer.ts` and `public/guides/`; 2.7: the email-first modal, decision-log #65 as amended the same day: the `quick` and `followup` kinds, step 1's two names, the lead ID, the Sheet update and the follow-up alert; 2.6: the About team, decision-log #63 and #64: `team-avatar.tsx`, `use-loop-video.ts`, `public/team/`, the portrait placeholder deleted; 2.5: the waitlist band's third payload kind, `waitlist`, decision-log #58, and the two offerings' tree, #53; 2.4: `hero-cta.tsx` left the tree, folded into `<Button>`, build-note 34): reconciled to the as-built lead pipeline (Sprint 03 doc audit); route count and project structure updated for the service routes (#30); the scroll-scrubbed video components and their engine removed from the tree (#46); styling, fonts, motion and the hero loop's assets reconciled to the fin Zen Linen dark rebrand (#47 to #50)
**Answers:** How is it built?
**References:** `05-business-rules.md` (logic to implement) · `06-taxonomy.md` (names/values) · `08-runbook.md` (ops) · Live code: `src/app/api/qualify/route.ts`, `src/lib/{schema,lead-hubspot,hubspot,qualify}.ts`

> **Reconciliation tags (Sprint 03 audit, 2026-06-22):** **CURRENT** (true as-built) · **CHANGED** (rewritten to as-built) · **DEFERRED** (not shipped). The Sprint 02 ⚠ flag notes (integrations, env, API, data model) are now **rewritten into the as-built spec below** and the flags retired. Where this doc and the code disagree, the **code wins** — this spec was traced from it.

> **REVIEW NOTES**
> 1. *(closed)* **Email provider** — **Resend** was chosen (account owner-owned) and used for **notification only** (the visitor's call or guide email + Nathan's alert; the auto-reply until #82), never the lead record. **Retired by #101:** HubSpot sends every follow-up, and the site sends no email.

---

## System overview — **CHANGED**

**Nine statically-prerendered pages and the 404** (V4): the dark scrolling home page, `/pricing` (decision-log #23, 2026-08-25), the **three step pages** `/services/ai-strategy-setup`, `/services/internal-tool` and `/services/agentic-systems` (#88), `/guides` (#93) and **a page per guide** under `/guides/<slug>` (#95; three guides, built by `generateStaticParams`), with **exactly one serverless API route** for lead submission (`POST /api/qualify`). The two old service routes, `/services/product` and `/services/agentic-system`, are **308 permanent redirects to Step 3** in `next.config.ts` (#88), config only. *(Before V4: four pages, the home page, `/pricing` and those two service routes, #30.)* Adding routes did **not** add a server surface: every page prerenders to static HTML at build and sells nothing. **No database, no auth, no CMS, and no backend beyond that one route — ever** (decision-log #8, unchanged by #23). Content is code (typed constants in `src/content/*.ts`), since canonical copy is locked and changes are owner decisions. The lead record is **HubSpot** (decision-log #101): each entry is submitted to its HubSpot form, and HubSpot's answer is the visitor's; the site stores nothing server-side. *(Until #101 the record was an external Google Sheet, with a best-effort Asana task.)*

## Tech stack — **CURRENT** (versions as-built)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript) · React 19 | `/api/qualify` is a Route Handler using native `Request`/`Response` (since #101 nothing runs after the response, so `after()` is no longer used) |
| Styling | **Tailwind CSS v4** | **CHANGED (decision-log #47, #48).** The token layer is `src/app/globals.css`: fin's Zen Linen **dark** values (the only theme; no light set, no toggle) as raw custom properties on `:root`, republished into Tailwind's namespaces by an `@theme inline` bridge, the way fin builds it. Tailwind's stock colour, radius, shadow, text-shadow and drop-shadow namespaces are cleared first (`initial`), so only the site's tokens compile and a component never writes a hex (`06-taxonomy.md` §5). Every radius step derives from one `--radius` token (#48), so a bare `rounded` compiles to nothing. `color-scheme: dark` renders native UI dark |
| Animation | CSS keyframes, `motion-safe`-gated | The live hero + modal use CSS keyframes (no `motion/react` import: the `no-restricted-imports` rule). The design system binds the redesign sections to the same contract (`04-ux-spec.md` §Motion), so `motion` (Framer) is installed but has no planned consumer; uninstalling it is a future cleanup call. **CHANGED (#47):** fin's motion rule binds, with every animation at 200ms or less (the marquee is ambient and exempt), and one `prefers-reduced-motion: reduce` block in `globals.css`'s base layer sets every transition to 0s and every animation to 0.01ms (so `animationend` still fires) site-wide, so no component has to remember |
| Fonts | `next/font/google` | **CHANGED (decision-log #47).** **Inter** (`--font-inter`: the interface, body and every figure) + **Playfair Display** (`--font-playfair-display`, normal and italic: display headings and the brand voice) + **JetBrains Mono** (`--font-jetbrains-mono`: labels), loaded in `layout.tsx` and mapped to `font-sans` / `font-serif` / `font-mono` in `globals.css`; self-hosted at build, zero layout shift (decision-log #1). Space Grotesk is retired |
| Email | **None from the site** (#101) | HubSpot sends the guide email, the call email and the alerts from its own workflows and notifications. *(Until #101: Resend, the `resend` SDK, now uninstalled.)* |
| Lead record + CRM | **HubSpot** form submissions (#100, #101) | Plain `fetch` to HubSpot's unauthenticated forms endpoint; the route waits for it (8s bound) and answers with its verdict; no key, no SDK. *(Until #101: an Apps Script webhook to the Google Sheet + the Asana REST API.)* |
| Validation | **Zod v4** | Discriminated-union schema for the lead payload, shared client/server (`src/lib/schema.ts`) |
| Analytics | `@vercel/analytics`; HubSpot's tracking code (#100) | Vercel's is cookieless; HubSpot's loads after hydration on every page and sets `hubspotutk`, `__hstc`, `__hssc` and `__hssrc` |
| Hosting | **Vercel** (production = `main`; branches = preview) | |
| Repo | GitHub **`Helios35/nextsketch-website`**, **private** (decision-log #2) | `main` is production |

## Data model — **CHANGED** (no database; the Zod union is the contract, HubSpot is the record)

**No database** (decision-log #8). The record is **HubSpot** (#101): each entry becomes a submission on its HubSpot form and a contact (§HubSpot hand-off). *(Until #101 the durable record was the Google Sheet "Inbound Leads" plus a best-effort Asana task.)* The **Zod discriminated union** (`src/lib/schema.ts`) is the de-facto data contract. **Since decision-log #82 (V4) there are three kinds:** `call`, the call form's request (the lead); `guide`, a guide sign-up's name and email, from the pop-up (#76), the Guides page's big card (#93) or a guide page's box (#95), naming its guide (a lead); and `waitlist`, the Services waitlist band's email (#58; not a lead, but the same seam). The email-first form's `quick` and `followup` (#65) **retired with #82**; their values stay exported because the dormant step 2 copy is typed by them.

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

**The page context (#100).** Every kind may also carry `page: { url (up to 2048 characters), title (up to 512) }`, the address and title of the page the form was sent from, which `submitQualification` adds to every entry. Lenient on purpose: a missing or malformed value is dropped (`.catch(undefined)`), never a reason to refuse a lead. Only the HubSpot hand-off reads it.

**The Sheet record and the Sheet upsert: RETIRED by #101 (the record).** Until #101, `toSheetRecord` (`src/lib/lead-format.ts`) flattened every kind into the same twelve Sheet columns (`timestamp · lead_type · signal · name · email · company · project_type · readiness · authority · validation · details · lead_id`, the display labels the visitor saw), and a call request or guide sign-up was sent as `toSheetUpsert`, which the Apps Script (`scripts/inbound-leads.gs`) merged into the person's newest row by email, recording what they had asked for in an **Asked For** column (#83; each guide by slug since #94) and answering `{ ok, upserted, created, asked_before }`, which the site read to send each email once per person. `lead-format.ts` and the script left the tree with #101 (git history, last at `0a093ed`; this spec's version 3.4 has the full description). The archived Sheet keeps every row it was sent.

## API design — **CHANGED**

`POST /api/qualify` — **the only server-side surface.**
- **Accepts:** `LeadPayload` JSON. Validated with `leadPayloadSchema` (the discriminated union). The discriminator enforces the right shape per `kind`; a call request needs a step, a name, an email and a company; every kind requires an empty honeypot and `_t ≥ 3000` (Rule 2.8). The retired kinds (`quick`, `followup`) are refused like any unknown kind. **Server-side re-validation is the security boundary** — honeypot/too-fast/malformed submissions reject here even on a direct POST.
- **Does (#101):** submits the validated entry to its HubSpot form, `sendLeadToHubSpot(payload, hubSpotContextOf(request, payload.page))`, and **waits for HubSpot's answer**, which is the visitor's: `{ ok: true }` only once HubSpot accepted the submission (a 2xx). It never rejects: a refusal, a failure or no answer within 8s resolves `false`, already logged (§HubSpot hand-off). Nothing runs after the response: no Sheet write, no Asana task, no email. A rejected entry (validation, honeypot, sub-3s) never reaches HubSpot. *(Until #101 it handed the entry to `deliverLead`, which gated success on the Sheet, scheduled `notifyLead` with `after()` for the emails, and sent HubSpot best-effort in `after()`.)*
- **Returns:** `200 {ok:true}` (HubSpot accepted it) · `503 {ok:false}` (valid, but HubSpot refused it, failed or didn't answer within 8s) · `400 {ok:false}` (validation reject or malformed JSON) · `500 {ok:false}` (unexpected thrown error, logged by name and message only) · `405` (non-POST, Next default). The body is a **generic `{ ok }`** on every rejection — a probe is never told which guard tripped. The client reads `ok` + HTTP-ok and runs Rule 2.7 on anything but `ok:true`. The `lead_id` that step 1 returned retired with #82.
- **No rate limit.** The pre-pivot `429`/"5-per-hour in-memory per IP" was **never implemented** (unreliable on Vercel serverless; build-note 09 §3). There is also no application-level request-body size cap beyond Vercel's platform limit (~4.5 MB) and the schema's field caps. Both sit in the same deferred abuse-hardening bucket.

## Delivery seam — **RETIRED by #101** (was `src/lib/lead-delivery.ts`)

Until #101, `deliverLead(payload)` wrote the entry to the **Google Sheet** through the owner's Apps Script webhook (`LEADS_SHEET_WEBHOOK_URL`, 10s timeout) and **gated success on it**, and opened a best-effort **Asana** task (`ASANA_ACCESS_TOKEN`, `ASANA_PROJECT_ID`, 8s; never made, since the project ID was never set), concurrently with `Promise.allSettled` (resiliency model: build-note 10). **Since #101 HubSpot is the only destination and the gate** (§HubSpot hand-off), and the module is gone. The Sheet is archived, read-only, by Nate after the merge (`08-runbook.md`).

## HubSpot hand-off: **CHANGED (decision-log #101; new with #100)** (`src/lib/lead-hubspot.ts`, `src/lib/hubspot.ts`)

`sendLeadToHubSpot(payload, context)` submits **every entry** to its **HubSpot form** through HubSpot's **unauthenticated forms endpoint**, `POST https://api.hsforms.com/submissions/v3/integration/submit/52391494/{formId}` (portal `52391494`, on HubSpot's `na1` data center; no key exists, so nothing can leak), and resolves whether HubSpot accepted it. Not the contacts API: HubSpot's lists and workflows trigger on the form submission (#100's locked decision, kept by #101).
- **HubSpot alone decides success (#101).** The route waits for this and answers with it. `true` on a 2xx; `false` on a non-2xx, a network failure or no answer within **8s** (`HUBSPOT_TIMEOUT_MS`, `AbortSignal.timeout`, so a hung HubSpot never leaves the visitor waiting without end; HubSpot usually answers in well under a second). It never rejects. **The limit of "accepted"** (the brief's locked decision): HubSpot answers before it checks a submission, so one it later files as spam, or whose value it later drops, was still accepted; reading the contact back would need a key, so the site doesn't.
- **Forms (`HUBSPOT_FORM_IDS`):** every guide sign-up, whichever guide, goes to "Keeping AI in Check Guide" (`9f7017b5-fdc9-42c4-b74d-b9d17db4ba84`); every call request to "Book a Call" (`cb17cbaf-57d0-41b1-bcd9-685400a1c3b6`); every waitlist entry to "Website Waitlist" (`15a1e8c5-0490-4377-bf86-e117eefc1ca0`, #101).
- **Fields** (`toHubSpotSubmission`, all on the contact, object `0-1`): `email`; for a guide or a call, `firstname` (the name's first word) and `lastname` (the rest, left out for a one-word name); `ns_lead_form` (`website_guide`, `website_talk_to_us` or `website_waitlist`, `HUBSPOT_LEAD_FORM`); for a guide, `ns_guide_name` (its `title`) and `ns_guide_link` (`https://www.nextsketch.com` + its `pdf`, never the request's host), from its `GUIDES` entry through `guideOf` (now in `lead-hubspot.ts`), so a new guide needs no change here; for a call, `company`, `step_of_interest` (the step's option value in `HUBSPOT_STEP_OPTIONS`: HubSpot generated the values, and the options' labels match the site's step labels) and `message` (the note, when given). A waitlist entry sends `email` and `ns_lead_form` only. `submittedAt` is the time in milliseconds.
- **Context** (`hubSpotContextOf`): `hutk` from the request's `hubspotutk` cookie (only a 32-character hex token); **`ipAddress` (#101)** from Vercel's `x-real-ip` header (Vercel sets it from the connecting address and does not take it from the visitor; `@vercel/functions`' `ipAddress()` reads the same header, so no package was added), **only a public IPv4 address** (`node:net` `isIPv4`, then private, loopback, link-local, carrier-NAT, multicast, documentation and other reserved ranges left out): the site has no IPv6 address (`www.nextsketch.com` has no AAAA record, 2026-12-17), so every visitor arrives over IPv4, and whether HubSpot takes an IPv6 address is undocumented while a refusal now costs the visitor's lead; `pageUri` and `pageName` from the payload's `page` (only an http(s) address; a blank title is left out). A value HubSpot would refuse is left out rather than sent, because one bad context value fails the whole submission (HubSpot's refusal types include `INVALID_HUTK`, `INVALID_IP_ADDRESS` and `INVALID_PAGE_URI`).
- **HubSpot keeps only fields that are on the form.** Each form carries a **hidden field** for every value above that the visitor doesn't type: **Lead form** on all three (its default the form's own value), **Last Name** on the guide form and Book a Call, **Guide name** and **Guide link** on the guide form. A new value sent from here needs its hidden field on the form first; without one HubSpot drops it with no error.
- **Logs:** a non-2xx is logged as `lead-hubspot: HubSpot refused the {kind} submission ({status}: {errorTypes}). The visitor was shown the honest failure (Rule 2.7); the lead is not in HubSpot.`, a throw or timeout as `lead-hubspot: the {kind} submission to HubSpot failed ({name}: {message}). …`; never a value. A success logs nothing.
- **Spam:** all three forms have HubSpot's bot filtering on. A submission whose page is not on one of the account's site domains goes to the form's **Spam** tab as "Unregistered Site Domain": that is every preview deployment (`*.vercel.app`), which therefore shows the visitor success. Pages on `www.nextsketch.com` pass.
- **HubSpot's side of the follow-ups** (built in HubSpot, owner-owned): one simple workflow per form sends an email after a submission ("Website guide follow-up", whose subject and link fill from `ns_guide_name` and `ns_guide_link`; "Website call follow-up"); the waitlist has none. hello@nextsketch.com gets each form's notifications and the spam digest. All three forms make new contacts marketing contacts, which HubSpot's emails need. One person, one lead (#83) is HubSpot's: it matches contacts by email.
- **Tracking code** (`hubspot-tracker.tsx`, in the root layout): HubSpot's loader `https://js.hs-scripts.com/52391494.js` through `next/script` (`afterInteractive`), on every page. It sets `hubspotutk` (and `__hstc`, `__hssc`, `__hssrc`) on the site's own domain, which is why the route can read it. Every link is a plain `<a>`, so each page is a full load that it counts itself (client-side navigation would need `_hsq` `setPath` and `trackPageView` calls). The loader also brings HubSpot's form collector ("collect data from website forms", on for the account); every site form opts out with `data-hs-do-not-collect="true"`. HubSpot's cookie banner is not switched on, so none shows (Nate's call, 2026-12-16); the tracking code adds only a hidden frame.

## Notification — **RETIRED by #101** (was `src/lib/lead-notify.ts`, `src/content/email.ts`)

**The site sends no email** (#101). HubSpot sends the guide email and the call email from its own workflows, and alerts hello@nextsketch.com with its form notifications (§HubSpot hand-off). *The record:* until #101, `notifyLead` sent up to two emails through **Resend** after the Sheet write, via `after()`: the visitor's call email or guide email once per person per thing asked for (#83, #94), read from the Sheet's reply, and Nathan's alert every time (`[Call request]`, `[Guide lead]`, `[Waitlist]`, to `NOTIFY_EMAIL`). `LEAD_FROM_EMAIL` was never set, so every send went from Resend's test sender, which delivers only to the account's own address: from the V4 launch until #101 no site email reached a visitor or Nathan (the V4 production smoke test, 2026-12-10). The copy (`LEAD_CALL_EMAIL`, `LEAD_GUIDE_EMAIL`, `LEAD_ALERT`) and each guide's `emailPointer` line left the tree with #101; this spec's version 3.4 has the full description.

## Business logic implementation — **CURRENT**

- The call form (#82): one screen in `QualificationModal` (form, then success or the Rule 2.7 fallback). The step question is checked first, on the submit button's click ("Book a 20-minute call", #84), before the browser validates the fields. A step button picks its step through `openModal(step)`; a general button picks none. The off-ramp and the step 2 state machine (#65) retired.
- The call form, the waitlist band and the free guide card (#76) share one submit seam (`submitQualification` → `/api/qualify`); downstream code branches on `kind` (Unit 04, #58, #82; since #101 only to pick the HubSpot form and its fields) — no parallel system. **Since #93 the guide sign-up is one client path in `src/lib/guide-signup.ts`** (`useGuideSignup`: the client-side re-validation, the anti-bot timing from a caller's `startedAt`, the submit, the download after `ok: true`, the `downloaded` mark), used by the pop-up and the Guides page's big card alike, each through `GuideSignupForm`, and since #95 by each guide page's box (`download: false`). Nothing server-side changed: all three send the same `kind: "guide"` payload.
- **The free guide card's storage (#96).** Two browser-storage keys, no cookie, nothing about the visitor (`src/lib/guide-offer.ts`): `localStorage` `nextsketch:guide-offer` holds a sign-up for good (`downloaded`, a guide sign-up anywhere; `form`, a saved call request), which ends the offer and opens every guide; `sessionStorage` `nextsketch:guide-offer-visit` holds `closed` once the card is closed, so the strip shows for the rest of that visit (a browser session: the tab, reloads included) and the card returns on the next. #76's permanent `closed` value is cleared on first run. Both are read through `useSyncExternalStore` (pending on the server and during hydration, so the card and strip never render server-side) and change through one custom event in the tab; a sign-up in another tab arrives through `storage`. Where storage throws, module variables stand in for that page's life.
- **The guide pages' gate (#95).** Each `/guides/{slug}` is prerendered (SSG: `generateStaticParams` over `GUIDES`, `dynamicParams = false`, so any other slug is a 404; a guide in `GUIDES` with no text in `src/content/guide-pages/` fails the build). **The whole guide is in the served HTML** (D13): the open part, the rest, the rebuilt diagrams' words and the PDF link. The client gate (`GuideGate`) only hides the rest from people: while locked it carries `data-locked` (15rem tall, faded by a CSS mask), `aria-hidden` and `inert`, with the name and email box after it. **The box submits through the guide sign-up path** (`useGuideSignup(..., { download: false })` → `submitQualification` → `/api/qualify` as `kind: "guide"` naming the guide, #93, #94): on `ok: true` the rest opens and takes focus and the `downloaded` mark is set; nothing downloads. **Asked once:** the gate reads the browser mark (`isGuideSignedUp`) after hydration; before that, **an inline script it renders** sets `<html data-guide-open>` when the mark is `downloaded` or `form` (`GUIDE_OFFER_KEY`, `SIGNED_UP_MARKS`), and `globals.css` opens the rest and hides the box off that attribute, so a signed-up reader's page never flashes the box or jumps at hydration (checked with the JS chunks blocked). No cookie, nothing new stored. The PDF stays `noindex` (`next.config.ts`). Search markup for gated text (e.g. a paywalled-content schema) and a sitemap are not in this unit (the brief's out-of-scope list).
- **The submit seam adds the page (#100):** `submitQualification` sends `page` (the address and title the visitor is on) with every entry, for HubSpot. Every site form (`GuideSignupForm` on all three guide surfaces, the call form, the waitlist band) carries `data-hs-do-not-collect="true"`, so HubSpot's form collection never captures it a second time.
- Language rules (§3): all copy in `src/content/*.ts`; a CI check greps the built output for Rule 3.2/3.4 banned terms and fails the build on a hit.

## Auth and permissions — **CURRENT**

None. All public. `/api/qualify` is the only mutation surface, protected by the Rule 2.8 guards. The no-backend invariant (decision-log #8) is binding: anything that appears to need a database, login, or a second server surface stops and returns to the owner.

## Error handling — **CURRENT**

- API: structured JSON errors, no stack traces to the client; failures `console.error`-logged for Vercel (sanitized — `name: message`, never the raw thrown value).
- Client: a non-2xx / network failure → Rule 2.7 preserve-and-fallback UI. Since #101 that includes HubSpot refusing, failing or not answering within 8s (the route's 503). The free guide card, and since #93 the Guides page's big card, downloads the PDF only on `ok: true` (#76). **Since #93's amendment a guide sign-up names its guide** (`guide`, a slug in `GUIDES`; optional, and a sign-up naming none, such as a page cached from before, means the pop-up's guide; an unknown slug fails validation). HubSpot gets that guide's title and link (`ns_guide_name`, `ns_guide_link`, through `guideOf` in `lead-hubspot.ts`), which its guide email uses (#101). *(Until #101 the site's guide email, Nate's alert and the Asana task named it, and the Sheet's Asked For counted the one-email rule per guide, #94.)*
- Global: Next.js error boundary + custom 404 (PRD F12).
- HubSpot-side (#101): any non-2xx, network error or timeout → `false` → 503 → Rule 2.7. *(Until #101, Sheet-side: the Apps Script appended the row **then** returned 200, any error threw → non-2xx → not-ok; formula injection was neutralized on write, build-note 14.)*

## Dependencies and integrations — **CHANGED**

`next.config.ts` `headers()`: each guide's PDF is served `Content-Disposition: inline` under its own title as the filename (for example `filename="The Small Business Guide to AI.pdf"`) and `X-Robots-Tag: noindex` (#76; every guide since #93) · `next.config.ts` `redirects()`: the two old service routes, 308 to Step 3 (#88) · Vercel Analytics (cookieless) · Google Fonts via `next/font` (build-time only). **HubSpot** (#100, #101): the only lead destination, its form submissions deciding success, and its tracking code on every page (§HubSpot hand-off); **retired by #101:** Resend (email), the Google Apps Script webhook (the Sheet) and the Asana REST API; no Klaviyo path; no booking tool is integrated (calls are booked by email, #84; a calendar comes in its own sprint once HubSpot is set up, call O3). HubSpot's tracking code sets cookies; its cookie banner is off (Nate's call, 2026-12-16: revisit if the site markets to the EU or UK).

## Environment variables — **CHANGED (decision-log #101)** (the lead path reads none)

| Var | Purpose | Gating | In Vercel |
|---|---|---|---|
| `NEXT_PUBLIC_APOLLO_APP_ID` | The Apollo visitor tracker (`apollo-tracker.tsx`), public by design | Unset ⇒ no tracker. | Production and Preview |

**Since #101 the lead path reads no env var:** HubSpot's portal and form IDs are public and live in `src/lib/hubspot.ts`, so a preview submits like production (into each form's Spam tab). **Read by nothing since #101, for Nate to remove after the merge:** `LEADS_SHEET_WEBHOOK_URL` (Production and Preview since #100), `ASANA_ACCESS_TOKEN`, `RESEND_API_KEY` and `NOTIFY_EMAIL` (Production only); `ASANA_PROJECT_ID` and `LEAD_FROM_EMAIL` were never set (`08-runbook.md` §Environment variables has the record of what each did). Values live only in Vercel; none is in the repo.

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
                  api/qualify/route.ts (the only server surface;
                  HubSpot's answer is its answer, #101)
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
                  email-first form's copy dormant),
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
                  hubspot.ts (the HubSpot portal, the three form IDs
                  and values, #100, #101), lead-hubspot.ts (the
                  HubSpot hand-off, the only lead destination, #101;
                  lead-delivery.ts, lead-format.ts and lead-notify.ts
                  left with #101)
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
scripts/          check-banned-terms.mjs (the Rule 3.2/3.4 gate)
                  (inbound-leads.gs, the Apps Script reference copy,
                   left with #101; git history has it)
```
