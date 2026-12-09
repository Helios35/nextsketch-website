# Build Note 48: V4 Unit 02, The Call Form

**Date:** 2026-12-09 · **Branch:** `v4/02-call-form` · **Base:** `sprint/v4` @ `47b50c8` (unit 01 merged, PR #55)
**Status:** COMPLETE, waiting on Nate's review. The modal is the V4 Qualifier board's one short form. It saves the lead first, and one person is one lead: a repeat email updates that person's Sheet row and gets no second visitor email, while Nate is alerted every time. The Apps Script change came to Nate first and he approved it. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decisions:** **#82** (the short call form), **#83** (one person, one lead). Next free row **#84**, next build note **49**.
**Brief:** "V4 Unit 02: The Call Form" (2026-12-09), under brief 00 (sprint rules).
**Nate must:** redeploy `scripts/inbound-leads.gs` before the V4 launch merge (steps in `docs/08-runbook.md`). It is safe to do now: the live site keeps working.

---

## Pre-flight

- Clean tree. `sprint/v4` pulled to `47b50c8`, and `v4/02-call-form` cut from it.
- Read: brief 02, the Qualifier mock-up (`Mockups\pages\08-qualifier.html`, `screens\full\08-qualifier.png`), build notes 47, 39 and 45, and the whole lead path. That covers `qualification-modal.tsx`, its provider, `modal-trigger.tsx`, `service-cta.tsx`, `src/content/modal.ts` and `email.ts`, `src/lib/schema.ts`, `qualify.ts`, `lead-format.ts`, `lead-delivery.ts`, `lead-notify.ts`, `src/app/api/qualify/route.ts`, `scripts/inbound-leads.gs`, and every caller of `openModal` and `need`.
- **Before-shots:** the old form opened from the hero ("Start a Conversation", nothing picked) and from a `/pricing` tier ("Qualify Your Project", `agentic` ticked), at 360, 768, 1280 and 1920. They are in `.claude/v4-02-shots/before-*` (gitignored).

### The surfaces and their consumers (the gap list)

| Piece | Read by | Gap |
|---|---|---|
| `QualificationModal` | the provider (layout) | two steps, a meter, Skip and an off-ramp → one form |
| `openModal(need?)` | `ModalTrigger` (hero, Final CTA, `/pricing` tiers, service routes), `ServiceCta` (home cards, service rows) | picks an offering box → picks a step |
| `SERVICE_NEED`, `PRICING_NEED`, `ServicePageBlock.need`, `ServicePageContent.need` | the cards, tiers and route CTAs | `QuickNeed` values → `StepNumber` |
| `leadPayloadSchema` | the modal, the waitlist band, the guide card, the route | `quick` and `followup` → `call` |
| `toSheetRecord`, `toSheetUpdate`, `toAsanaTask` | delivery | step 2 update → a per-person upsert |
| `deliverLead`, `updateLead` | the route | boolean → what the Sheet reported |
| `notifyLead`, `notifyFollowup` | the route | one auto-reply → one email per person per kind, an alert every time |
| `markGuideOffer("form")` | the modal | kept, now on the call form's save |
| `HoneypotField`, `fallbackMailto`, `ComposedAnswers`, `HEADING_CLASS`, `CAPTION_CLASS`, `INPUT_CLASS` | the waitlist band, the guide card | unchanged exports |

## The script recommendation, and Nate's answers

Brought to Nate before building against it (the #76 rule), in four questions. **He took each recommendation.**

1. **Upsert by email with an "Asked For" column:** "Yes, build it." A repeat call request or guide sign-up updates that person's row. A new right-hand column records what they asked for ("call", "guide", or both), so the site sends each visitor email once.
2. **A repeat note:** "Keep both, dated." The newest note is added under the old one with its date.
3. **The old offer buttons:** "Both pick Step 3."
4. **The #65 script:** "Yes, it's live." Nate confirmed the October version is deployed. No test touched the real Sheet.

## What shipped

### The form (`kind: "call"`)

| Field | Payload | Required | Sheet column | Copy |
|---|---|---|---|---|
| Which step are you looking at? | `step`: `step_1`, `step_2`, `step_3`, `not_sure` | yes; "Not sure yet" counts | Project / Needs, **as the label** ("Step 1 · AI Strategy & Setup", "Not sure yet") | board |
| Your name | `name` (1 to 100) | yes | Name | board |
| Work email | `email` | yes | Email | board |
| Company | `company` (1 to 100) | yes | Company | board |
| What does your team do by hand that you would like off their plate? (optional) | `details` (1 to 1000) | no | Details | board |
| guards | `_hp`, `_t` ≥ 3000 | | | |

- **One screen**, as the board draws it. The header holds the mono eyebrow "Book a 20-minute call" and the close control. Then the Playfair heading "Tell us a little, then pick a time." (coral "pick a time") and the board's line.
- **The step answers** are four rows. Each has a round radio mark, the step's colour mark (the new `StepMark`: a 10px square with 2px corners, `step-1` blue, `step-2` purple, `step-3` ochre) and the caption from `STEPS` (`stepCaption`), with the board's short line under it. "Not sure yet" has no mark.
- **Then** the three fields, the optional note, the full-width "Pick a time" and the board's line under it.
- **Order of checks:** the step is checked first, on the "Pick a time" click (Enter in a field clicks it too). With none picked, "Pick a step, or Not sure yet." shows under the rows, tied to the fieldset and announced, with focus on Step 1. Then the browser checks the name, email and company.
- **Save first, then:** the success screen (DRAFT, until unit 03 puts the calendar here), or the failure fallback with every answer and the mailto. Back returns to the form with every answer kept.
- **The guide pop-up:** sending the form still ends it for good in that browser (`markGuideOffer("form")`).

**Retired, on disk unused (DORMANT notes in `src/content/modal.ts`):** `MODAL_QUICK`, `MODAL_QUESTIONS`, `MODAL_STEP2`, `MODAL_CONTACT`, `MODAL_CONTACT_HEADING`, `MODAL_PROGRESS`, `MODAL_OFF_RAMP`, `QuickNeed`, and `LEAD_FOLLOWUP_ALERT` in `email.ts`. Out of the code: the `quick` and `followup` kinds, `lead_id` in the API, `updateLead`, `toSheetUpdate`, `notifyFollowup`, `followupAnswers`, `quickNeeds` and `fullName`. The schema still exports the old answer values (`PROJECT_TYPE_VALUES`, `EXPLORING`, `READINESS_VALUES` and the rest), because the dormant copy is typed by them.

### Which step a button picks

| Button | Where | Picks |
|---|---|---|
| "Start a Conversation" | home hero | none |
| Final CTA | home | none |
| "Build With Us" (`ServiceCta`) | home Services cards, both service routes' rows | **Step 3** (Nate's call) |
| "Qualify Your Project", "Let's See if We're a Fit" | `/pricing` tiers | **Step 3** |
| the hero and close CTAs | both service routes | **Step 3** |
| a step's own button | units 04 to 06 | its step |

`SERVICE_NEED` and `PRICING_NEED` keep their names and now hold `3`; `ModalTrigger` and `ServiceCta` take a `step` prop in place of `need`. Both maps retire with their last reader in units 04 to 06.

### The Sheet and the script (#83)

`scripts/inbound-leads.gs` gains `action: "upsert"`, sent for a call request or a guide sign-up (`toSheetUpsert`: the 12-key record plus `asked_for`).

- **Finding the person:** the newest row whose Email matches, with case ignored. Waitlist rows never match, and the waitlist band still appends.
- **No match:** append the row, with **Asked For** set.
- **A match: update the row in place.**
  - Name, Company and Project / Needs take the new value when it is not blank.
  - **A new note goes under the old Details as `YYYY-MM-DD: note`.**
  - Lead Type and Signal take the new values, except that a guide sign-up never downgrades someone who asked for a call.
  - Captured At, Email and Lead ID never change.
  - Asked For becomes "call", "guide" or "call, guide".
- **Asked For** is added after the last used column the first time it is needed, like Lead ID in #65. For an older row, the script reads it from the row's Lead Type: `call` and every email-first type mean "call", and `guide` means "guide".
- **Reply:** `{ ok, upserted: true, created, asked_before }`.
- **Still accepted:** the plain append and #65's `update` by Lead ID. That is what makes it safe to redeploy before launch.
- **`GET` shows a `version`**, so the redeploy can be checked in a browser without writing a row.
- **The site side:** the site reads `asked_before`. A reply without `upserted: true` (an older script, which appends the row) is logged and treated as a new person. The lead is saved, so it isn't a failure; a repeat just isn't merged until the redeploy.

### Nate's alert and the visitor's email

- **Call email** (`LEAD_CALL_EMAIL`, DRAFT), sent the first time a person asks for a call:
  - subject "Your 20-minute call with NextSketch", greeting "Hi <first word of name>,";
  - "Thanks for asking for a 20-minute call. We'll start the call with <step>." ("Not sure yet" gets "We'll help you pick the right step on the call.");
  - "If you picked a time, the calendar invite is on its way. If you didn't, just reply to this email with a few times that work and we'll set it up.";
  - "Nate, NextSketch".
  - No "two business days". It reads true before and after unit 03.
- **Guide email:** unchanged, sent the first time a person asks for the guide.
- **Nate's alert, every time:**
  - subject `[Call request] <name>, <step>`, with ` (again)` when they asked for a call before;
  - body: "Already in the Sheet (asked for a call before). Their row was updated, not added." when it was, then Name, Email, Company, Step, Note and Captured.
  - The guide alert takes the same tag and line.
- **No em dash** in any of them.

## Every DRAFT line, for Nate's yes or a change

1. "Pick a step, or Not sure yet." (the board has no line for it)
2. The success screen: "Got it. Your request is in." / "We'll email you to set a time for the call." (until unit 03)
3. The failure fallback's punctuation, em dashes out, words kept: "That didn't go through. Your answers are safe." and "...Your answers are below. Send them to us directly..."
4. The fallback mailto subject: "Call request: my answers"
5. The call email: subject, greeting, both openings, the body line, "Nate, NextSketch"
6. The alert: `[Call request]`, the labels Name / Email / Company / Step / Note, "(again)", and "Already in the Sheet (asked for {a call / the guide / a call and the guide} before). Their row was updated, not added."

Everything else on the form is board copy, word for word.

## Deviations from the brief, and calls for Nate

1. **The step check comes before the browser's.** Native validation would have flagged an empty name above an unpicked step. Checking the step on the button's click keeps the messages in form order. **Recommend:** keep.
2. **One name field,** as the board draws it. The old form asked first and last; the Sheet keeps one Name column, and the email greets the first word.
3. **A repeat call request gets its own Asana task.** Asana is best-effort and not live. The Sheet is the one row per person. **Recommend:** keep until Asana is wired.
4. **The alert goes on every guide sign-up too,** not only every call request, as it did before. It is tagged "(again)" on a repeat. Say if you'd rather not hear about repeat guide sign-ups.
5. **Step 3's line on the form is the board's own,** "AI agents doing real work in your tools". Home's card says "...real work" without "in your tools". Both are board copy, so `STEPS` keeps Home's and the form keeps its own.
6. **A pre-#65 Sheet** (no Lead ID column) would get Asked For before Lead ID. Both are found by header, so nothing breaks. Yours is on #65, so this won't happen.
7. **No Sheet test touched the real Sheet.** You confirmed #65 is live; everything else ran against the repo's script on an in-memory sheet.
8. **The step mark (`StepMark`) arrived in this unit,** because the form is the first surface to draw one. Units 04 to 07 reuse it.
9. **Between units:** `sprint/v4` now has a "Pick a time" button that leads to a success screen, not a calendar, until unit 03. The board's line under it ("Next you pick a time on our calendar") is ahead of the build for that time. This is expected (brief 00).
10. **Docs beyond the brief's list:** `02-prd.md` (F2, goal 2, a user story, a criterion), `03-site-architecture.md` (the flow, as a V4 paragraph above `main`'s) and `04-ux-spec.md` (the form's live-component entry). They described the form.
11. **Dashes:** no em or en dash in any added line under `src/` or `scripts/`, except one comment that quotes the old `[Lead — …]` label by name.

## Verification

**The script** (`scripts/inbound-leads.gs` in a Node `vm` against an in-memory sheet that drops a leading apostrophe the way Sheets does): **15 of 15** checks.

- The live site's bodies, unchanged:
  - a blank-sheet append writes the header, Lead ID and the row;
  - a step 2 update by Lead ID and email, protecting timestamp and email;
  - an unknown Lead ID throws;
  - waitlist and guide appends (a live-site repeat still appends).
- V4's upsert:
  - a new email appends with Asked For "call";
  - a repeat (different capitals and spaces) updates the row, adds none and dates the second note;
  - blank values leave cells alone;
  - a guide sign-up on a call row stays a call lead with "call, guide", and a call request on a guide row becomes one;
  - rows from before V4 are found and read through their Lead Type, with Asked For added on the right and nothing moved;
  - a pre-#65 sheet gains both columns;
  - waitlist rows never match, and the newest duplicate is the one updated;
  - formula injection stays guarded on append, update and the combined note;
  - a bad upsert throws.
- `GET` shows the version and writes nothing.

**End to end:** a production build wired to a local recorder (the real script on an in-memory sheet, Resend stubbed). Headless Chrome, real mouse and keys, reduced motion. **15 of 15** checks.

- A general button opens with no step and focus on the heading.
- Accessible names: the dialog, the legend, four radios, labelled fields (three required), "Pick a time" and "Close".
- Tab walks step → name → email → company → note → Pick a time → escape hatch, then (the native modal trap) out to the browser and back to Close, with a visible focus.
- No step: the message shows, it is tied to the fieldset, focus is on Step 1, and nothing is sent.
- Space picks a step and the arrows move it. A missing name is held by the browser.
- **Submit:** one row (`call`, `[Call request]`, "Dana Ruiz", the company, "Step 1 · AI Strategy & Setup", the note, Asked For "call"), one visitor email and one alert, with no em dash and no "two business days". The guide pop-up mark is set.
- Esc closes.
- **The same person from `/pricing`:** Step 3 is picked. No new row. The company and step are updated, and the notes read "We retype intake forms.\n2026-12-09: Also our scheduling.". The alert ends "(again)" with the repeat line, and there is no second visitor email.
- **A guide sign-up for that person:** the guide email once and an alert each time. Still one row and still a call lead, Asked For "call, guide".
- **Waitlist:** its own row, alert only.
- **Server guards:** `quick`, `followup`, a honeypot, `_t` 900, no company, no step and a bad step all return 400, and nothing is written.
- A send inside 3s goes to the fallback, never sent.
- **A forced Sheet failure:** the fallback lists every answer and the mailto, and Back returns to the form with them.
- **At 360, 768, 1280 and 1920:** no sideways overflow, a 44px close control, and the end of the form reachable by scrolling the dialog.

Screenshots are in `.claude/v4-02-shots/` (gitignored): `before-*`, `after-*`, `flow/`.

**Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓.

**Not checked:**

- Safari, Firefox, iOS and Android (Chromium only).
- A real screen reader (names read from the DOM).
- The real Sheet and Resend (by design, until your redeploy and the unit 13 smoke test).
- CI, which runs when the PR opens.

## For Nate

1. **Open the PR from `v4/02-call-form` into `sprint/v4`.**
2. **Redeploy the script** (`docs/08-runbook.md`, "Redeploy for V4"): any time before the V4 launch merge. Then open the `/exec` URL: it should show `"version": "2026-12-09 V4 upsert (#83)"`.
3. The DRAFT lines and calls above want a yes or a change (1 and 4 especially).
4. Unit 03 needs **the booking link** (call O3: HubSpot's free meetings link, 20 minutes) in the project folder before it starts.
