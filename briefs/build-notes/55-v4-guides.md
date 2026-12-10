# Build Note 55: V4 Unit 09, Guides Page

**Date:** 2026-12-10 · **Branch:** `v4/09-guides` · **Base:** `sprint/v4` @ `f5c46e3` (unit 08 merged, PR #62)
**Status:** COMPLETE, waiting on Nate's review. `/guides` is live on the branch, as the V4 Guides board draws it:
- the hero;
- the newest guide's big card with its sign-up, which asks once per visitor across the site;
- "More guides", which renders only once a second real guide exists;
- the close.

The sign-up is the pop-up's own, moved into a shared hook and form; the pop-up's markup is unchanged. `/pricing`, the step pages and Home render byte-identical markup. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.

**Amended the same session (see "Amendment: three guides"):** Nate added two finished guides. Keeping AI in Check now takes the big card (his pick), "More guides" shows Growing Your AI and The Small Business Guide to AI, and every guide sign-up names its guide, so the email names and links the right one.
**Decisions:** **#93** (the Guides page) and **#94** (Asked For records which guide). Next free row **#95**, next build note **56**.
**Brief:** "V4 Unit 09: Guides Page" (2026-12-09). Unchanged since it was written.

---

## Pre-flight

- `main` pulled (unchanged at `fab02e4`: sprint units merge into `sprint/v4`). `sprint/v4` pulled to `f5c46e3`. `v4/09-guides` cut from it, clean tree.
- **Read:**
  - brief 00, brief 09, the sprint plan's rows for units 09 to 11 and calls O10 and O11;
  - build note 54, build note 45 (the pop-up) and row #76;
  - the Guides board (`pages\06-guides.html` and `screens\parts\06-guides\`), its canvas CSS (`.nsx-cover`: 20rem wide, 3:4);
  - `guide-offer.tsx`, `src/lib/guide-offer.ts`, `src/content/guide.ts`, the waitlist band's no-JS form, `/pricing`, `service-page.tsx`, `next.config.ts`.
- **Assets:**
  - No newer cover or PDF in the project folder, so call O10's answer holds: the ones in `public/guides/`, unchanged.
  - The cover is 512×512, the book on solid black (no transparency).
  - `Guide 2\` is work-in-progress art and isn't a guide; not added.
- **What the board told me:**
  - The page sits on the step pages' `max-w-6xl` measure (content from x 144 at 1440).
  - Its close is the step pages' close, word for word in form: "The next step", a heading, "Book a 20-minute call", no body line.
  - Its form already uses the waitlist band's no-JS pattern (`action="mailto:…" method="post"`).
  - Its blue cover and the six "Guide title" tiles are placeholders (the README's "don't build" list).
- **Before-shots:** `/guides` didn't exist (404). For the surfaces I refactored, I saved a baseline instead (`.claude/v4-09-base`, gitignored):
  - the prerendered HTML of `/`, `/pricing` and the three step pages;
  - the pop-up's rendered markup on Home and a step page at 390 and 1280.
- **Gap list:**
  1. A guide list in content.
  2. The route and the guide-page address.
  3. The "asked once" check.
  4. The pop-up's submit and form shared rather than copied.
  5. A third copy of the page lockup and the close avoided.
  6. The big card, the grid and the page.
  7. Docs, row #93, this note.

## What shipped

### Guides are one list (`src/content/guide.ts`)

- **`GUIDES`, newest first**, of type `Guide`: `slug`, `title`, `line`, `pages`, `readTime`, `topic`, `bullets`, `pdf`, `cover`, `downloadName`. Today it holds one guide, The Small Business Guide to AI, whose title, line and bullets are the board's.
- **`GUIDE_ASSETS`** (the pop-up's files) now reads from that guide's entry, so no path is written twice. It stays pinned to this guide, whose title the pop-up's copy names, until unit 11 points the pop-up at the newest guide.
- **`GUIDES_PAGE`**: the page's copy, the board's word for word, except the search title and description (DRAFT). `guideDetails` builds "Free guide · 13 pages · About a 10-minute read"; `guideTileDetails` builds a tile's "AI · About a 10-minute read".
- `guide.ts` still imports nothing, since `next.config.ts` imports it.
- **`next.config.ts`** now gives every PDF in `GUIDES` its `Content-Disposition` download name and `noindex`. For one guide the output is the same as before (checked: `inline; filename="The Small Business Guide to AI.pdf"`, `X-Robots-Tag: noindex`).

**How to add a guide:**
1. Put its PDF and cover in `public/guides/` as `{slug}.pdf` and `{slug}-cover.png`.
2. Add an entry at the top of `GUIDES`.

It takes the big card, and the one it replaces moves to the first spot in "More guides", which then appears. Its guide page needs its text once unit 10 lands. Each entry also carries the guide email's pointer line (`emailPointer`), added with the amendment below, when the sign-up started naming its guide.

### Routes (`src/lib/types.ts`)

`ROUTES.guides` (`/guides`) and `guideRoute(slug)` (`/guides/{slug}`, unit 10's pages; 404 until then). Nothing iterates over `ROUTES`, so adding a key changes nothing else.

### The sign-up, shared, not forked

- **`src/lib/guide-signup.ts`** holds `useGuideSignup` and `downloadGuide`, moved out of `guide-offer.tsx` unchanged:
  - the client-side re-validation;
  - the anti-bot timing, from a caller's `startedAt`;
  - the submit through `submitQualification` as `kind: "guide"`;
  - the download only after `ok: true`;
  - the `downloaded` mark on success.
- **`guide-signup-form.tsx`**, `GuideSignupForm`: the pop-up's form markup, with two tones.
  - `guide`: the pop-up's classes exactly (indigo card, dark `secondary` button full width, underlined failure link).
  - `card`: the board's look (fields side by side from `md:`, stone `primary` button at its own width, muted small print, coral failure link).
  - With `noJsMailto` (the card only) its action is the escape-hatch mailto.
- **`guide-offer.tsx`** now uses both. **Its rendered markup is identical to before**, on Home and on a step page at 390 and 1280, React ids normalised.

### "Asked once" (`src/lib/guide-offer.ts`)

- `isGuideSignedUp(mark)` is true for the `downloaded` mark (a guide sign-up, from the pop-up or this page) and the `form` mark (a saved call request). It's false for `closed` (they closed the pop-up), for no mark, and while pending.
- It reads the browser mark the pop-up already keeps under `nextsketch:guide-offer`, so nothing new is stored.

### The page (`src/app/guides/page.tsx`, a server component, prerendered static)

1. **Hero:** "Guides", the `<h1>` with coral "plain English", its line; load-time `rise-in`.
2. **The big card** (`guide-feature.tsx`, client), under "Newest guide":
   - **The real cover**, cropped to the book as the pop-up crops it (5:7), at most 20rem wide, with the guide shadow (call 1).
   - The details line, the title, the line, three bullets behind coral diamonds.
   - **The sign-up:**
     - a new visitor sees the form;
     - a signed-up visitor sees "Download the guide" as a link that saves the PDF under its clean name, with no form and no small print (call 2);
     - right after signing up here, the visitor sees the pop-up's thank-you, focused.
   - "Or read it here" links to `/guides/small-business-guide-to-ai`.
3. **"More guides"** (`more-guides.tsx`, server): rendered only when `GUIDES.length > 1` (call O11).
   - The board's heading and line, then tiles one, two (`md:`) and three (`lg:`) across.
   - Each tile has its cover, topic and read time, title, line and "Read the guide" (named "Read the guide: {title}", DRAFT).
4. **Close:** `NextStepBand` with the board's heading and button.

### Shared inner-page pieces

- **`inner-page.tsx`**: `PageLockup` (the zero-height sticky lockup, its doc block moved with it), `PAGE_MEASURE` (`max-w-6xl`) and `NextStepBand` (the step pages' close).
- **`accented.tsx`**: `Accented`, the payoff-phrase helper from `service-page.tsx`.
- `/pricing` and `service-page.tsx` use them now. **Their prerendered markup is byte-identical** to the baseline: `/`, `/pricing` and the three step pages, with scripts and hashed asset URLs set aside.

### A bug caught on the way

The grid's tile caption first imported the modal's `CAPTION_CLASS` into a server component. `qualification-modal.tsx` is a client module, so the server got a client reference instead of the string, and the class attribute came out as an error message. The tile now defines its own class string, and no other server file imports a value from a client module (checked).

## Verification

All in headless Chrome over CDP against production builds (`next start`).

**Layout:**
- `/guides` at 360, 768, 1280, 1440 and 1920 (`.claude/v4-09-shots/new`).
- At 1440 the card runs from x 144 to 1296, as on the board. "More guides" is absent with one guide.
- The page's text matches the board line by line, in order, with the board's placeholders set aside (the stand-in cover's words, the "Guide title" grid).

**The grid:**
- Built once with three stand-in guides on top of the list (the real cover reused; restored from a backup, never committed), at 360, 768, 1280 and 1920 (`.claude/v4-09-shots/variant-4-guides`).
- The newest stand-in took the big card. The other two and the real guide filled the grid in list order: three across at 1280, two at 768 (the third alone on a second row, as the board's grid has it), one at 360.

**End to end** (the wired server and the recorder running the real `scripts/inbound-leads.gs` against an in-memory Sheet, with Resend recorded):

| Case | Sheet rows | Emails | Download | The card |
|---|---|---|---|---|
| First sign-up | 1, `[Guide lead]` | guide email to the visitor; Nate's alert | "The Small Business Guide to AI.pdf" | thank-you, focused; mark `downloaded` |
| Reload | | | | no form: the download link and "Or read it here" |
| Same email, fresh browser | still 1 | no repeat guide email; Nate's alert "(again)" | yes | thank-you |
| Forced capture failure | none | none | none | failure line, name and email kept, escape hatch carrying them, no mark |

**Asked once:**
- A browser holding `downloaded` or `form` gets no form.
- A browser holding `closed` gets the form.

**No JS:** the prerendered form posts to `mailto:hello@nextsketch.com`.

**Keyboard and screen reader** (real Tab presses, Chrome's accessibility tree):
- New visitor: the lockup, then Name, Email, "Download the guide", "Or read it here", "Book a 20-minute call". The honeypot is not reachable.
- Signed-up visitor: the lockup, then the download link, "Or read it here", the close.
- Headings run `h1`, `h2` "Newest guide", `h3` the title, `h2` the close.

**Unchanged surfaces:**
- the pop-up's rendered markup (4 of 4 identical);
- the prerendered markup of `/`, `/pricing` and the three step pages (5 of 5 identical);
- the PDF's headers.

**Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms` (clean, 79 files), all green.

## Amendment: three guides (same session, 2026-12-10)

Nate put two finished guides in `Guide 2\` and picked **Keeping AI in Check** for the big card.

### The guides

| Order | Guide | Slug | PDF | Cover |
|---|---|---|---|---|
| 1 (big card) | The Small Business Guide to Keeping AI in Check | `small-business-guide-to-keeping-ai-in-check` | `Next Sketch Guides - Keeping AI in Check.pdf`, byte-identical: 6,990,976 bytes, 14 pages | **builder-cut** from the PDF's first page: 1024×1024, 1,177,855 bytes |
| 2 (grid) | The Small Business Guide to Growing Your AI | `small-business-guide-to-growing-your-ai` | `Next Sketch Guides - Growing Your AI.pdf`, byte-identical: 6,789,526 bytes, 14 pages | `Recreate-the-reference-book-cover-same.png`, byte-identical: 1024×1024, 1,255,954 bytes |
| 3 (grid) | The Small Business Guide to AI | `small-business-guide-to-ai` | unchanged | unchanged (512px) |

- **Each guide's copy is its own PDF's words:** the title, the line (the PDF cover's subtitle), the page count, "About a 10-minute read", and the three bullets (its "Inside this guide"). Curly quotes became straight, as on the site.
- **Keeping AI in Check's cover:** no cover file came, so I cut it from its PDF.
  - The PDF's first page is a 2448×3168 image with the book on a pure-black panel.
  - I found the panel and the book's bounds, cut inside the panel only, and set the book on a black square framed like Growing's delivered cover (the same share of the height, the same placement), then resized to 1024 with Lanczos.
  - **The method checks out:** cutting Growing's cover from its own PDF the same way gives the same framing as the file Nate supplied.
- **"More guides" now shows** two tiles. From `lg:` the board's three-column grid leaves the third column empty; I kept the board's grid (call 5).
- `next.config.ts` needed nothing: every PDF in `GUIDES` gets its download name and `noindex` (checked on all three).

### Every sign-up names its guide

Before this, a guide sign-up said only "guide", so the email always linked The Small Business Guide to AI. Now:

- **The payload carries `guide`**, the slug, checked against `GUIDES`.
  - It's optional, so a page cached from before still saves; no slug means the pop-up's guide (`POPUP_GUIDE`).
  - An unknown slug is refused (400).
  - The pop-up sends its guide's slug; the big card sends its guide's.
- **The guide email is built per guide:**
  - "Your copy of {title}" and "Hi {first name}, here's your copy of {title}:";
  - the guide's own PDF as the link;
  - the guide's `emailPointer` line;
  - then the shared "Want help with the rest? Just reply to this email." and the sign-off.
- For The Small Business Guide to AI the email is **word for word what it was**: its pointer line moved from `email.ts` onto its guide entry, unchanged.
- **Nate's alert and the Asana task** name the guide (`guideOf`).

**Checked against the wired server and the recorder** (the real Apps Script, Resend recorded):

| Sign-up | Email subject | Link | Alert |
|---|---|---|---|
| Big card (Keeping AI in Check) | Your copy of The Small Business Guide to Keeping AI in Check | its PDF; download "The Small Business Guide to Keeping AI in Check.pdf" | Guide: …Keeping AI in Check |
| Pop-up's guide | Your copy of The Small Business Guide to AI (body unchanged) | its PDF | Guide: The Small Business Guide to AI |
| No guide named | as the pop-up's | as the pop-up's | as the pop-up's |
| Growing Your AI | Your copy of The Small Business Guide to Growing Your AI | its PDF | Guide: …Growing Your AI |
| Unknown slug | refused, 400 | | |

A repeat from the same email still gets no second email and one "(again)" alert.

**Unchanged and re-proven:**
- the prerendered markup of `/`, `/pricing` and the three step pages;
- the pop-up's rendered markup;
- the four gates.

### The Sheet: Asked For per guide (#94, built on Nate's yes)

**The problem:** Asked For said only `guide`, and the one-email rule (#83) counted any guide. With three guides, a person who took one got **no email for another**. The Apps Script is Nate's (the #76 rule), so I recommended the change first, and he said yes.

**What changed:**

- **The site keeps `asked_for: "guide"` and adds `guide: "<slug>"`** to a guide sign-up's upsert. I changed this from my recommendation, which put the slug inside `asked_for`. With the slug in its own key, a script older than #94 simply ignores it and records a plain `guide`, so **nothing fails whichever is deployed first**.
- **The script (`scripts/inbound-leads.gs`):**
  - `askedValue` records `guide:<slug>` when the slug looks like one (`GUIDE_SLUG`: lower-case words joined by hyphens), otherwise a plain `guide`. So a junk value is never written raw.
  - `isAskedValue` lets Asked For hold `call`, `guide` and `guide:<slug>`.
  - The list puts a call first, then guides in the order taken, never twice.
  - `asked_before` answers with those values.
  - `SCRIPT_VERSION` is "2026-12-10 V4 upsert, Asked For per guide (#83, #94)".
- **The site:**
  - `AskKind` is now `"call" | "guide" | guide:<slug>`, and `isAskKind` filters the script's reply.
  - `askedBefore(payload, before)` decides the email. A call checks `call`. A guide checks `guide:<its slug>`, or for The Small Business Guide to AI a plain `guide`, since every row from before #94 meant that guide.
  - **A guide sign-up's Details is "Guide: <title>"**, which the script already adds under the old Details with its date on a repeat, so the row lists every guide taken.
  - **Nate's repeat line names each guide by title**, once each. A legacy row can list The Small Business Guide to AI both as `guide` and by its slug, and the first build named it twice; fixed.

**Tests:**
- **Unit 02's 15 script tests** still pass against the changed script (`gs-test.mjs`).
- **8 new script tests** pass (`gs-test-94.mjs`, the real script in a Node sandbox against an in-memory Sheet):
  - one guide records `guide:<slug>` and its title in Details;
  - a second guide updates the row, lists both, and dates the new one;
  - the same guide again is listed once;
  - a call after guides goes first and makes the row a call lead, and a guide after that keeps it one;
  - a plain `guide` row keeps it and adds the new guide beside it;
  - a row older than Asked For reads as plain `guide`;
  - a junk slug is recorded as plain `guide`;
  - an owner's hand edits in the cell are filtered.
- **End to end** (the wired server, the recorder running the real script, Resend recorded):

| Sign-up | Email to the visitor | Nate's alert | Asked For after |
|---|---|---|---|
| Pat: Keeping AI in Check | Keeping AI in Check | new lead | `guide:…keeping…` |
| Pat: Growing Your AI | **Growing Your AI** (suppressed before #94) | "asked for The Small Business Guide to Keeping AI in Check before" | `guide:…keeping…, guide:…growing…` |
| Pat: Keeping AI in Check again | none | "(again)", naming both guides | unchanged |
| Pat: a call | the call email | the call alert, naming both guides | `call, guide:…keeping…, guide:…growing…`; Lead Type `call` |
| Max, a legacy plain `guide` row: The Small Business Guide to AI | none (his `guide` is that guide) | "(again)" | `guide, guide:small-business-guide-to-ai` |
| Max: Keeping AI in Check | Keeping AI in Check | "asked for The Small Business Guide to AI before", named once | adds `guide:…keeping…` |

**Nate redeploys the #94 script before the V4 launch merge, in place of the #83 redeploy** (it includes #83). Steps and the version check are in `08-runbook.md`, which also says what happens if the #83-only script is deployed instead.

## DRAFT lines (for Nate)

- Search title: "Free Guides to AI and Software for Small Business | NextSketch".
- Search description: "Free, plain-English guides for small business owners: where AI saves time, what agents do, and how to get software built around the way you work."
- The guides' topic: "AI", on every "More guides" tile. The board's tiles say only "Topic".
- The tiles' link names: "Read the guide: {title}".
- **The two new guides' email pointer lines**, each drawn from the guide's "Try this" page:
  - Keeping AI in Check: "Start with the six questions near the end. Answer them with whoever does the job today, before your first agent goes in."
  - Growing Your AI: 'Start with "Grade the AI you have now" near the end. It shows how far the AI you already use can go.'

## Builder calls (come back for a yes or a change)

1. **The cover is cropped to the book at 5:7**, as the pop-up crops it, where the board's stand-in was 3:4. The real cover is a book on black, and 3:4 would leave wider black bars beside it.
2. **The signed-up view** shows "Download the guide" as a plain link (same label, same button look) and drops "We'll email you a copy too.", since no email follows. No new copy was written for it.
3. **The shared pieces live in their own files** (`inner-page.tsx`, `accented.tsx`, `guide-signup.ts`, `guide-signup-form.tsx`), moved out of `/pricing`, `service-page.tsx` and `guide-offer.tsx` rather than copied a third time. Proven identical where they came from.
4. **The big card reveals on scroll** (`ScrollReveal`), like the step pages' bands. The board shows no motion.
5. **Two "More guides" tiles sit left in the three-column grid**, leaving the third column empty from `lg:`, as the board's grid has it. Centring them would differ from the board.
6. **Keeping AI in Check's cover is cut from its PDF** (method above). An owner file dropped in under the same name replaces it.
7. **The slugs are the titles in kebab-case without "The"**, like the first guide's. So the guide pages (unit 10) will live at `/guides/small-business-guide-to-keeping-ai-in-check` and `/guides/small-business-guide-to-growing-your-ai`. Shorter slugs are a one-line change each, if you'd rather.

## Deviations from the brief

- **Before-shots:** `/guides` didn't exist, so the "before" is a markup baseline of the pages I refactored (see Pre-flight).
- **"Asked once" for the call form** relies on the `form` mark the call form already sets on a saved lead (#82). No new mark.

## Docs touched

- `docs/decision-log.md`: row #93, and unit 09 first on "Still open".
- `docs/03-site-architecture.md` 3.12: the sitemap (`/guides`, `/guides/<slug>`), and the Guides page under Page structure.
- `docs/04-ux-spec.md` 4.21: §Live components, `/guides`; the shared inner-page pieces.
- `docs/05-business-rules.md` 3.9: §1.8, the guide door has a page; §4.1, `/guides` traces to #93.
- `docs/06-taxonomy.md` 3.16: §6 the routes; §7 the guide list and a new guide's file names; §8 the names.
- `docs/07-technical-spec.md` 3.0.6: the tree, the shared sign-up path, and the open item below.

## For Nate

- **Review the DRAFT lines and builder calls**, then open the PR from `v4/09-guides` **into `sprint/v4`**.
- **The cover is 512px.** In the big card it's drawn 320px wide, so on a 2x screen it's stretched about 1.75 times and looks a little soft. The brief froze the file. If the 1024px original (the delivered one, per build note 45) is dropped in at `public/guides/small-business-guide-to-ai-cover.png`, it stays sharp. Nothing else changes.
- **Redeploy `scripts/inbound-leads.gs` before the V4 launch merge** (the #94 version, which includes #83, so it replaces the #83 redeploy you already owed). The steps are in `08-runbook.md`. After deploying, a GET on the `/exec` URL should show "2026-12-10 V4 upsert, Asked For per guide (#83, #94)".
- **Approve or edit** the two new guides' email pointer lines and Keeping AI in Check's cut cover.
- **Until the later units land:**
  - nothing links to `/guides` (unit 12 adds the header, menu and footer links);
  - "Or read it here" opens a 404 (unit 10);
  - the pop-up can still appear on this page, stepping aside while the big card's form is on screen (unit 11 keeps it off).
