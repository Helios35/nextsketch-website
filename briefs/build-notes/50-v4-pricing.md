# Build Note 50: V4 Unit 04, Pricing Page

**Date:** 2026-12-09 · **Branch:** `v4/04-pricing` · **Base:** `sprint/v4` @ `e966379` (unit 03 merged, PR #57)
**Status:** COMPLETE, waiting on Nate's review. `/pricing` shows the three steps as three tier cards. Under them are the note, the marketing line and "Pricing questions." The level lines and marks are gone. Home and both service routes are pixel-identical to before. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decisions:** **#85** (the V4 pricing page), **#86** (the levels leave the site, starting here), **#87** (questions return). Next free row **#88**, next build note **51**.
**Brief:** "V4 Unit 04: Pricing Page" (2026-12-09). Unchanged since this morning.

---

## Pre-flight

- Clean tree. `v4/04-pricing` cut from `sprint/v4` @ `e966379`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 04 and build note 46;
  - the Pricing mock-up (`02-pricing.html`, `screens\full\02-pricing.png`, `screens\parts\02-pricing\`);
  - `pricing/page.tsx`, `pricing-tiers.tsx`, `src/content/pricing.ts`, `PricingTier` and `PricingTierSlug`;
  - the dormant `faq-section.tsx` and `faq.ts`;
  - the live Process accordion (`process-section.tsx`), `SectionHeading` and `ScrollReveal`;
  - every reader of the pricing data.
- **Before-shots:** `/`, `/pricing` and both service routes at 360, 768, 1280 and 1920, as full-page tiles, on a production build (`.claude/v4-04-shots/before`, gitignored).

### The gap list

| Piece | Read by | Gap |
|---|---|---|
| `PRICING_TIERS` (two, keyed `workflow`, `custom`) | `pricing-tiers.tsx` | → three, keyed by step |
| `PricingTier` (`slug`, `name`, `headlinePrice*`, `ownership`, `features`) | `pricing.ts`, the tiers | → `step`, `description`, `afterLabel`, `keeps`, `ownership`, `ongoing`, `features`; the rest read from `STEPS` |
| `PRICING_NEED`, `PRICING_OFFER`, `PRICING_CTA`, `PRICING_CTA_CUSTOM` | the tiers only | retire |
| `PRICES` (`services.ts`) | `pricing.ts` only | no reader after this unit → DORMANT, kept (brief) |
| `PRICING_LEVELS`, `OFFER_LEVELS`, `LevelMark` on the tiers | the tiers | off `/pricing` (D8); files kept |
| `PRICING.afterLabel`, `PRICING.ongoingWork` | `service-pages.ts` (agentic route) | kept (unit 05 replaces that page) |
| `OfferTab` | home cards, service routes, the tiers | add a `step` option for the tiers |
| `faq-section.tsx` (dormant) | nothing | revive as the questions pattern |

## What shipped

### The tiers (`pricing-tiers.tsx`, extended, not forked)

The same card, solid `card` surface and six-row subgrid, now three cards, three across from `lg:`. **Each card follows the board:**

1. **The step's name as a link** to its step page (`STEP_ROUTES`, call O1), with a `muted-foreground` underline that turns coral on hover. Then the caption line "Step 1. Where most clients start." behind the step's colour mark (`StepMark`).
2. **The board's line:**
   - Step 1: "We learn how your business runs, build your AI plan, and get your team using Claude."
   - Step 2: "Your own software for running the business, built around how you work."
   - Step 3: "AI agents built into your tools, your internal tool, or a new product."
3. **The price band:** the step's label ("While we work" / "While we build"), the figure with "per month", and the term. All three are read from `STEPS`.
4. **The after band:**
   - "After Step 1": "You keep the map, the plan and the setup. Ready for more? **Step 2** builds software you own."
   - "After the build" (Step 2): "**You own what we built.** Ongoing work is priced separately. Want agents inside it later? That's **Step 3**."
   - "After the build" (Step 3): "**You own what we built.** Ongoing work is priced separately."
   - The next step's name is a coral text link to its page. The "next" lines are `STEPS`' (unit 01).
5. **"Included":** the board's four lines per step.
6. **The step's button** (the `ghost` variant, full width) opens the call form with its step picked.

**The tab on each card's hairline** is the step's colour: `OfferTab` now takes `step` as an alternative to `offer`.

**Under the grid:**
- "Nothing is bought on this page. Every button opens a short form with that step picked, then you book a 20-minute call. We see the shape of the work before either of us commits."
- "Marketing work, like ads, posts, emails and lead forms, is priced separately, once we see what you need."

### The page

- The hero stays "NextSketch puts the price upfront."
- **The intro** is the board's: "All three steps are one monthly rate while we work, with two months minimum..."
- **The line under it**, behind the coral marker: "Start at any step. Each step names the one after it, so you can grow when it pays off." (`PRICING.ladder`). It sits where the term was; each card now states its own term.
- **Search (DRAFT):**
  - title "Pricing: Three Steps, One Monthly Rate Each | NextSketch";
  - description "Published prices for NextSketch's three steps: AI Strategy & Setup, an Internal Tool you own, and Agentic Systems. One monthly rate while we work, two months minimum. No hourly billing, no surprise invoices."

### The questions pattern (`FaqSection`, for units 05 and 06)

`src/components/faq-section.tsx`, revived from the dormant FAQ section (#13), not written new.

**Props:**
- `headingId`: unique per page;
- `eyebrow`, `headline`, `accentPhrase`: the coral payoff phrase, matched verbatim;
- `items`: `FaqItem[]`, `{ question, answer }`;
- `name`: the `<details>` group, unique per page;
- `id`: optional, the section anchor (Home's `#faq` in unit 06);
- `className`: the section's own padding.

**It is the live Process accordion, reused:**
- native `<details name>`, one open at a time;
- hairline dividers, with the closing one on the container;
- the shared `PlusIcon` turning to ×;
- the question in Inter semibold `text-xl md:text-2xl`, turning coral when open;
- the answer at `max-w-prose`;
- the first row open on arrival;
- `ScrollReveal` on the heading and each row.

It works without JavaScript and by keyboard, and assistive tech reads each question as an expandable control with its state.

**How units 05 and 06 reuse it:** put the page's questions in its content file as `{ eyebrow, headline, accentPhrase, items }`, like `PRICING_QUESTIONS`, and render `<FaqSection ... name="<page>-faq" headingId="<page>-faq-headline" />`. On Home, pass `id="faq"`.

`/pricing`'s questions are the board's three, word for word.

### Retired, and dormant

- **Out of the code:**
  - the maps `PRICING_NEED`, `PRICING_OFFER`, `PRICING_CTA` and `PRICING_CTA_CUSTOM` (read only by the old tiers);
  - `PRICING.term`, `workLabel` and `buildLabel` (the labels are `STEPS`');
  - the old two tiers' copy, including #77's agentic description, which the board replaces.
- **Dormant on disk:**
  - `PRICES` (`services.ts`; no reader now; unit 13 checks it);
  - the `PricingTierSlug` type (read only by the dormant `PRICING_LEVELS`);
  - the level data and components (`levels.ts`, `level-mark.tsx`, `levels-band.tsx`; D8; units 05 and 06 take the last level surfaces off);
  - the old FAQ copy (`FAQ_ITEMS`, `FAQ.headline`).
- **Kept for the agentic route** until unit 05: `PRICING.afterLabel` and `PRICING.ongoingWork`.

## Every DRAFT line

1. The search title: "Pricing: Three Steps, One Monthly Rate Each | NextSketch"
2. The search description (above)

Everything else rendered on `/pricing` is the board's, word for word.

## Deviations from the brief, and calls for Nate

1. **The note under the cards has three sentences, not two.** The brief quotes the first two ("...then you book a 20-minute call."). The board has a third ("We see the shape of the work before either of us commits."). Board copy ships word for word (D4), so all three ship.
2. **From `md:` to `lg:` the third card sits alone on a second row,** because the board's grid is `md:grid-cols-2 lg:grid-cols-3`. It reads fine at 768, but there's an empty slot beside it. **Recommend:** keep it. A single column until `lg:` is a one-word change if you'd rather.
3. **The board's `md:mb-0` became `lg:mb-0`.** With three cards at `md:` the wrapped card would have touched the row above. The cards keep their `mb-4` row gap until all three share a row.
4. **The step names and the next-step links point at the step pages,** which V4 unit 05 builds. Until then they 404. Brief 00 expects this between units.
5. **"Custom agentic systems" still appears**, in Step 3's "Included" list ("Always-on agents and custom agentic systems"). It is the board's copy, not a level label. No level number, level name or level mark is on the page.
6. **`OfferTab` gained a `step` prop** rather than a copy for the step tabs. The board draws each card's tab in the step's colour.
7. **Docs beyond the brief's list:** `06-taxonomy.md` (the names, and what retired or went dormant) and `07-technical-spec.md` (the file tree).

## Verification

**Against the board:** `/pricing` at 360, 768, 1280 and 1920 (`.claude/v4-04-shots/after`). At 1280 and 1920 the three cards line up band for band, as the board's 1440 picture does.

**Nothing else moved:** `/`, `/services/agentic-system` and `/services/product`, before and after at all four widths, are **100 of 100 tiles pixel-identical**.

**Behaviour** (headless Chrome, real clicks and keys, production build): **7 of 7** checks.
- **Buttons:** each tier's button opens the call form with its step picked, at all four widths (12 of 12).
- **No levels:** no level number, level name or level mark on the page.
- **Prices:** only $1,198, $2,998 and $9,998 appear. The marketing line is there with no figure.
- **Links:** three step names and two next-step links point at the step routes.
- **Keyboard:** the first question is open; Enter and Space open and close a question; Tab moves between them; one is open at a time; focus is visible.
- **Screen reader:** each question is an expandable control (`DisclosureTriangle`) with its expanded state, in a region named "Pricing questions."
- **Search and dashes:** the title and description say three steps, and the page has no em or en dash.

**Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓.

**Not checked:** Safari, Firefox, iOS and Android; a real screen reader (roles and states read from Chrome's accessibility tree).

## For Nate

- **Open the PR from `v4/04-pricing` into `sprint/v4`.**
- **Wants a yes or a change:** the search title and description, and calls 2 and 4.
- Unit 05 (the step pages) is next. It reuses `FaqSection` and gives the step links their pages.
