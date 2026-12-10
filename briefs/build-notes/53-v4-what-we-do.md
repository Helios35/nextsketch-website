# Build Note 53: V4 Unit 07, Home: What We Do

**Date:** 2026-12-09 · **Branch:** `v4/07-what-we-do` · **Base:** `sprint/v4` @ `c0919e6` (unit 06 merged, PR #60)
**Status:** COMPLETE, waiting on Nate's review. Home gains (01) What we do: six jobs, each tied to its step, each with its diagram. Five diagrams are reworked for law firm and real estate examples, and marketing automation is new. At 1440, each item matches its close-up on the board to within 0.75% of pixels. `/pricing` and the step pages are pixel-identical to before. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decision:** **#91** (What we do on Home). Next free row **#92**, next build note **54**.
**Brief:** "V4 Unit 07: Home, What We Do" (2026-12-09). Unchanged since this morning.

---

## Pre-flight

- Clean tree. `v4/07-what-we-do` cut from `sprint/v4` @ `c0919e6`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 00, brief 07, build notes 52 and 37, rows #60 to #62;
  - the six close-ups (`screens\what-we-do\1-intake-triage.png` to `6-product-support.png`);
  - the Home board's What we do markup (`pages\01-home.html`);
  - the canvas source (`source\Home-v4.dc.html`): every item's diagram, plus the canvas CSS that holds the list, the panel and two diagrams' geometry;
  - every diagram file, `diagram.tsx` and `src/content/diagrams.ts`.
- **What the canvas told me:**
  - Marketing, quotes and documents are the site's own `BeforeAfterDiagram` (same 300×520 / 400×300 grid and flows) with new words.
  - Weekly reporting is the dormant build-from-scratch drawing with new words.
  - Intake triage and product support are new compositions. Their geometry is in the canvas CSS, which I converted to the site's grid units.
  - Two canvas rules are canvas-only. It forces the wide drawing at every width (it can't run container queries), and it pins the panel at 29rem from `xl:`. I kept the second and not the first (call 1).
- **Before-shots:** `sprint/v4` @ `c0919e6` is byte-identical to unit 06's final branch, so unit 06's after-shots are this unit's before-shots (`.claude/v4-07-shots/before`, gitignored).

## What shipped

### The section (`what-we-do-section.tsx`, a client component; copy in `src/content/what-we-do.ts`)

- **(01) What we do at `#what-we-do`**, between the hero and (02) What we build. The board's heading ("What we take off your team's plate.", coral "plate") and intro.
- **Six jobs**, in the board's order:

  | # | Job | Step | Diagram |
  |---|---|---|---|
  | 01 | Intake triage | Step 1 | `IntakeTriageDiagram` |
  | 02 | Marketing automation | Step 1 | `MarketingAutomationDiagram` (new) |
  | 03 | Weekly reporting | Step 1 | `WeeklyReportingDiagram` |
  | 04 | Quotes and proposals | Step 3 | `QuotesProposalsDiagram` |
  | 05 | Document and data entry | Step 3 | `DocumentEntryDiagram` |
  | 06 | Product support | Step 3 | `ProductSupportDiagram` |

- **Each job shows:**
  - its line;
  - its step's caption behind `StepMark` (read from `STEPS`);
  - "See Step N", linked to the step page and named "See Step 1: AI Strategy & Setup";
  - its diagram.

### The interaction (the board's)

- **One job open at a time**, the first on arrival. Picking the open job leaves it open, so a job always shows.
- **Rows:**
  - each row is a button (`aria-expanded`, `aria-controls`) over a region holding the job's line;
  - at rest a row shows its hairline on hover;
  - open, it's a `card` with a linen number disc and a linen name;
  - each row ends in its step's colour mark.
- **From `lg:` (1024px):**
  - the list and a panel sit side by side, with a 4rem gap;
  - the panel shows the open job's step line and diagram, re-entering on `rise-in` when the job changes;
  - the list fills the panel's height and scrolls inside it if it must;
  - **from `xl:`** the diagram's frame is at least 29rem with the drawing centred, so the panel keeps its height between jobs (the board's rule).
- **Below `lg:`** the step line and the diagram open inside the job's region.
- **Motion:** the region opens over 350ms (rows 0fr to 1fr, with opacity) and colours change over 250ms. Under reduced motion there are no transitions, no `rise-in` and no diagram motion.
- **Screen reader:**
  - a list named "What we do" of six buttons, each with its expanded state;
  - the open region holds the job's line;
  - from `lg:`, where the step shows in the panel, the region also holds the step's caption as visually hidden text, so the step is heard when a job opens.

### The diagrams (#60 to #62, the board's close-ups, word for word)

- **Intake triage (new composition; replaces email triage).**
  - Left, "Coming in · Overnight": four channels with the agent at each edge.
  - Right, "Every morning · Sorted": four lanes. Urgent is the coral emphasis, with the two coral dots that end there. "Sorted" is in the done colour.
  - Dots change lanes along a dashed spine, placed with the new `Packet`.
- **Marketing automation (new).** `BeforeAfterDiagram` with email triage's row parts:
  - before, "1 new listing": six jobs by hand;
  - after, "Scheduled" (done colour): four drafts;
  - "Replies" is the coral emphasis;
  - the hub reads "Automation".
- **Weekly reporting.** `ProductBuildDiagram` (the build-from-scratch drawing, now taking its words as a prop) with the board's words: Weekly report · Week 42, This week, Trends (drawing), Summary, and Pull/Chart/Write/Send at Mon 7:50 (coral). **The four tool toggles retired** with the old composition.
- **Quotes and proposals** (was quoting and intake): Ana Reyes' will-and-trust request, deed.pdf, quote Q-1042 for $2,750, routed to Maya Kim, Attorney (coral).
- **Document and data entry:** 23 transaction files (the addendum on top) and four transaction rows with closing dates in the stacked drawing. **The checks are in the done colour.** "0 retyped" is coral.
- **Product support** (was the ongoing support chart):
  - the client portal's load time, with the spike "Slow uploads" (coral) and "Fixed" (done colour);
  - 0.8s now, with the agent at the line's end and a dot travelling it;
  - uptime 99.98% with 20 daily bars (the slow day coral), 0 errors today, 4 updates this month.
  - **The weekly-users scrubber retired.**

### System changes (extensions, not forks)

- **`diagram.tsx`:**
  - `Packet`, a dot on its own path, `foreground` or `brand`. `Flow` now draws through it, with identical output.
  - `DoneTitle`, and `Panel`'s `done`.
  - `BeforeAfterDiagram`'s `hubLabel` and `after.done`.
  - Full-width roots for `BeforeAfterDiagram` and `RowDiagram`. They were `max-w-md` below `lg:` for the old service rows.
- **`product-diagrams.tsx`:** `ProductBuildDiagram` and `ProductBuildContent`. `BuildFromScratchDiagram` is now that composition with its own words.
- **`arrow-link.tsx`:** `ArrowLink` takes `label` (its accessible name).
- **`diagrams.ts`:**
  - **new:** `INTAKE_TRIAGE`, `MARKETING_AUTOMATION`, `QUOTES_PROPOSALS`, `PRODUCT_SUPPORT`;
  - **reworded:** `WEEKLY_REPORT`, `DOCUMENT_ENTRY`;
  - **added:** `DIAGRAM_WORDS.automation`;
  - **retired:** `EMAIL_TRIAGE`, `QUOTING_INTAKE`, `ONGOING_TEAM`, `weeklySourceLabel`.
- **Renamed by job:**
  - `QuotingIntakeDiagram` → `QuotesProposalsDiagram`;
  - `ProductTeamDiagram` → `ProductSupportDiagram` (file `product-team-diagram.tsx` → `product-support-diagram.tsx`, via `git mv`).
- **Replaced:** `EmailTriageDiagram` by `IntakeTriageDiagram` (`intake-triage-diagram.tsx`).

### Went dormant (on disk, still compiling)

- `BuildFromScratchDiagram` and `FinishStartedDiagram` (`product-diagrams.tsx`) and their content.
- `ServiceBlockVisual`, repointed at the reworked diagrams so it still compiles.
- The `law` and `real-estate` tokens stay named and unused (call O8).

## Every DRAFT line

**None rendered.** The heading, intro, six names and lines, every string inside the six diagrams and every diagram's accessible name are the board's, word for word.

**For review anyway:** the six accessible names come from the board's markup (`aria-label`), not its pictures, so you haven't seen them on a board. They're in `src/content/diagrams.ts` (`label` on each).

## Deviations from the brief, and calls for Nate

1. **Phones use the narrow drawings.** The board forces the wide drawing at every width, but that's the canvas (it can't run container queries). The site keeps its own: below 24rem of diagram width (any phone) a diagram draws its narrow version. Before and after stack; intake triage keeps its two columns; weekly reporting and product support have one drawing at every width.
   - Two narrow drawings make room:
     - **intake triage** drops its header titles ("Overnight", "Sorted") and its lane icons, and tightens its rows;
     - **product support** starts "Fixed" beside its dashed line below 28rem, where it ran into "Slow uploads".
   - The wide drawings are untouched (the close-up diffs are identical before and after these changes). **Recommend:** keep them. A stacked phone drawing for intake triage would read better still, as a follow-up if you want it.
