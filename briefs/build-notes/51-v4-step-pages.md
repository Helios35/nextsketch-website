# Build Note 51: V4 Unit 05, the Three Step Pages and Redirects

**Date:** 2026-12-09 · **Branch:** `v4/05-step-pages` · **Base:** `sprint/v4` @ `938bc12` (unit 04 merged, PR #58)
**Status:** COMPLETE, waiting on Nate's review. Three step pages on one shared layout, each its V4 board word for word, each showing its own price. `/services/agentic-system` and `/services/product` redirect for good (308) to Step 3. Home and `/pricing` are pixel-identical to before. All four gates green. No PR: Nate opens it, **into `sprint/v4`**.
**Decisions:** **#88** (the step pages and the redirects), **#89** (prices on the step pages, replacing #73). Next free row **#90**, next build note **52**.
**Brief:** "V4 Unit 05: The Three Step Pages and Redirects" (2026-12-09). Unchanged since this morning.

---

## Pre-flight

- Clean tree. `v4/05-step-pages` cut from `sprint/v4` @ `938bc12`. `main` unchanged at `fab02e4`.
- **Read:**
  - brief 00, brief 05, build notes 50, 36, 43 and 46;
  - the three Step boards (`03-ai-strategy-and-setup.html`, `04-internal-tool.html`, `05-agentic-systems.html`, their full and part pictures) and the mock-ups' README;
  - `service-page.tsx`, `service-process.tsx`, `service-pages.ts`, the route files, `types.ts`'s route and page types, `steps.ts`, `faq-section.tsx`, `offer-tab.tsx`, `capability-strip.tsx`, `service-cta.tsx`;
  - `node_modules/next/dist/docs/` on `redirects` (308 when permanent; run before the filesystem; query strings carried over).
- **Before-shots:** `/`, `/pricing` and both old service routes at 360, 768, 1280 and 1920, as full-page tiles, on a production build (`.claude/v4-05-shots/before`, gitignored).

### The gap list

| Piece | Read by | Gap |
|---|---|---|
| `ServicePage` (hero, levels, anchored rows, agentic lists, process, close) | the two old routes | → the step page layout, extended: board order, no levels, no rows |
| `ServicePageContent` / `SERVICE_PAGES` | `ServicePage` | → `StepPageContent` / `STEP_PAGES` (new); the old shape and content dormant |
| `ServiceProcess` (reads Home's `PROCESS`) | `ServicePage` | → props, each page its own four cards |
| `FaqSection` | `/pricing` | reused as is, wrapped in the page measure |
| `OfferTab` (`step` since #85) | tiers, ribbon, rows | the ribbon takes `step`; no other tab on a step page |
| The coral text link with arrow | `ServiceCta` only (a modal trigger) | → `arrow-link.tsx`, shared; plain links need it |
| `/services/agentic-system`, `/services/product` | the home cards (`SERVICE_PAGE_HREF`), old links | → 308 to Step 3; page files removed |
| `STEP_ROUTES` (unit 04) | `/pricing`'s step links (404 until now) | → the three route folders |
| `/#what-we-do` | nothing yet | → `what-we-do` in `SECTION_IDS`; the section lands in unit 07 |
| `PRICING.afterLabel`, `PRICING.ongoingWork` | `/pricing`'s tiers, the agentic route | → the tiers only (the dormant `SERVICE_PAGE_LABELS` still names them) |

## What shipped

### The routes and the redirects

- **Three routes (call O1):** `src/app/services/ai-strategy-setup/page.tsx`, `internal-tool/page.tsx`, `agentic-systems/page.tsx`. Each is thin: its metadata from `STEP_PAGES[n]`, then `SiteNav`, `<ServicePage page={STEP_PAGES[n]} />` and `SiteFooter`, as the old two were. All three prerender to static HTML.
- **The redirects (D15)** live in `next.config.ts` → `redirects()`: `/services/agentic-system` and `/services/product` → `STEP_ROUTES[3]`, `permanent: true`, so **308**.
  - A query string carries over: `/services/product?utm_source=x` → `/services/agentic-systems?utm_source=x`.
  - A trailing slash is normalised first (`/services/product/` → `/services/product` → Step 3, two hops).
  - **Old block anchors:** the browser keeps the fragment, which matches nothing on Step 3, so `/services/product#new-product` and `/services/agentic-system#email-triage` open Step 3 at the top, with no error (checked in a real browser: `scrollY` 0, no console error beyond the two local ones every page shows).
- **The two old page files are removed** (`git rm`). Redirects run before the filesystem, so they could never be served. See deviation 1.

### The shared layout (`service-page.tsx`, extended, not forked)

The same hero, sticky wordmark handoff, ribbon, page glow, `max-w-6xl` measure, section headings, card recipe, buttons and close. **In each board's order:**

1. **Hero.** The ribbon (`CapabilityStrip`, the board's six labels, its default four copies since six labels fill a copy; its accessible name is the board's "What this step covers") with **the step's tab** on its top hairline (`OfferTab step`). The eyebrow is `stepCaption` ("Step 1 · AI Strategy & Setup"), then the `<h1>` with its coral phrase, the lead line, the intro, **the step's button** (`STEPS`' `cta`, picking the step) and Pricing.
2. **Who it's for**, Step 2 only: a heading and a paragraph, no cards.
3. **The examples**, in words: the band heading and line, then cards (a mono tag behind the coral diamond, the name, the line; Step 3's add "Examples" and a line). Three across from `lg:` on Steps 1 and 3, two on Step 2. Steps 1 and 3 end on **"See them working"** → `/#what-we-do`.
4. **How the monthly works:** two cards. The first's title is the step's `priceLabel` ("While we work" / "While we build") and its first line carries **the price** (#89). The second is "After Step 1" / "After the build", ending on a link: "See Step 2", "See Step 3", "See pricing".
5. **How we work:** `ServiceProcess`, now taking each page's heading and four cards; the coral italic aside on Map, the first card.
6. **Questions:** `FaqSection` (unit 04's pattern), "Common questions.", each page's own, group `step{n}-faq`, inside the page measure.
7. **Close:** "The next step", the page's heading, **"Book a 20-minute call"**, which opens the form with no step picked.

**What each page varies is its content alone** (`src/content/step-pages.ts`): `STEP_PAGES[1..3]` holds every board string; `STEP_PAGE_COPY` holds what all three say the same way (the ribbon's label, "Example", "Examples", "See them working", the monthly eyebrow and line, "How we work", the Map aside, "Common questions.", "The next step", "Book a 20-minute call").

### New names

- `StepPageContent`, `StepPageCard`, `AccentHeading` (`src/lib/types.ts`); `STEP_PAGES`, `STEP_PAGE_COPY` (`src/content/step-pages.ts`).
- `what-we-do` joins `SECTION_IDS`, so "See them working" is `sectionHref("what-we-do")`, typed.
- **`arrow-link.tsx`** (new): `ARROW_LINK_CLASS`, `LinkArrow`, `ArrowLink`. The coral underlined link with its arrow was `ServiceCta`'s alone; it is extracted here so the step pages' plain links and Home's card links read one recipe. `ServiceCta` now imports it; **its markup is byte-for-byte what it was** (Home's tiles are identical, below).

### Went dormant (on disk, unused)

- `src/content/service-pages.ts` (`SERVICE_PAGES`, `SERVICE_PAGE_LABELS`) and its types (`ServicePageContent`, `ServicePageBlock`, `ServiceBlockId`, `SERVICE_BLOCK_PAGE`, `serviceBlockHref`), each marked DORMANT.
- `service-block-visual.tsx` and the diagram files behind it (`agentic-diagrams.tsx`, `product-diagrams.tsx`, `product-team-diagram.tsx`, `weekly-reporting-diagram.tsx`). Unit 07 brings the diagrams back, reworked, on Home.
- `SERVICE_LEVELS` (`levels.ts`). The level section's component, `LevelsSection`, lived inside `service-page.tsx` and went with the old layout (git keeps it).
- `PRICING.afterLabel` and `PRICING.ongoingWork` are still read by `/pricing`'s tiers; only their agentic-route use ended.
- **Still live, for Home until unit 06:** `serviceRoute`, `SERVICE_PAGE_HREF`, `SERVICE_NEED`, `ServiceCta`, `OfferTab`'s `offer` form.

## Every DRAFT line

1. Step 1 search title: "AI Strategy & Setup: Your AI Plan and Claude for Your Team | NextSketch"
2. Step 1 search description: "We map how your work runs, rank where AI saves the most time, set up Claude for your team, and put a few simple automations to work. One monthly rate while we work."
3. Step 2 search title: "Internal Tool: Software You Own, Built for Your Business | NextSketch"
4. Step 2 search description: "Your own software, planned around your process and built for your whole team: client portals, case and deal management, staff hubs and live dashboards. You own the code, the accounts and your data."
5. Step 3 search title: "Agentic Systems: AI Agents Built Into Your Work | NextSketch"
6. Step 3 search description: "We map how your work runs, then build AI agents into your tools, your internal tool or a new product, and stay through launch. Build from scratch, or finish what someone started."
7. **The price line**, one per page (the brief makes the wording around the figure DRAFT): "One monthly rate: $1,198 a month. No hourly billing." ($2,998 on Step 2, $9,998 on Step 3). It replaces the board's "One monthly rate, shown on the pricing page. No hourly billing."

Everything else rendered on the three pages is the boards', word for word (checked by machine, below).

## Deviations from the brief, and calls for Nate

1. **The two old route files are removed, not kept dormant.** The brief says "delete nothing", which I read as content. A page file at a redirected path can never be served (Next checks redirects before the filesystem), and it couldn't compile against the step layout without a fork. Git keeps both. **Recommend:** keep them removed.
2. **"See them working" opens Home at the top** until unit 07 adds `#what-we-do` (the brief expects this).
3. **The home Services cards reach Step 3 through the redirect** until unit 06 replaces them. `SERVICE_PAGE_HREF` still names the old routes, because unit 05 doesn't touch Home. One extra hop, no visible change.
4. **At `md:` the third example card sits alone** on Steps 1 and 3 (the boards' grid, `md:grid-cols-2 lg:grid-cols-3`), as on `/pricing` (build note 50, call 2). **Recommend:** keep it.
5. **The ribbon's tab reads the step's token.** The boards drew Step 1's in `guide` and Step 3's in the old `offer-agentic-system`; those are the same colours as `step-1` and `step-3` (#80), so nothing looks different.
6. **No tab on the monthly cards and no `relative` on the example cards.** The boards mark each step once, on the ribbon; the example cards' `relative` only held a tab on the old rows.
7. **The questions band:** `FaqSection` sits inside a padding band and the page measure (the board puts the padding on the `<section>` itself). It looks identical and leaves `FaqSection` untouched.
8. **The ribbon uses the strip's default four copies** (the old pages used ten for their two and three labels). Measured: one copy of six labels is 1,318px (Step 1) to 1,550px (Step 3) wide, already wider than the 1,152px frame, so four copies cover the loop at every width.
9. **Docs beyond the brief's list:** `02-prd.md`, `05-business-rules.md` §4.1 (the step pages and #89's prices), `07-technical-spec.md` (the file tree).

## Verification

**Against the boards:** all three pages at 360, 768, 1280 and 1920 (`.claude/v4-05-shots/after`). Section order, headings, cards, grids and links match the board pictures.

**Word for word, by machine:** every text line of each board's `<main>` was read in headless Chrome and looked up on the built page. **Every board line is on its page, except the one price line per page**, and the only page line not on its board is the price line that replaces it (DRAFT 7).

**Nothing else moved:** `/` and `/pricing`, before and after at all four widths: **54 of 54 tiles pixel-identical** (so the `ServiceCta` extraction changed nothing on Home).

**Behaviour** (headless Chrome, production build, real key events):
- **Redirects:** both old routes answer `308` with `location: /services/agentic-systems`; a query string is carried; with an old anchor (`#new-product`, `#email-triage`) the page opens at the top with no error.
- **Buttons:** each hero button opens the form with its step picked (`step_1`, `step_2`, `step_3`); each close opens it with none (6 of 6).
- **Prices:** each page shows only its own price ($1,198, $2,998, $9,998), and no marketing price.
- **No levels:** no level number, level name or "levels of AI" on any page.
- **No em or en dash** in any page's text, title or description.
- **The ribbon's tab** is `bg-step-1`, `bg-step-2`, `bg-step-3`.
- **Questions:** one group per page (`step{n}-faq`), first open, one open at a time; Tab moves to the next question, Enter opens it (closing the first), Space closes it, focus is visible; Chrome's accessibility tree lists each question as a grouped disclosure with its expanded state (4, 3 and 5).
- **No sideways scroll at 360** on any page.
- **Links:** "See them working" → `/#what-we-do`; "See Step 2" → `/services/internal-tool`; "See Step 3" → `/services/agentic-systems`; "See pricing" and the hero's Pricing → `/pricing`. `/pricing`'s step links now open real pages.

**Gates:** `npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ · `npm run banned-terms` ✓ (70 files).

**Not checked:** Safari, Firefox, iOS and Android; a real screen reader (roles and states read from Chrome's accessibility tree); the redirects on a Vercel preview (checked on `next start`; the runbook has the `curl` check for after the deploy).

## For Nate

- **Open the PR from `v4/05-step-pages` into `sprint/v4`.** On its Vercel preview, open `/services/product` and `/services/agentic-system` to see the redirect.
- **Wants a yes or a change:** the six search lines and the price line (DRAFT 1 to 7), and calls 1 and 4.
- Unit 06 (Home's main sections) is next. It adds the price to the Home step cards (#89) and points the cards at the step pages, which ends the redirect hop.
