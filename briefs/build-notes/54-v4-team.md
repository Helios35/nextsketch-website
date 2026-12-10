# Build Note 54: V4 Unit 08, Home: Who You Work With

**Date:** 2026-12-09 · **Branch:** `v4/08-team` · **Base:** `sprint/v4` @ `daff442` (unit 07 merged, PR #61)
**Status:** COMPLETE, waiting on Nate's review. (04) Who you work with reads like the V4 board: the board's body paragraph, and Julie's new title, Director of Operations. The row is ready for four or five people. **Three cards ship (Nate, Julie, Asha). Caroline's and Devin's cards are held:** their clips are in the project folder, but their bios are not. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#92** (the team grows to five). Next free row **#93**, next build note **55**.
**Brief:** "V4 Unit 08: Home, Who You Work With" (2026-12-09). Unchanged since this morning.

---

## Pre-flight

- Clean tree. `v4/08-team` cut from `sprint/v4` @ `daff442`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 00, brief 08 and the sprint plan's unit 08 row and asset list;
  - build notes 53, 38 and 40, and rows #63, #64 and #66;
  - the Home board's (04) markup (`pages\01-home.html`) and its screenshot (`screens\parts\01-home\04.png`);
  - `about-section.tsx`, `team-avatar.tsx`, `ABOUT` in `copy.ts`, `TeamMember`.
- **The assets.** I searched the whole project folder for Caroline's and Devin's assets:
  - **Clips: delivered.** `Caroline Team Preview.mp4` and `Devin Team Preview.mp4` sit at the folder's top level.
  - **Bios: not delivered.** Neither bio is anywhere in the folder. The board's two bios are bracketed placeholders ("[Short bio for Caroline: …]"), which the mock-ups' README lists under "don't build".
  - So, as the brief says, **both cards ship absent** (D14). Nothing says "headshot needed" and no bracketed bio ships.
- **What the board told me:**
  - The heading and intro are already the site's, word for word.
  - The body is one paragraph, the brief's.
  - The titles are the brief's table. Julie's appears as "DIRECTOR OF OPERATIONS" (the micro-label's uppercase).
  - The board draws its five cards in the live grid (`lg:grid-cols-3`), so at 1440 Devin and Asha sit hard left under the first three, leaving a hole on the right (call 1).
- **Before-shots:** `sprint/v4` @ `daff442` at 360, 768, 1280 and 1920 (`.claude/v4-08-shots/before`, gitignored), with the guide pop-up marked closed so it doesn't cover the row.
- **Gap list:**
  1. `ABOUT.body`: two paragraphs become the board's one.
  2. Julie: title and `alt`.
  3. The row: centre a short last row; make four people read well.
  4. Caroline and Devin: held; their place in the order recorded.
  5. The `page.tsx` comment that still said About waits for unit 08.
  6. Docs, row #92, this note.

## What shipped

### The copy (`ABOUT` in `src/content/copy.ts`)

- **Body:** "No account managers and no hand-offs between departments. We run this business on the same AI tools we set up for clients. We use what we sell." It replaces #63's two paragraphs ("When you work with NextSketch, you work with the people who learn your business…" and "NextSketch runs agent-native…"). Board copy, word for word, "hand-offs" hyphenated as the board has it.
- **Julie:** title "Director of Operations" (call O7, was "Client Partner"). Her `alt` is now "Julie, Director of Operations at NextSketch" (builder DRAFT).
- **Unchanged:**
  - the eyebrow "Who you work with": now the board's, so its "DRAFT" comment is gone;
  - the headline "A small, senior-led team. On purpose." with coral "On purpose";
  - the intro;
  - Nate's, Julie's and Asha's bios and clips, and Nate's and Asha's titles and `alt` lines.
- The comment on `ABOUT.team` records the V4 order (Nate, Julie, Caroline, Devin, Asha) and how Caroline and Devin join.

### The row (`about-section.tsx`)

| People | Below `lg:` | `lg:` (1024) | `xl:` (1280) |
|---|---|---|---|
| 3 (today) | stacked, up to 448px | three across, 282.67px | three across, 368px |
| 4 | stacked | two over two, 436px | two over two, 436px |
| 5 | stacked | three over two, 282.67px, the two centred | three over two, 368px, the two centred |

- **Three across** is a six-column grid with each card spanning two. The first card of a two-card last row starts at column 2, so the pair is centred. A lone last card would start at column 3, which only matters for seven people.
- **Two across** (four people; also one or two) is a two-column grid in the `max-w-4xl` row. 436px is the card size the row had in October with two people.
- **The count decides the layout**, so adding a person is still a content edit: no class to change.
- **With three people nothing moves.** Measured at 1280 and 1920: 368px cards at x 64 / 456 / 848 and 384 / 776 / 1168, the same as before. At 360 and 768 the stacked cards keep their 312px and 448px. Only the row's vertical position changes, because the body lost a paragraph: 180px higher at 360, 112px at 768 to 1920.

### The cards

Nothing in `team-avatar.tsx` changed. Same flip (click, Enter, Space; `aria-pressed`), flat at rest, loops that play only while on screen, posters only under reduced motion (#63, #64; build notes 38 and 40).

## Cards shipped and held

**Shipped**: files unchanged, not a byte touched. Probed with a small MP4 box reader (no ffprobe on this machine).

| Card | Title | Clip | Poster |
|---|---|---|---|
| Nate | Founder / Lead Architect | `/team/nate.mp4`: 8,603,504 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | `/team/nate-poster.jpg`: 95,977 bytes, 960×960 |
| Julie | Director of Operations | `/team/julie.mp4`: 6,840,792 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | `/team/julie-poster.jpg`: 51,274 bytes, 960×960 |
| Asha | AI Content Creator | `/team/asha.mp4`: 721,399 bytes, 1440×1440, 5.04s (121 frames), **HEVC**, no audio, not faststart (build note 40; the H.264 re-export is out of scope) | `/team/asha-poster.jpg`: 45,818 bytes, 960×960 |

**Held: waiting only on their bios.** Both clips already meet the spec the sprint plan asks for (square loop, 1440 × 1440, about 5 seconds, H.264):

| Person | Title | Delivered clip | Waits on |
|---|---|---|---|
| Caroline | Lead Marketing Strategist | `Caroline Team Preview.mp4`: 4,280,508 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | her bio, about 250 characters |
| Devin | Software Developer | `Devin Team Preview.mp4`: 7,700,738 bytes, 1440×1440, 5.04s (121 frames), H.264, no audio, faststart | his bio, about 250 characters |

Both files carry a top-level `uuid` box, as Asha's does; hers holds a C2PA content credential. Installing byte-identical keeps whatever it holds.

**When a bio arrives, the card is a content edit:**

1. Add a row to `ABOUT.team` between Julie and Asha, with `id` `caroline` or `devin`, the board's name and title, an `alt` line in the others' form, the bio, and the two paths.
2. Copy the clip byte-identical to `/public/team/{id}.mp4`.
3. Cut its first frame to a 960×960 JPEG at `/public/team/{id}-poster.jpg`, as the other posters were.

The row lays itself out for four or five.

I didn't install the two clips now. Without a card they'd be about 12 MB that nothing on the site uses, and the brief ships a person's assets with their card.

## Verification

All in headless Chrome over CDP against a production build (`next start`), with the guide pop-up marked closed.

- **The row with the cards shipped (three)**, at 360, 768, 1024, 1280 and 1920 (`.claude/v4-08-shots/after-3`): the board's copy (checked as text against the board's markup), Julie's title, and the card geometry above.
- **The row with four and five people**, at the same widths (`.claude/v4-08-shots/variant-4`, `variant-5`). I temporarily added stand-in rows that reused Julie's and Nate's clips and bios, built, shot and measured, then restored `copy.ts` from a backup. None of it was committed.
  - Five: three over two, the two centred (at 1280 they span 260 to 1020 in a 64 to 1216 row).
  - Four: two over two at 436px, centred.
- **The back of the card fits** at every width checked, for every card:
  - the bio stays inside the padding and clear of the flip mark;
  - 16px type at 360, 24px at 768, 14px at 1024, 18px at 1280 and 1920;
  - on the four-person 436px cards: 18px, ending 90px or more above the mark.
- **Keyboard:** each card focused, then Enter (Nate, Asha) or Space (Julie) flips it (`aria-pressed` false to true, the back visible), and the same key flips it back. The 3D context is gone again once it's closed (flat at rest).
- **Reduced motion:** no `play()` call on any team clip, every video paused at 0 under its poster, the flip instant.
- **Motion allowed:** all three clips play once the row is on screen (one `play()` each).
- **Gates:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run banned-terms` (clean, 71 files), all green.

## DRAFT lines (for Nate)

- Julie's `alt`: "Julie, Director of Operations at NextSketch" (it follows her title; it was "Julie, Client Partner at NextSketch").
- Still DRAFT from #63, unchanged here: Nate's `alt`, "Nate, Founder and Lead Architect of NextSketch".

Everything else that renders in the section is the board's.

## Builder calls (come back for a yes or a change)

1. **A short last row is centred.** The board's five cards sit three over two, hard left, in the live three-column grid. I centred the two under the three, so five reads as a balanced group rather than a row with a hole.
2. **Four people sit two over two at 436px**, rather than three over one (a lone card under three) or four across. Four across fits only from `xl:` (270px cards, back text at 14px). At `lg:` four 206px cards can't hold a 250-character bio.
3. **A six-column grid, not a wrapping flex row.** The flex version worked, but the minified CSS rounded its widths, drawing the cards at 367.98px on a fractional x. The grid keeps them at exactly 368px on whole pixels, where the clips are sharpest (build note 38).
4. **Caroline's and Devin's clips are not installed yet** (see above).

## Deviations from the brief

- None in scope. The brief's "with the cards you shipped, and with three cards" is one check here, because three shipped. I added the four- and five-card checks so the row is proven before Caroline and Devin arrive.
- The 1024 width was shot after but not before. The before and after cards at 1024 are the same by construction (three across in a 896px row).

## Docs touched

- `docs/decision-log.md`: row #92, and unit 08 first on "Still open".
- `docs/04-ux-spec.md` 4.20: §About team, the V4 copy, Julie's title, the row for three, four or five, and the 436px card's fit.
- `docs/03-site-architecture.md` 3.11: Home's (04), and the About row of the section table.
- `docs/05-business-rules.md` 3.8: §4.1, (04) traces to #92; a card ships only with its real bio and clip.
- `docs/06-taxonomy.md` 3.15: §6 `about`; §7 Caroline's and Devin's reserved ids, files and source names; §8 the titles.
- `docs/02-prd.md` 3.4: F7.
- `07-technical-spec.md` unchanged: no file was added or removed.

## For Nate

- **Send Caroline's and Devin's bios** (about 250 characters each, in plain words). Each card is then a content edit (above), which can land before or after launch (D14).
- Review the builder calls and the DRAFT line.
- Open the PR from `v4/08-team` **into `sprint/v4`**.