2. **The closed rows' number sits on `secondary`, not the board's `muted`.** `muted-foreground` on `muted` measures 4.18:1, under the 4.5:1 floor. On `secondary` it's 4.63:1, and the two greys are a step apart.
3. **The panel's content re-enters on the site's `rise-in`** (200ms, rise only), not the canvas's own 350ms rise-and-scale. No new keyframe: the motion vocabulary holds.
4. **Two diagrams lost their controls** with their old compositions: the weekly report's tool toggles and the support chart's scrubber. The board draws neither, so no diagram has a control now.
5. **Without JavaScript only the first job opens.** The board's buttons need JavaScript. The site's other accordions use `<details>`, which work without it. All six lines are in the page's markup (hidden until opened), but only the open job's diagram is. **Recommend:** keep the board's buttons.
6. **Docs beyond the brief's list:** `05-business-rules.md` §4.1, `06-taxonomy.md`, `07-technical-spec.md`.

## Verification

**Against the board's close-ups (1440):** each item, section shot against its close-up, pixel by pixel:

| Item | Pixels off by > 8/255 | Pixels off by > 32/255 |
|---|---|---|
| Intake triage | 1.54% | 0.60% |
| Marketing automation | 1.77% | 0.74% |
| Weekly reporting | 1.35% | 0.59% |
| Quotes and proposals | 1.61% | 0.73% |
| Document and data entry | 1.56% | 0.68% |
| Product support | 1.33% | 0.57% |

