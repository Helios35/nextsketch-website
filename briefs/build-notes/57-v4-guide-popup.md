# Build Note 57: V4 Unit 11, Guide Pop-up Change

**Date:** 2026-12-10 · **Branch:** `v4/11-popup` · **Base:** `sprint/v4` @ `d68a1a1` (unit 10 merged, PR #64)
**Status:** COMPLETE, waiting on Nate's review. The free guide card now offers the newest guide, comes back every visit until the visitor signs up, shrinks to a corner strip when closed, and stays off `/pricing`, `/guides` and the guide pages. Every page's prerendered markup is unchanged. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#96** (replaces #76's "once per visitor"). Next free row **#97**, next build note **58**.
**Brief:** "V4 Unit 11: Guide Pop-up Change" (2026-12-09).

---

## Pre-flight

- `main` pulled (unchanged at `fab02e4`); `sprint/v4` pulled to `d68a1a1`; `v4/11-popup` cut from it, clean tree.
- **Read:** brief 00, brief 11, build notes 56 and 45, row #76, `guide-offer.tsx`, `src/lib/guide-offer.ts`, `guide.ts`, the layout, the call form's sign-up mark, and every server use of the pop-up's guide (`lead-format.ts`, `lead-notify.ts`, `schema.ts`).
- **One thing the brief doesn't say:** the server used `POPUP_GUIDE` to mean "the guide a sign-up naming no guide is for" (a page cached from before #93). Those sign-ups all came from the old pop-up, which offered The Small Business Guide to AI. Pointing `POPUP_GUIDE` at the newest guide would have silently changed what they mean, so that meaning got its own name (below).
- **Before-shots:** the card on Home at 360, 768, 1280 and 1920 (`.claude/v4-11-shots/before-card-*.png`, gitignored).

## What shipped

### It offers the newest guide

- **`POPUP_GUIDE` is now `GUIDES[0]`** (The Small Business Guide to Keeping AI in Check today). The card reads everything from that entry: the cover, the title as its heading, the PDF it downloads, the slug the sign-up names (#93), so the email is that guide's (#94).
- **The line under the heading is `guideOfferBody(guide)`**: the guide's line, then its read time. For The Small Business Guide to AI that's #76's line word for word ("Where AI gives you back hours and money, in plain English. About a 10-minute read."), so #76's copy only changes where the newest guide changes it (the brief). For Keeping AI in Check it reads "How to let AI agents do real work without risking your clients, your data or your good name. About a 10-minute read."
- `GUIDE_OFFER.heading` and `.body` are retired (they came from the guide now); `GUIDE_ASSETS` is retired (the card reads the guide's entry whole).
- **`UNNAMED_GUIDE`** (The Small Business Guide to AI) is what the server reads for a sign-up naming no guide, and for a plain `guide` in the Sheet's Asked For (#94). It was `POPUP_GUIDE` until now; the server's behaviour is identical (checked: a sign-up with no `guide` gets "Your copy of The Small Business Guide to AI" and Asked For `guide:small-business-guide-to-ai`).

### Every visit, until sign-up

- **How a visit is counted:** a browser session, kept in **`sessionStorage`** (`nextsketch:guide-offer-visit`). It lasts as long as the tab, reloads included, and starts empty in a new tab or after the browser closes.
- **The card** shows after the same half-viewport scroll as before, on every visit, until the visitor signs up.
- **Closing it** (× or Esc) stores `closed` for the visit, and the card **shrinks to the strip** for the rest of that visit.
- **The strip** shows on every page the card can show on, straight away (no scroll needed). Clicking it removes `closed` and opens the card again.
- **Signing up anywhere ends it for good:** the `localStorage` mark (`nextsketch:guide-offer`) is `downloaded` (the card, the Guides page or a guide page's box) or `form` (a saved call request). With either, there's no card and no strip, on this visit or any later one. If the sign-up happens elsewhere on the same page (the call form), the strip goes at once.
- **#76's permanent `closed` value is retired:** the pop-up clears it the first time it runs (`forgetOldClose`), so a visitor who closed the old card is offered the guide again.
- **What is stored, and where:** `localStorage`, for good, only a sign-up and how (`downloaded` or `form`); `sessionStorage`, for the visit, only `closed`. No cookie, nothing about the visitor, nothing sent anywhere.

### Never on `/pricing`, `/guides` or a guide page

Card and strip both (D12). The 404 doesn't scroll, so the card never shows there either; the strip, once a visitor has closed the card, can (a 404 has no form or footer to stay clear of).

### The strip (builder DRAFT, not on the mock-ups)

- **Made from the card's own parts:** the `guide` fill (the card's indigo), `shadow-guide`, the cover as a 24px thumbnail cropped to the book as the card crops it, "Free guide" (the card's label, `text-sm` `font-medium`) and an up-chevron that says it opens. `rounded-lg`; 149×46px; a 44px target.
- **Where:** the card's own corner: bottom-right, 12px in on a phone and 24px from `sm:`, `z-30`, under the nav bar and its menu.
- **It steps aside** while the call form is open, while another form is on screen (as the card does), and **while the footer is on screen**, so it never covers a field, a button or the footer's links.
- **Hover:** the colour stays (the dark words keep their 5.71:1 on the indigo); the chevron nudges up 2px, motion-safe. It enters with `rise-in`, motion-safe only.
- **Screenshots** (in `.claude/v4-11-shots/`): `after-strip-360.png`, `after-strip-1280.png` (and 768, 1920), and 2x close-ups `strip-zoom-360.png`, `strip-zoom-1280.png`. The card with the newest guide: `after-card-*.png`.

### Keyboard and screen reader

- **The card** is unchanged: a `complementary` landmark named by its heading; it never takes focus when it appears by itself; a polite live region says "Free guide." and the guide's title.
- **The strip** is a `button` named "Free guide: The Small Business Guide to Keeping AI in Check" (its visible words first), `aria-expanded="false"`. It is first in the document, as the card is, so the first Tab on a page reaches it.
- **Opening from the strip** moves focus to the card, and the live region stays quiet (focus announces it). The next Tab reaches the ×, then Name.
- **Closing the card from inside** (× or Esc) moves focus to the strip.
- Both have the site's focus outline.

## Verification

All against production builds (`next start`), in headless Chrome over CDP; the wired server and the recorder running the real `scripts/inbound-leads.gs`, Resend recorded. Scripts in this session's scratchpad.

**End to end** (`popup-e2e.mjs`, 38 of 38):

| Case | Result |
|---|---|
| First visit | no card or strip on load; after a scroll, the card offers Keeping AI in Check, with its line, read time and cover |
| Close it | the strip, bottom right (24px in at 1280); `sessionStorage` `closed`, `localStorage` untouched |
| Another page, same visit | the strip on load; no card after a scroll |
| `/pricing`, `/guides`, a guide page | no card, no strip, after a scroll too |
| Click the strip | the card, focus on it, the visit's `closed` cleared; Tab reaches the × then Name |
| Esc | back to the strip, focus on the strip; Enter on it opens the card |
| A form on screen / the footer on screen | the strip steps aside; back once both are off screen |
| New visit (session cleared) | no strip; the card after a scroll |
| A new tab of the same browser | a new visit: the card after a scroll |
| An old #76 `closed` in `localStorage` | cleared; the card shows |
| Reduced motion / motion | the strip enters with no animation / with `rise-in` |
| Sign-up in the card | names Keeping AI in Check; one email for it; downloads "The Small Business Guide to Keeping AI in Check.pdf"; thank-you, marked `downloaded`; closing it leaves no strip; a later visit has neither |
| Sign-up on the Guides page / a guide page's box | neither the card nor the strip after |
| The call form, with the strip on screen | the strip steps aside while the form is open; once sent (`form`), it's gone at once and on later visits |

**At phone widths** (`strip-sweep.mjs`, 360 and 390, scrolling Home and the three step pages in 80px steps): the strip **never sits over a form, the footer or the nav**. Like any corner button, it does sit over what scrolls past the bottom-right corner: text and full-width rows (the What we do list, the FAQ rows, a CTA) while they pass the bottom edge of the screen. I've left it visible there rather than hiding it as you scroll (builder call 3).

**Unchanged:** the prerendered markup of `/`, `/pricing`, `/guides`, the three step pages and the three guide pages against `sprint/v4` (9 of 9 identical, scripts and asset hashes aside). The card renders nothing on the server, so nothing a page serves changed.

**Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms` (clean, 112 files), all green.

## DRAFT lines (for Nate)

- **The strip's look** (above). It has no new words: "Free guide" is the card's label.
- **The strip's accessible name**, "Free guide: The Small Business Guide to Keeping AI in Check", built from the label and the guide's title.

## Builder calls (come back for a yes or a change)

1. **A visit is a tab's session** (`sessionStorage`): the brief's "a new browser session" with no cookies. So opening the site in a second tab counts as a new visit, and the card comes back there after a scroll. A time-based visit (say, 30 minutes idle, kept in `localStorage`) is the alternative.
2. **The strip stays off the same pages as the card** (`/pricing`, `/guides`, guide pages), reading the brief's "every page" as every page the pop-up shows on.
3. **On a phone the strip stays put while you scroll**, stepping aside only for forms, the call form and the footer. Hiding it while scrolling down would keep the corner clear for reading but adds motion; say if you want it.
4. **The strip also steps aside for the footer** (the brief's "no nav", read as the footer's links too).
5. **Focus:** opening from the strip moves focus to the card; closing from inside moves it to the strip. The card still never takes focus when it appears by itself (#76).

## Deviations from the brief

- **`POPUP_GUIDE` split in two** (`POPUP_GUIDE` the newest, `UNNAMED_GUIDE` the old default), touching three server files' references. Their behaviour is unchanged; the brief didn't foresee that the old name carried both meanings.

## Docs touched

- `docs/decision-log.md`: row **#96**; unit 11 first under "Still open", and unit 10's "pop-up can still appear on a guide page" removed.
- `docs/04-ux-spec.md` 4.23: the free guide card (what it offers, when, the strip, access) and the motion table; `/guides`' "Not yet".
- `docs/05-business-rules.md` 3.11: §1.8, when it shows and when it stops, and what is stored.
- `docs/06-taxonomy.md` 3.18: §8, `POPUP_GUIDE`, `UNNAMED_GUIDE`, `guideOfferBody`, the two storage keys and their functions, `data-guide-strip`; `GUIDE_ASSETS` retired.
- `docs/07-technical-spec.md` 3.0.8: the card's browser storage.
- `src/app/layout.tsx`: the mount's comment.

## For Nate

- **Look at the strip** (`.claude/v4-11-shots/after-strip-360.png`, `after-strip-1280.png` and the 2x close-ups) and the builder calls, then open the PR from `v4/11-popup` **into `sprint/v4`**.
- **Still owed from unit 09:** redeploy `scripts/inbound-leads.gs` (the #94 version) before the V4 launch merge.
- **Until unit 12:** nothing in the header, menu or footer links to `/guides` yet.
