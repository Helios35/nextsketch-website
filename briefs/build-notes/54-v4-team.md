# Build Note 54: V4 Unit 08, Home: Who You Work With

**Date:** 2026-12-09 · **Branch:** `v4/08-team` · **Base:** `sprint/v4` @ `daff442` (unit 07 merged, PR #61)
**Status:** COMPLETE, waiting on Nate's review. (04) Who you work with reads like the V4 board: the board's body paragraph, Julie as Director of Operations, and **all five cards (Nate, Julie, Caroline, Devin, Asha)**, three over two from `lg:` with the two centred. Caroline's and Devin's bios were written from their LinkedIn profiles at Nate's direction and **approved by Nate as drafted** (2026-12-09). All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#92** (the team grows to five), amended the same day before merge when Caroline and Devin joined. Next free row **#93**, next build note **55**.
**Brief:** "V4 Unit 08: Home, Who You Work With" (2026-12-09). Unchanged since this morning.

---

## How the unit ran

1. **First pass (`3b0eb8b`, `b08e220`):** the copy, Julie's title and a row that reads well with three, four or five. Caroline's and Devin's bios weren't in the project folder (only their clips were), so per the brief their cards were held and three shipped.
2. **Amendment, same session:** Nate pointed to their LinkedIn profiles as the source for the two bios. I read both in his Chrome (LinkedIn needs his sign-in), drafted the bios, installed the clips, cut the posters and added both cards.

## Pre-flight

- Clean tree. `v4/08-team` cut from `sprint/v4` @ `daff442`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 00, brief 08 and the sprint plan's unit 08 row and asset list;
  - build notes 53, 38 and 40, and rows #63, #64 and #66;
  - the Home board's (04) markup (`pages\01-home.html`) and its screenshot (`screens\parts\01-home\04.png`);
  - `about-section.tsx`, `team-avatar.tsx`, `ABOUT` in `copy.ts`, `TeamMember`.
- **The assets in the folder:** `Caroline Team Preview.mp4` and `Devin Team Preview.mp4`, and no bios. The board's two bios are bracketed placeholders ("[Short bio for Caroline: …]"), which the mock-ups' README lists under "don't build".
- **What the board told me:**
  - The heading and intro are already the site's, word for word.
  - The body is one paragraph, the brief's.
  - The titles are the brief's table. Julie's appears as "DIRECTOR OF OPERATIONS" (the micro-label's uppercase).
  - The board draws its five cards in the live grid (`lg:grid-cols-3`), so at 1440 Devin and Asha sit hard left under the first three, leaving a hole on the right (call 1).
- **Before-shots:** `sprint/v4` @ `daff442` at 360, 768, 1280 and 1920 (`.claude/v4-08-shots/before`, gitignored), with the guide pop-up marked closed so it doesn't cover the row.

## What shipped

### The copy (`ABOUT` in `src/content/copy.ts`)

- **Body:** "No account managers and no hand-offs between departments. We run this business on the same AI tools we set up for clients. We use what we sell." It replaces #63's two paragraphs ("When you work with NextSketch, you work with the people who learn your business…" and "NextSketch runs agent-native…"). Board copy, word for word, "hand-offs" hyphenated as the board has it.
- **Julie:** title "Director of Operations" (call O7, was "Client Partner"); `alt` "Julie, Director of Operations at NextSketch" (builder DRAFT).
- **Caroline and Devin join between Julie and Asha:**

  | Field | Caroline | Devin |
  |---|---|---|
  | `id` | `caroline` | `devin` |
  | Title (board) | Lead Marketing Strategist | Software Developer |
  | `alt` (DRAFT) | Caroline, Lead Marketing Strategist at NextSketch | Devin, Software Developer at NextSketch |
  | `bio` (approved as drafted) | Comes from product marketing and growth at SaaS companies in Brazil and South Korea: launches, positioning, onboarding and retention. Now shapes the marketing we set up for clients, starting with what your customers do and say. (227 characters) | A full-stack engineer who ships and maintains production software in Go, Python and React. He builds the internal tools and agent integrations we deliver, written so your team can own them after launch. (202 characters) |

- **Where the bios come from.** Both follow the board's placeholder brief (background, then what the person does for clients) and the shape of the other three.
  - **Caroline:** her LinkedIn About section: product marketing, growth and go-to-market for SaaS companies across Brazil and South Korea, launches, positioning, activation and retention, starting from customer behaviour.
  - **Devin:** his LinkedIn experience: full-stack engineering since 2022 in Go, JavaScript, Python, React and MongoDB, shipping new product releases and maintaining legacy software, earlier front-end work for a large telecom's site.
  - **No employer is named**, as with Julie (#63). Nothing came from their posts.
  - **Devin works with NextSketch part-time** (Nate, in session). His bio neither says it nor claims more, and Nate approved it that way (call 5).
- **Approval:** Nate approved both bios as drafted, in session on 2026-12-09, so they're owner copy, as Nate's and Julie's were after #63.
- **Unchanged:**
  - the eyebrow "Who you work with": now the board's, so its "DRAFT" comment is gone;
  - the headline "A small, senior-led team. On purpose." with coral "On purpose";
  - the intro;
  - Nate's, Julie's and Asha's bios and clips, and Nate's and Asha's titles and `alt` lines.

### The row (`about-section.tsx`)

| People | Below `lg:` | `lg:` (1024) | `xl:` (1280) |
|---|---|---|---|
| 3 | stacked, up to 448px | three across, 282.67px | three across, 368px |
| 4 | stacked | two over two, 436px | two over two, 436px |
| **5 (shipped)** | stacked | three over two, 282.67px, the two centred | three over two, 368px, the two centred |

- **Three across** is a six-column grid with each card spanning two. The first card of a two-card last row starts at column 2, so the pair is centred. A lone last card would start at column 3, which only matters for seven people.
- **Two across** (four people; also one or two) is a two-column grid in the `max-w-4xl` row. 436px is the card size the row had in October with two people.
- **The count decides the layout**, so adding or removing a person is still a content edit: no class to change.
- **The first three keep their places.** At 1280 and 1920 Nate, Julie and the third card sit at the same 368px widths and x as before (64 / 456 / 848; 384 / 776 / 1168). Devin and Asha sit centred beneath: at 1280 they span 260 to 1020 in a 64 to 1216 row. The row starts 180px higher at 360 and 112px higher at 768 to 1920, because the body lost a paragraph.

### The cards

Nothing in `team-avatar.tsx` changed. Same flip (click, Enter, Space; `aria-pressed`), flat at rest, loops that play only while on screen, posters only under reduced motion (#63, #64; build notes 38 and 40).

## Clip and poster files

Probed with a small MP4 box reader (no ffprobe on this machine).

| Card | Clip | Poster |
|---|---|---|
| Nate | `/team/nate.mp4`: 8,603,504 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart (unchanged) | `/team/nate-poster.jpg`: 95,977 bytes, 960×960 (unchanged) |
| Julie | `/team/julie.mp4`: 6,840,792 bytes, same format (unchanged) | `/team/julie-poster.jpg`: 51,274 bytes (unchanged) |
| **Caroline** | **`/team/caroline.mp4` (new)**: 4,280,508 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | **`/team/caroline-poster.jpg` (new)**: 63,115 bytes, 960×960 |
| **Devin** | **`/team/devin.mp4` (new)**: 7,700,738 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | **`/team/devin-poster.jpg` (new)**: 63,793 bytes, 960×960 |
| Asha | `/team/asha.mp4`: 721,399 bytes, 1440×1440, 5.04s, **HEVC**, not faststart (unchanged; the H.264 re-export is out of scope) | `/team/asha-poster.jpg`: 45,818 bytes (unchanged) |

- **Caroline's and Devin's clips** are the delivered `Caroline Team Preview.mp4` and `Devin Team Preview.mp4`, installed byte-identical (checked with `cmp`). The delivered names are source names only. Both files carry a top-level `uuid` box, as Asha's does (hers holds a C2PA content credential); installing byte-identical keeps whatever it holds.
- **Both loop cleanly.** Last frame against first, mean difference out of 255: Caroline 0.95, Devin 1.19. The same measure gives Nate 1.36 and Julie 1.0, matching build note 38's figures, so the method reproduces.
- **The posters are cut the way the other three were:** frame 0 drawn to a canvas in headless Chrome at 1440px, resized to 960×960 with `sharp` (Lanczos, mozjpeg quality 84). Both are clean frames, eyes open.
- **Weight:** the five clips are now 28.1 MB together, 12 MB of it new. They download only once About is on screen (`preload="none"`); #63's weight note applies to all five.

## Verification

All in headless Chrome over CDP against a production build (`next start`), with the guide pop-up marked closed.

- **The row**, at 360, 768, 1024, 1280 and 1920:
  - with three cards (first pass, `.claude/v4-08-shots/after-3`);
  - with four and five stand-in cards (`variant-4`, `variant-5`), never committed;
  - with the five real cards (`after-5`).
- **The board's text:** the rendered section, checked line by line against the board's markup. It matches except for Caroline's and Devin's bios, which take the place of the board's bracketed placeholders.
- **The back of the card fits, swept 1px at a time from 320 to 1920:**
  - Nate, Asha and Caroline fit every card, 21px or more clear of the flip mark (fill 48 to 92%).
  - Devin fits every card, 34px or more clear (fill 40 to 81%).
  - Julie still runs up to 4px into the padding at 336 to 343 and 368 to 372px, 8px clear of the mark: the item open since #66, her copy out of scope.
  - **Caroline's and Devin's first drafts (244 and 236 characters) ran into the padding at exactly Julie's widths.** I cut them to 227 and 202 characters, and both now clear it (call 4).
- **Keyboard:** all five cards focused, then Enter or Space (alternating) flips each (`aria-pressed` false to true, the back visible), and the same key flips it back. The 3D context is gone again once each is closed. Checked at 360, 768, 1024, 1280 and 1920.
- **Reduced motion:** no `play()` call on any team clip, all five paused at 0 under their posters, the flip instant.
- **Motion allowed:** all five clips play once the row is on screen (one `play()` each).
- **Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms` (clean, 71 files), all green.

## DRAFT lines (for Nate)

- ~~Caroline's `bio` and Devin's `bio`~~: **approved as drafted** (2026-12-09).
- `alt` lines: "Caroline, Lead Marketing Strategist at NextSketch", "Devin, Software Developer at NextSketch", "Julie, Director of Operations at NextSketch" (was "Julie, Client Partner at NextSketch").
- Still DRAFT from #63, unchanged here: Nate's `alt`, "Nate, Founder and Lead Architect of NextSketch".

Everything else that renders in the section is the board's or already-approved owner copy.

## Builder calls (come back for a yes or a change)

1. **A short last row is centred.** The board's five sit three over two, hard left, in the live three-column grid. I centred the two under the three, so five reads as a balanced group rather than a row with a hole.
2. **Four people sit two over two at 436px**, rather than three over one or four across. This only matters if the team changes. Four across fits only from `xl:` (270px cards, back text at 14px); at `lg:` four 206px cards can't hold a 250-character bio.
3. **A six-column grid, not a wrapping flex row.** The flex version worked, but the minified CSS rounded its widths, drawing the cards at 367.98px on a fractional x. The grid keeps them at exactly 368px on whole pixels, where the clips are sharpest (build note 38).
4. **The two bios were cut to fit.** "leading" and "actually" left Caroline's. Devin's lost "from new releases to legacy code".
5. **Devin's bio doesn't mention part-time.** It describes his engineering and what he builds for clients. **Closed:** Nate approved the bio as drafted.
6. **The two posters are builder-cut** from frame 0. Replace either with an owner still under the same name if you like.

## Deviations from the brief

- **The bios didn't come as files:** they're builder-written from the LinkedIn profiles Nate named. Nate approved both as drafted, so D14's "real bio" is met.
- The brief's "with the cards you shipped, and with three cards" was checked both ways: five shipped, and three was the first pass.
- The 1024 width was shot after but not before. The first three cards at 1024 are the same by construction (three across in an 896px row).

## Docs touched

- `docs/decision-log.md`: row #92 with its amendment, and unit 08 first on "Still open".
- `docs/04-ux-spec.md` 4.20: §About team, with the V4 copy, Julie's title, all five cards, the row for three, four or five, the 1px fit sweep and the two new clips.
- `docs/03-site-architecture.md` 3.11: Home's (04), and the About row of the section table.
- `docs/05-business-rules.md` 3.8: §4.1, where (04) traces to #92, Caroline's and Devin's bios are DRAFT, and a card ships only with its real bio and clip.
- `docs/06-taxonomy.md` 3.15: §6 `about`; §7 the two new clips and posters with their source names; §8 the five ids and titles.
- `docs/02-prd.md` 3.4: F7.
- `07-technical-spec.md` unchanged: no source file was added or removed; `public/team/` already holds one clip and poster per member.

## For Nate

- ~~Approve or edit Caroline's and Devin's bios~~: approved as drafted (2026-12-09).
- Review the builder calls and the DRAFT `alt` lines.
- Open the PR from `v4/08-team` **into `sprint/v4`**.