The differing rows are the heading and the open item's text lines, the same rows in every item. That pattern points to text rasterizing differently rather than to layout.

**Section shots:** each item at 360, 768, 1280, 1440 and 1920 (`.claude/v4-07-shots/wwd`). Home and all routes full-page are in `.claude/v4-07-shots/after`.

**Nothing else moved:** `/pricing` and the three step pages, before and after at all four widths: **95 of 95 tiles pixel-identical**.

**Behaviour** (headless Chrome, production build, at 360 and 1440):
- **One open at a time:** only the picked job is `aria-expanded="true"`, and exactly one diagram is visible.
- **Step links:** each job's "See Step N" goes to the right page (Step 1 → `/services/ai-strategy-setup`, Step 3 → `/services/agentic-systems`) and is named "See Step N: name".
- **Contrast:** every text inside all six diagrams is 4.5:1 or better at both widths. The lowest is 4.63:1 (a group head's label on `secondary`).
- **Reduced motion:** no animation runs in the section for any of the six.
- **Keyboard:** Tab moves between jobs; Enter and Space open one and close the last; focus is visible.
- **Accessibility tree:** the list "What we do", six buttons with their expanded state, and the open region named for its job. From `lg:` the region's text ends with the step's caption.
- **`#what-we-do`** lands 80px from the top. The section numbers run (01) to (06).
- **No sideways scroll at 360** with any job open.

**Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓.

**Not checked:** Safari, Firefox, iOS and Android; a real screen reader (roles and states read from Chrome's accessibility tree); the ambient motion's look in a moving browser (checked off under reduced motion only).

## For Nate

- **Open the PR from `v4/07-what-we-do` into `sprint/v4`.**
- **Wants a yes or a change:** calls 1, 2 and 5, and the six diagram accessible names.
- Unit 08 (Who you work with) is next. It needs Caroline's and Devin's bios and videos (the clips are in the project folder; the bios aren't yet).
