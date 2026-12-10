# Build Note 47: V4 Unit 01, Groundwork (steps and colors)

**Date:** 2026-12-09 · **Branch:** `v4/01-groundwork` · **Base:** `sprint/v4` @ `fab02e4` (created from `main` by this unit and pushed)
**Status:** COMPLETE, waiting on Nate's review. The three steps are defined once, the colour tokens are named by job, and Rules 3.1 to 3.3 and the build check match V4. The site looks exactly the same: every screenshot of `/`, `/pricing` and both service routes at 360, 768, 1280 and 1920 is pixel-identical to `main`. All four gates green. No PR: Nate opens it, **into `sprint/v4`, not `main`** (sprint decision D1).
**Decisions:** **#79** (the three-step ladder), **#80** (colours by job), **#81** (V4's buttons). Next free row **#82**, next build note **48**.
**Brief:** "V4 Unit 01: Groundwork (steps and colors)" (2026-12-09), under "V4 Unit 00: Sprint Rules" and the V4 sprint plan, all in the site project folder (`__WORK\2027\Next-Sketch-Site-Project\V4-Sprint`).

---

## Pre-flight

- Clean tree on `main` @ `fab02e4` (PR #54, build note 46). `sprint/v4` did not exist, so this unit created it from `origin/main` and pushed it, then cut `v4/01-groundwork` from it.
- Read: brief 00 and brief 01, the sprint plan, the mock-ups' README, build notes 46 and 41, `AGENTS.md`, `CLAUDE.md`, the decision log's numbering paragraph, rows #77 and #78 and its "Still open" footer, `docs/05-business-rules.md` §3 and §4.1, `docs/06-taxonomy.md` §1, §5, §8 and §9, `docs/04-ux-spec.md` §Live palette, §Measured contrast and §Identifying colours, and `docs/02-prd.md`'s overview.
- The step lines were read from `Mockups\pages\02-pricing.html` and the What we build section of `Mockups\pages\01-home.html`, as the brief says. No asset was needed.

### The surfaces this unit touches, and who reads them

| Shared piece | Where | Read by | What this unit does |
|---|---|---|---|
| Step data | none before this unit | none | New: `STEPS` in `src/content/steps.ts`; types in `src/lib/types.ts` |
| `PRICES` | `src/content/services.ts` | `src/content/pricing.ts` only (the two `/pricing` tiers' `headlinePrice`) | Now reads Step 2's and Step 3's prices; same strings |
| `offer-agentic-system`, `offer-product` | `globals.css` | `offer-tab.tsx` (`TAB_COLOUR`), `levels-band.tsx` (`OFFER_LINE`) | Renamed `step-3` and `done`; both readers moved to the new names |
| `chart-1`, `chart-2`, `chart-4`, `chart-5` | `globals.css` | `level-*`, `guide` (no component writes `chart-*`) | Given job names `law`, `step-1`, `step-2`, `real-estate`; `guide` now points at `step-1` |
| `level-1` to `level-5` | `globals.css` | `level-mark.tsx` | Untouched (they stay until unit 06) |
| `guide` | `globals.css` | `guide-offer.tsx` | Points at `step-1` (same value); a comment in `guide-offer.tsx` |
| Banned terms | `scripts/check-banned-terms.mjs` | CI and `npm run banned-terms` | "book a call" dropped |

The offer tab is on the home Services cards, the `/pricing` tiers and both service routes (ribbon, rows, agentic list cards). The levels band's offer lines are on Home. All of them were in the before-and-after screenshots.

## What shipped

### The three steps, defined once

`src/content/steps.ts` exports `STEPS` and three helpers. Types are in `src/lib/types.ts`: `StepNumber` (`1 | 2 | 3`), `StepColor` (`` `step-${StepNumber}` ``) and `Step`.

| Field | Step 1 | Step 2 | Step 3 | Source |
|---|---|---|---|---|
| `number` | 1 | 2 | 3 | |
| `name` | AI Strategy & Setup | Internal Tool | Agentic Systems | both boards |
| `mark` | `step-1` | `step-2` | `step-3` | #80 |
| `price` | $1,198 | $2,998 | $9,998 | Pricing board |
| `priceLabel` | While we work | While we build | While we build | Pricing board |
| `term` | Two months minimum. Planned for about three. | Two months minimum. | Two months minimum. | Pricing board |
| `cta` | Start with Step 1 | Plan your tool | Scope your system | both boards |
| `home.line` | Where AI fits, and your team using it | Software you own, built around how you work | AI agents doing real work | Home board |
| `home.tag` | Most clients start here | Software you own | AI agents | Home board ("Step 1 · Most clients start here") |
| `home.next` | Next: software of your own, in Step 2. | Next: agents inside it, in Step 3. | Every build starts with a process map. | Home board |
| `pricing.line` | Where most clients start. | Software you own. No AI. | AI agents doing real work. | Pricing board ("Step 1. Where most clients start.") |
| `pricing.next` | "Ready for more? " + Step 2 + " builds software you own." | "Want agents inside it later? That's " + Step 3 + "." | none | Pricing board (the step's name is a link there) |

Helpers:

- `stepOf(n)`: one step by number, the `levelOf` pattern.
- `stepLabel(n)`: "Step 1".
- `stepCaption(n)`: "Step 1 · AI Strategy & Setup", with a middle dot, as the boards caption a step.

**Prices live in `STEPS` and nowhere else.** `PRICES` (the old offerings' map, read by `/pricing`'s two tiers until unit 04) is now:

```ts
"agentic-system": { monthly: stepOf(2).price },  // "$2,998", as before
product: { monthly: stepOf(3).price },           // "$9,998", as before
```

So "$2,998" and "$9,998" are written once in `src/`, in `steps.ts`. Nothing renders `STEPS` yet: units 02 to 06 move each surface onto it.

### The token map

| Old name | New name | Value | Job (#80) |
|---|---|---|---|
| (none; `chart-2`) | `step-1` → `var(--chart-2)` | `#698EDD` | Step 1, and the guide (pop-up and covers) |
| (none; `chart-4`) | `step-2` → `var(--chart-4)` | `#B077C2` | Step 2 |
| `offer-agentic-system` | `step-3` | `#C99A2E` | Step 3 |
| `offer-product` | `done` | `#7FA85E` | Done and live states in visuals |
| (none; `chart-1`) | `law` → `var(--chart-1)` | `#D17359` | Law firms |
| (none; `chart-5`) | `real-estate` → `var(--chart-5)` | `#7A9F46` | Real estate |
| `guide` → `var(--chart-2)` | `guide` → `var(--step-1)` | `#698EDD` | The guide card (unchanged) |

- Each new name is on `:root` and in the `@theme inline` bridge, so `bg-step-1`, `text-done` and so on compile. `--color-offer-*` is gone, so `bg-offer-*` no longer compiles.
- **Readers moved:** `offer-tab.tsx` and `levels-band.tsx` map `agentic-system` to `bg-step-3` and `product` to `bg-done`.
- **Kept:** the five `level-*` tokens (until unit 06), the five `chart-*` steps (their source values; amber `chart-3` is charts only), and coral.

### The rules

- **Rule 3.1** adds "Book a 20-minute call" (the main call), "Start with Step 1", "Plan your tool", "Scope your system", "Pick a time", "Download the guide", "Keep reading" and "Download the PDF". The five existing buttons stay. "Download the guide" was a carve-out (#76) and is now in the set.
- **Rule 3.2** and `scripts/check-banned-terms.mjs` drop "Book a Call". Every other term stays.
- **Rule 3.3** names the three steps as the offer names, says "Agentic Systems" is never "platform", says marketing is never an offer, and notes that Internal Tool returns as Step 2 (reversing #53 and #72's "does not return"). The five levels stay in the rule until unit 06.
- **Rule 4.1** gains a V4 bullet: V4 copy traces to #79 to #81 and the V4 boards (D3, D4).

### Docs

| File | Change |
|---|---|
| `decision-log.md` | Rows #79, #80, #81; the numbering paragraph (V4 on `sprint/v4`, next #82); a "Still open" item for this unit |
| `05-business-rules.md` → v3.1 | §3.1, §3.2, §3.3, §4.1 (the V4 trace, and the offer colours' rename in the level-language line) |
| `06-taxonomy.md` → v3.9 | §1 the three steps (new subsection) and the two offerings marked replaced; the canonical-source line; §5 39 colour names, the six job names, the accent paragraph and the chart paragraph; §8 the naming rule; §9 two rows |
| `04-ux-spec.md` → v4.13 | How-to step 3; §Live palette (rows for `step-*`, `done`, `law` and `real-estate`; the offer row replaced; the `guide` row); the tokens paragraph; §Measured contrast (two rows); §Identifying colours (a V4 subsection, and #67's rows and close pairs under their new names) |
| `02-prd.md` → v3.0 | The look paragraph and a new "The offer, CHANGING" paragraph |
| `07-technical-spec.md` → v2.9.1 | The file tree: `steps.ts` is the one place a price lives |

## Every DRAFT line

**None.** No rendered string was added or changed. Every string in `STEPS` is board copy, word for word (D4). The caption's form ("Step 1 · AI Strategy & Setup") and "Step n" are the boards' too.

## Deviations from the brief, and calls for Nate

Each is built the way recommended. None was resolved silently.

1. **Each step keeps two one lines and two "next" lines.** The brief asks for "one line" and the "what comes next" lines from both boards, word for word, but the boards word them differently. For example, Step 1 is "Where AI fits, and your team using it" on Home and "Where most clients start." on Pricing. `Step` keeps both, each under its board (`home`, `pricing`), so units 04 and 06 each read their own. **Recommend:** keep.
2. **`PRICES` reads the steps' prices.** "Prices live in exactly one place" and "no visible change" together left one way to do it. The old tiers still show $2,998 and $9,998 until unit 04, and those are now Step 2's and Step 3's prices, so `PRICES` reads them from `STEPS` rather than repeating the strings. The code says, in a comment, that this is a shared figure and not a claim that Agentic System Integration is Step 2. **Recommend:** keep until unit 04 removes the tiers' last read. The alternative is two copies of each figure for the length of units 02 to 03.
3. **AI Product Development's offer tab now reads `done`.** That is decision D5's rename ("`offer-product` becomes `done`"), the same green, until units 04 to 06 retire the tab. Nothing looks different. It is worth knowing only if someone reads the class names in between.
4. **Rule 3.1 still names "Start a Conversation" as the primary CTA.** The rule now says "Book a 20-minute call" is V4's main call and that the live hero takes it in unit 06. Until then the live hero still says "Start a Conversation", and the doc says so rather than describing a hero that isn't built.
5. **"Download the guide" moved from carve-out to set** (Rule 3.1). The brief lists it with V4's form actions. Nothing else about it changed.
6. **Steps are keyed by number, with no slug.** Unit 05 owns the routes (call O1) and unit 02 the form's payload values. Adding slugs now would fix those names before their units. **Recommend:** each unit adds the field it needs.
7. **No step-mark component.** Nothing renders a step yet, and the boards draw the mark as a 10px square with 2px corners. The first unit that draws one (02 or 04) should add it once, beside `OfferTab` and `LevelMark`, so it isn't built three times.
8. **Docs beyond the brief's list:** `07-technical-spec.md` (its file tree said `services.ts` was "the one place a figure lives", which stopped being true) and Taxonomy §8 and §9 (the naming rule and the deprecation log reach the renamed tokens).
9. **Docs left as they are, on purpose.** `03-site-architecture.md`, the rest of `07-technical-spec.md`, `08-runbook.md`, Taxonomy §3 and §6, and the UX spec's live-component sections still describe the two offerings on the live surfaces, because those surfaces haven't moved. The sprint plan's paperwork table gives each to the unit that changes its surface. `scope-lock-mvp.md`'s "no booking link" is unit 03's.
10. **A fact about the build check:** "Book a 20-minute call" never matched the old "book a call" pattern (the words between "a" and "call" broke the match). Main's gate passes it too. Dropping the term is what lets a plain "Book a call" through. Recorded in #81.
11. **Numbering on `sprint/v4`.** The log's numbering paragraph now says V4's rows live on `sprint/v4` until the launch merge, and that the next row is #82.

## Verification

**No visible change: before and after, pixel for pixel.**

- **Method.** Headless Chrome over CDP, 1x, reduced motion, LCD text off, the guide card pre-dismissed in `localStorage` so it can't cover a tile, scrollbars hidden. Four routes (`/`, `/pricing`, `/services/agentic-system`, `/services/product`) at 360, 768, 1280 and 1920 wide, each captured as 900px-tall viewport tiles scrolled down the whole page: 113 tiles. `main` was built from `git archive` and served beside the branch's production build.
- **Result.** The branch against a second run of `main`: **113 of 113 tiles pixel-identical**, with page heights equal on all 16 route-width pairs.
- **The noise floor.** `main` against itself, two runs: 111 of 113. The two that differ are the About team portrait on Home at 360, where the poster image decodes up to 7/255 differently from run to run (the next/image re-encoding build-note 40 recorded). The branch against the first `main` run shows the same two tiles with the same counts, so that is noise, not this change.
- Screenshots are in `.claude/v4-01-shots/` (gitignored): `before`, `before-rerun`, `after`.

**Tokens.**

- The built CSS has no `offer-*` name.
- It declares `--step-1` to `--step-3`, `--done`, `--law` and `--real-estate`, has `--guide: var(--step-1)`, and compiles `.bg-step-3` and `.bg-done`, the two the components use.
- `grep` finds `offer-agentic-system` and `offer-product` in `src/` only in a `globals.css` comment that records the rename.

**The three steps read from their one place.** `STEPS` was loaded in Node and each step printed through `stepCaption` and `stepLabel`. Every name, price, label, term, button, mark and board line reads as in the table above.

**The banned-terms gate.** This was a scratch test, not committed: a throwaway file in `src/content` per case, run through the gate, then deleted (none was left behind).

- **Passes (10):** "Book a 20-minute call", "Book a call", the three step buttons, "Pick a time", "Download the guide", "Keep reading", "Download the PDF" and an "AI automation" line.
- **Fails (20):** every other term in Rule 3.2 and Rule 3.4, "Schedule a Call" included.
- **`main`'s gate on the same file:** passes "Book a 20-minute call" and fails "Book a call".

**Gates (final tree, with the baseline copy deleted):** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓ (60 files).

**Dashes.** No em or en dash in any line added under `src/` or `scripts/`. In the docs, the only dashes on changed lines are ones those lines already had (the house heading style and old version text).

**Not checked:** Safari, Firefox, iOS and Android (Chromium only); a 2x screen; CI, which runs when the PR opens.

## For Nate

- **Open the PR from `v4/01-groundwork` into `sprint/v4`** (not `main`), and review it on its Vercel preview. The preview should look exactly like the live site.
- The calls above (1, 2 and 6 especially) want a yes or a change.
- Nothing is owed for this unit's assets.
