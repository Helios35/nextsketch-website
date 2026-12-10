# Build Note 49: V4 Unit 03, Book the Call (by Email for Now)

**Date:** 2026-12-09 · **Branch:** `v4/03-book-call` · **Base:** `sprint/v4` @ `ba65f9f` (unit 02 merged, PR #56)
**Status:** COMPLETE, waiting on Nate's review. HubSpot is postponed, so there is no calendar. The form's button and the line under it, and one line of the call email, now say what really happens: we email to set a time. Copy and docs only. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#84** (calls are booked by email until the calendar sprint). Next free row **#85**, next build note **50**.
**Brief:** "V4 Unit 03: Book the Call (by Email for Now)" (2026-12-09, updated the same day), with the updated brief 00 (call O3: not yet) and brief 13.

---

## Pre-flight

- Clean tree on `v4/03-book-call`, cut from `sprint/v4` @ `ba65f9f`.
- The first brief 03 asked for a HubSpot booking link, and the build stopped there to ask for it. Nate then postponed HubSpot and rewrote briefs 00, 03 and 13. This unit follows the rewritten brief. The earlier answer ("Yes, add it": put the booking link in the call email) no longer applies, because there is no link.
- **Before-shots:** the form opened from the hero ("Start a Conversation") and from a `/pricing` tier ("Qualify Your Project"). Each was taken at 360, 768, 1280 and 1920, at the top of the dialog and scrolled to its end, on a production build. They are in `.claude/v4-03-shots/before-*` (gitignored).

## What changed

### The form (owner copy, word for word)

| Where | Was (the board's; comes back with the calendar) | Now |
|---|---|---|
| The button (`MODAL_CALL.submit`) | Pick a time | Book a 20-minute call |
| The line under it (`MODAL_CALL.next`) | Next you pick a time on our calendar. No pitch, no pressure. | Next we email you to set a time. No pitch, no pressure. |

Everything else on the form is as unit 02 shipped it. That includes the heading "Tell us a little, then pick a time." and the success screen ("Got it. Your request is in." / "We'll email you to set a time for the call."). "Book a 20-minute call" is a Rule 3.1 button (#81). "Pick a time" stays allowed for the calendar sprint.

### The call email

| | Was | Now |
|---|---|---|
| Body line (`LEAD_CALL_EMAIL.body`) | If you picked a time, the calendar invite is on its way. If you didn't, just reply to this email with a few times that work and we'll set it up. | Reply to this email with a few times that work and we'll set it up. |

The new line is owner copy. The subject, greeting, openings and sign-off are as build note 48 lists them (still DRAFT).

### Not changed, on purpose

- **No calendar, no booking link, no booking code.** No placeholder link, no empty calendar step and no switch for later (outcome 3).
- **The lead path is untouched:** the form's fields and checks, the capture route, the Sheet script, the alert, the failure fallback and the escape hatch.
- **`/pricing`'s "...then you book a 20-minute call"** stays the board's. The call is still booked, by email for now.

### Comments brought in line

- `src/content/modal.ts`: the `MODAL_CALL` header, the button and line, and `MODAL_SUCCESS`.
- `src/content/email.ts`: `LEAD_CALL_EMAIL`.
- `qualification-modal.tsx`: the component's doc block and the step-check comment.
- `lead-notify.ts`: `sendCallEmail`.

None of them says unit 03 brings a calendar any more.

### Docs

| File | Change |
|---|---|
| `decision-log.md` | Row #84; the numbering paragraph (next #85); "Still open": the booking calendar, once HubSpot is set up, first; unit 02's item says "until the calendar sprint" |
| `05-business-rules.md` → v3.3 | §1's opening paragraph; Rule 1.9 (the button and line, and a new "After the form" bullet); Rule 4.4 |
| `04-ux-spec.md` → v4.15 | The call form's live-component entry |
| `08-runbook.md` → v2.5 | The V4 smoke test: the new button, no booking step, the email asks for times |
| `02-prd.md` → v3.2 | F2 |
| `03-site-architecture.md` → v3.6 | The V4 flow line |
| `07-technical-spec.md` → v3.0.1 | The call email's description; the business-logic line about the submit click |

A grep of `docs/` and `src/` finds nothing else that says the visitor picks a time on a calendar after the form. The remaining "calendar" mentions are Level 3's description ("CRM, calendar, files") and a diagram's sample inbox row, neither of them a booking.

## Every DRAFT line

**None new.** The three changed lines are owner copy. The DRAFT lines from build note 48 stand as they were.

## Deviations from the brief

1. **The heading keeps "pick a time"**, as the brief says. Together with "Next we email you to set a time", it reads as a promise to set a time, not a calendar. Flagging it only because the coral payoff now sits on words the button no longer uses. **Recommend:** leave it until the calendar sprint.
2. **Docs beyond the brief's list:** `02-prd.md`, `03-site-architecture.md` and `07-technical-spec.md`. Each described "Pick a time" or a unit 03 calendar (the brief's grep instruction).
3. **The build cache had to be cleared once** (`EPERM` unlinking a file in `.next`, most likely OneDrive holding it). No code effect.

## Verification

- **Copy:** in the built form, the button reads "Book a 20-minute call" and the line under it "Next we email you to set a time. No pitch, no pressure." The dialog's visible text, diffed against the before-shot, changed in exactly those two lines.
- **Nothing else moved:** before and after, the top of the form is **pixel-identical** at all four widths from both buttons (8 of 8). The end of the form differs only in the button and line box (4,389 pixels at 768 and up, 4,309 at 360, inside the same box every time). At 360 the button holds one line and the line under it wraps cleanly.
- **A send, end to end:** a production build wired to the local recorder (the repo's real `inbound-leads.gs` on an in-memory sheet, Resend stubbed), never the real Sheet. Step 2 picked, then sent:
  - one row (`call`, `[Call request]`, "Step 2 · Internal Tool", the company, the note, Asked For `call`);
  - Nate's alert `[Call request] Sam Ortiz, Step 2 · Internal Tool`;
  - one visitor email whose body is "Reply to this email with a few times that work and we'll set it up.", with no "calendar", "invite" or "picked a time", and no em dash;
  - the success screen as before.
- **No page promises a calendar:** the text of `/`, `/pricing` and both service routes has no "calendar" except the two non-booking mentions above.
- **Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓.
- **Not checked:** Safari, Firefox, iOS and Android; a real screen reader; the real Sheet and Resend.

## For Nate

- **Open the PR from `v4/03-book-call` into `sprint/v4`.**
- **The calendar sprint** is on the decision log's "Still open" list. It brings back "Pick a time" and its line, and decides what the call email says once there's a calendar.
- **Still yours from unit 02:**
  - The Apps Script redeploy before launch.
  - A yes or a change on build note 48's DRAFT lines.
