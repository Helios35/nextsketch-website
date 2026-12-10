# Build Note 52: V4 Unit 06, Home: Main Sections

**Date:** 2026-12-09 · **Branch:** `v4/06-home` · **Base:** `sprint/v4` @ `89dbe87` (unit 05 merged, PR #59)
**Status:** COMPLETE, waiting on Nate's review. Home takes the V4 board's hero (with the trust strip in it), What we build as three step cards with prices, Process mapping as one section, Questions and The next step, numbered (02) to (06). The levels band is gone and no level is left on the site. `/pricing` and the step pages are pixel-identical to before. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#90** (the V4 Home). Next free row **#91**, next build note **53**.
**Brief:** "V4 Unit 06: Home, Main Sections" (2026-12-09). Unchanged since this morning.

---

## Pre-flight

- Clean tree. `v4/06-home` cut from `sprint/v4` @ `89dbe87`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 00, brief 06, build notes 51, 36, 43 and 46, rows #51, #55, #58 and #70;
  - the Home board (`01-home.html`, `screens\full\01-home.png`, `screens\parts\01-home\`);
  - `page.tsx`, `hero.tsx`, `proof-band.tsx`, `services-section.tsx`, `manifesto-section.tsx`, `process-section.tsx`, `final-cta-section.tsx`, `faq-section.tsx`, `process-map-diagram.tsx`, `levels-band.tsx`, `level-mark.tsx`;
  - `copy.ts`, `services.ts`, `steps.ts`, `faq.ts`, `diagrams.ts`, and `globals.css`'s colour tokens.
- **Before-shots:** `/`, `/pricing` and the three step pages at 360, 768, 1280 and 1920, as full-page tiles, on a production build (`.claude/v4-06-shots/before`, gitignored).

### The gap list

| Piece | Today | Gap |
|---|---|---|
| Hero lines (`LANDING`) | #51's headline and line, #58's audience line, "Start a Conversation", the two offerings in the strip | → the board's lines, O6's audience line, "Book a 20-minute call", the three steps |
| Hero coral | a word set (`accentWords`) | → a phrase: the board's coral stops before the period |
| Proof band | its own band under a full-screen hero, below the fold | → in the hero, at the foot of its first screen |
| Services | two offering cards under the levels band, links to the old routes | → three step cards from `STEPS`, with prices, links to the step pages; no band |
| Manifesto (01) + Process (03) | two sections, the body offset right with parallax, the map in a 4xl column | → one Process mapping (03): text left, map and phases full width, `#process` on the phases |
| Questions | none on Home (FAQ dormant since #13) | → `FaqSection` at `#faq`, with an index and a closing link |
| Final CTA (05) | "Ready to build?..." | → (06), the board's close |
| Level colours | read by `LevelMark` (band, cards) | → no live reader: retire |
| Site title, description | say "AI product development" | → three steps (DRAFT) |

## What shipped

### Section order and anchors

`/` now runs: **hero → (02) What we build `#services` → (03) Process mapping `#why`, phases on `#process` → (04) About `#about` → (05) Questions `#faq` → (06) The next step `#start` → footer.**

- (01) What we do (`#what-we-do`) lands between the hero and What we build in unit 07.
- (04) keeps the current About until unit 08.
- The `#process` anchor is a `div` now (the phases' group), so it takes the 5rem scroll margin `section[id]` gets. Every anchor lands 80px from the top, under the fixed bar.

### Hero (`hero.tsx`, `LANDING`)

- The board's headline with coral on "their plate", matched as a phrase (`accentPhrase`, it was `accentWords`).
- The supporting line, the audience line with call O6, the button "Book a 20-minute call" (no step picked), and the three steps in the capability strip.
- **The trust strip sits at the foot of the hero** (`ProofBand` with `inHero`). It's the same list and words, plus the over-video text shadow, on the hero's `rise-in` at 280ms. The gap above it is the board's: the hero's old bottom padding plus the band's 2rem. See call 1.
- The video, scrim, header and layout are unchanged.

### (02) What we build (`services-section.tsx`)

- "Start small. Grow when it pays off." and the board's intro, closing on "See pricing" (`/pricing`, the inline coral link).
- **Three step cards** from `STEPS`, each showing:
  - the index;
  - the name, linked to its step page;
  - the line;
  - "Step n · tag" behind `StepMark`;
  - what it covers (`STEPS[n].home.covers`, new, the board's line);
  - **the price**;
  - the "Next" line;
  - the step's button (`ServiceCta`, picks the step).
- The step's tab sits on each card's hairline.
- **The whole card opens its step page** (#70's stretched link, kept).
- The waitlist band is unchanged. **No levels band.**

**Price placement (DRAFT, call O2):** the board has no price row, so the price goes after "what it covers" and before "Next", in the card's own type scale: `$1,198` in Inter medium linen with tabular figures, then "per month" (`PRICING.perMonth`, the tiers' own unit) in `muted-foreground`, at the body size. **See the screenshot for Nate:** `.claude/v4-06-shots/after/home-1280-01.png`.

### (03) Process mapping (`manifesto-section.tsx`, `process-section.tsx`)

- **One section:** the heading "Most firms drop AI in and hope. We map first.", then the board's two paragraphs in one left column (`max-w-2xl`), the second ending on "You keep the map either way." at medium weight.
- **The process map and the four phases run the full content width**, as wide as each other and the step cards.
- The phases are the **live accordion**, now its own export, `ProcessPhases`: a group named "How we work" on `#process`. The board's Map, Build and Optimize lines are in. Validate was already the board's.
- `ProcessSection` (the old (03) section) is dormant and still compiles.
- **The map:**
  - the board's name and legend ("what we take off your plate");
  - **the Done tag in the done colour** (call O8; 5.8:1 on `secondary`);
  - a fix for the full width: see call 3.

### (05) Questions and (06) The next step

- **Questions:** `HOME_QUESTIONS` (`faq.ts`), the board's seven, with call O5's answer to "How long does it take?". "How much does it cost?" ends on "See pricing." `FaqSection` gained `index` ("(05)") and an optional closing link on an answer (`FaqItem.link`). `/pricing` and the step pages are unchanged by both.
- **The next step:** `FINAL_CTA`, the board's heading, line and "Book a 20-minute call" (no step picked), now (06).

### The levels leave (D8)

- The levels band is off Home. Nothing on any route shows a level (checked by text on all five routes).
- **Tokens retired:** `--level-1` to `--level-5` and `--color-level-1` to `--color-level-5` are out of `globals.css`.
- The dormant `LevelMark` and `LevelsBand` still compile; their classes now generate no CSS.
- Rule 3.3 drops the levels.

### Shared link recipe

`INLINE_LINK_CLASS` (the inline coral link) moved into `arrow-link.tsx` beside `ARROW_LINK_CLASS`. `/pricing`'s next-step links read it (they had it as a private `LINK_CLASS`). Home's two "See pricing" links read it. `/pricing` is pixel-identical.

### Went dormant (on disk, unused)

- `SERVICES`, `SERVICE_NEED`, `SERVICE_PAGE_HREF`, `SERVICES_CTA` (`services.ts`)
- `OfferTab`'s `offer` form
- `LevelsBand`, `LevelMark`, `levels.ts`
- `ProcessSection`, `PROCESS.headline` and its payoff
- `FAQ_ITEMS`
- The `Parallax` on Process mapping's body. `Parallax` still runs on About.

## Every DRAFT line

1. Site title: "NextSketch | AI Strategy, Internal Tools and AI Agents for Small Business"
2. Site description: "We map how your business runs, then take repeat work off your team: AI set up and taught to your team, software you own, or AI agents built into your tools. Based in Downers Grove, IL."
3. **The price on each step card**, "$1,198 per month" ($2,998, $9,998): its placement (the board has no price row). The figure is `STEPS`' and "per month" is `/pricing`'s.

Everything else rendered in the hero, What we build, Process mapping, Questions and the close is the board's, word for word, apart from calls O5 and O6 (checked by machine, below).

## Deviations from the brief, and calls for Nate

1. **"The trust strip sits in the hero": at the foot of its first screen.** The board shows it right under the hero lockup. The live hero is a full screen tall, so where it was it sat below the fold. Now it's inside the hero, over the footage, with the board's spacing. **Recommend:** keep. Measured contrast over the footage at 360 to 1920, 177 frames each with the text shadow off: **13.2:1 at worst**.
2. **The phases are the live accordion**, as the brief says ("reuse the phases accordion"). The board draws them in What we do's numbered-list style (unit 07's pattern). **Recommend:** keep the accordion. If you want the board's list look, it can follow unit 07.
3. **A by-hand tag on the map keeps clear of its agent slot.** The slot covers the box's top-right corner and scales with the map; the tag doesn't. At full width the slot covered the end of "By hand" (the board shows "BY HAN" at 1440; at 1920 it read "BY HA"). Now a by-hand tag has `@2xl:pr-[12%]`, a share of the box. Swept from 360 to 2560 at 8px steps: no overlap and no overflow.
4. **Process mapping's text no longer drifts.** The whisper parallax belonged to the old right-offset column. The board's one left column reads as the heading's own text.
5. **At 1280 the supporting line wraps to two lines** in its half column ("parts." alone). The board fits it on one at 1440. It's the hero's existing layout. **Recommend:** leave it.
6. **Questions' heading measure** is `FaqSection`'s `max-w-3xl`. The board draws `max-w-4xl`. "Common questions." is short, so nothing changes.
7. **Docs:** `07-technical-spec.md` (version line) is beyond the brief's list. `02-prd.md` is untouched. Its Home lines are V4's in unit 13's doc pass.

## Verification

**Against the board:** Home at 360, 768, 1280 and 1920 (`.claude/v4-06-shots/after`). The hero, What we build, Process mapping, Questions and the close match the board pictures, apart from (01) and (04).

**Word for word, by machine** (the board's `<main>` text against the built page, What we do and About left out):
- **Board lines not on the page:** the mock-up's "Hero loop video stays as it is", the board's audience line (O6 replaces it) and the board's "How long does it take?" answer (O5 replaces it).
- **Page lines not on the board:** O6's audience line, O5's answer and the three price lines.

**Nothing else moved:** `/pricing` and the three step pages, before and after at all four widths: **95 of 95 tiles pixel-identical**.

**Behaviour** (headless Chrome, production build):
- **Anchors:** `#why`, `#process`, `#services`, `#faq`, `#about`, `#start` each land 80px from the top. The order is `top`, `services`, `why`, `process`, `about`, `faq`, `start`. The indexes run (02) to (06).
- **Buttons:**
  - "Start with Step 1", "Plan your tool" and "Scope your system" pick `step_1`, `step_2` and `step_3`.
  - The hero's and the close's "Book a 20-minute call" pick none.
  - Each card's body opens its step page (the stretched link). The names link to the three step routes, and both "See pricing" links go to `/pricing`.
- **Video:** it plays (`paused: false`, time moving). Under reduced motion it's paused at 0 with the poster.
- **Prices:** only $1,198, $2,998 and $9,998, and no marketing price.
- **No level language** on any of the five routes. No levels band.
- **No em or en dash.** The title and description don't say "AI product development".
- **The map's Done tag** is `rgb(127, 168, 94)`, the done colour.
- **Questions:** seven in one group (`home-faq`). Tab and Enter work, one open at a time. Chrome's accessibility tree has 11 disclosures with their expanded state (7 questions, 4 phases), and the phases are a group named "How we work".
- **No sideways scroll at 360.**

**Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓.

**Not checked:** Safari, Firefox, iOS and Android; a real screen reader (roles and states read from Chrome's accessibility tree); the coral headline phrase's contrast over the footage was not re-measured. It sits on the last line inside the scrim's solid band, where #51's sat.

## For Nate

- **Open the PR from `v4/06-home` into `sprint/v4`.**
- **Wants a yes or a change:**
  - the site title and description (DRAFT 1 and 2);
  - **the price placement on the cards** (DRAFT 3; the screenshot is `home-1280-01.png`);
  - calls 1 and 2.
- Unit 07 (What we do) is next: it adds `#what-we-do`, which the step pages' "See them working" links already point at, and brings back the reworked diagrams.
