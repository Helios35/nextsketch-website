# Taxonomy — NextSketch Website Rebuild

**Version:** 3.16 · **Date:** 2026-12-10 · **Status:** Active (3.16: V4 unit 09, decision-log #93: §6 `/guides` and `/guides/{slug}`; §7 the guide list and how a new guide's files are named; §8 the guides' names, the shared sign-up and the inner pages' shared pieces; 3.15: V4 unit 08, decision-log #92: §6 `about` is (04) Who you work with; §7 and §8 the V4 team of five, with Caroline's and Devin's ids, files and source names; 3.14: V4 unit 07, decision-log #91: §6 `what-we-do` live on Home; §8 What we do's and the reworked diagrams' names; 3.13: V4 unit 06, decision-log #90: §5 the five level colours retired; §6 Home's section order and anchors (`why` on Process mapping, `process` on its phases, `faq` live again); §8 Home's names; 3.12: V4 unit 05, decision-log #88: §6 the three step routes, the two old routes' permanent redirects to Step 3, the old block anchors dormant, and `what-we-do` among the section IDs; §8 the step pages' names; 3.11: V4 unit 04, decision-log #85 to #87: §8 the pricing page's names, the questions pattern and `STEP_ROUTES`; `PRICES` and `PricingTierSlug` dormant, the tier-only maps retired; the levels off `/pricing`; 3.10: V4 unit 02, decision-log #82 and #83: §3 the call form, `kind: "call"` with `step` (`step_1` to `step_3`, `not_sure`), `name`, `email`, `company` and the optional `details`, sent as an upsert with `asked_for`; the email-first kinds `quick` and `followup` and their values retired, kept as the record; §4 the lead type `call` and `[Call request]`; §8 the call form's names; 3.9: V4 unit 01, decision-log #79 and #80: §1 the three steps, defined once, with the two offerings marked replaced, no surface moved yet; §5 six colour names by job, `step-1`, `step-2`, `step-3`, `done`, `law` and `real-estate`, with `offer-agentic-system` and `offer-product` renamed `step-3` and `done`; §8 the naming rule; §9 a row; 3.8: §6 Work out of the nav set, now five items, and `work` dormant again, decision-log #78; §9 the tier fields, labels and lists #77 retired; 3.7: the free guide card, decision-log #76: §3 the lead kind `guide`, §4 `lead_type: guide` and `[Guide lead]`, §5 the `guide` and `guide-foreground` tokens, `shadow-guide` and `animate-guide-in`, §7 the guide's two assets under `/public/guides/`, §8 its names; 3.6: the third way into AI Product Development is Ongoing product support, decision-log #75: §6, §9; 3.5: the five levels of AI, decision-log #69 to #72: §1 the levels (numbers, names, colours, shapes) and which offering covers which, internal tools named under AI Product Development, §5 the level tokens in use, §8 the level components; 3.4: level and offer colours, decision-log #67: §5 seven identifying colour names, `level-1` to `level-5` and `offer-agentic-system` / `offer-product`, the chart steps as their source values, §1 each offering's colour, §9; 3.3.1: §5 `bg-page-glow` draws a dot grid, decision-log #68; 3.3: Asha joins the team, decision-log #66: §7 her clip and poster, `asha.mp4` and `asha-poster.jpg`, §8 her `id`; 3.2: the email-first modal, decision-log #65 as amended the same day: §3 the lead kinds `quick` (step 1, with `first_name` and `last_name`) and `followup` (step 2), `exploring` stored on Q1 and Q2, the `qualified` kind and the `off_ramp` source retired; §4 the `partial` lead type and what each label now says about how far a lead got; §9; 3.1: About becomes the team, decision-log #63 and #64: §7 the team clips and posters and the narrowed one-video rule, §8 the team names, §9 the portrait retired; 3.0: the diagram language, decision-log #60 to #62: §5 the diagram animations and utilities, `bg-visual-fade` and the `chart-*` chrome retired, §8 the diagram names, §9; 2.9: two offerings, decision-log #53 to #58: §1 the two names, §2 Map / Build / Validate / Optimize, §3 the modal labels, §4 the waitlist kind, §6 the route anchors, §9; 2.8: `bg-page-glow` at 12%, #52; 2.7: §8's component example follows the code after the design-system audit, build-note 34). One vocabulary across every surface, now two offerings, each slug its route segment (decision-log #27, #30, #53); token names are fin's Zen Linen dark set, and the old ones are retired (#47–#48, §5); one hero video asset, now carrying the #50 sketch footage at the same filename (#46, #50, §7)
**Answers:** How is everything classified and named?
**References:** `05-business-rules.md` (logic that uses these values) · `04-ux-spec.md` (color roles) · `07-technical-spec.md` (the lead data contract) · `src/lib/schema.ts`, `src/lib/lead-format.ts`, `src/content/modal.ts` (canonical values in code) · `src/app/globals.css`, `src/app/layout.tsx` (canonical token and font names in code)

> **Reconciliation tags:** **CURRENT** (true as-built) · **CHANGED** (rewritten to match the as-built or an owner decision) · **RETIRED** (no longer the direction; recorded so it can't be mistaken for current). The Sprint-03 **DEFERRED** tag is gone (2026-07-06): the old multi-section light build is no longer a pending destination, because the redesign (decision-log #13) adds five sections in the dark design-system language instead. **Coral (`brand`) is the only accent** (decision-log #47, 2026-10-14): it supersedes #14's gold under the same one-accent rule, and the site is dark only, with no theme toggle. Code is canonical where it and this doc disagree; for §5 that means `src/app/globals.css`.

---

## Classification systems index

1. Services (the three steps of V4; the two offerings they replace)
2. Process phases
3. Modal answers (label → payload mapping)
4. Lead types & signals
5. Design tokens (color, radius, type, shadow, motion, utilities)
6. Routes, section IDs and the nav item set
7. Placeholder assets
8. Naming conventions
9. Deprecation log

## 1. Services: the three steps (V4), and the two offerings they replace (canonical names, exact casing) — **CHANGED (decision-log #79, 2026-12-09; #53, 2026-10-15)** · **RETIRED** (the four services of #27, the two agentic depths of #29, the accent mapping)

### The three steps: **CHANGED (new, decision-log #79, V4 unit 01)**

**V4 sells three steps, in order** (the notes doc "NextSketch Website V4: Rules and Notes", rev 20). They are defined once, in `src/content/steps.ts` → `STEPS` (types `StepNumber`, `StepColor` and `Step` in `src/lib/types.ts`), and every surface that shows a step reads it from there. **No surface reads them yet:** V4 units 02 to 06 move the form, `/pricing`, the step pages and Home onto them, one unit at a time, and until a surface moves it still names the two offerings below.

| # | Name | Monthly price (`price`) | Price label | Term | Button (`cta`, Rule 3.1) | Colour mark (§5) |
|---|---|---|---|---|---|---|
| 1 | AI Strategy & Setup | $1,198 | While we work | Two months minimum. Planned for about three. | Start with Step 1 | `step-1` |
| 2 | Internal Tool | $2,998 | While we build | Two months minimum. | Plan your tool | `step-2` |
| 3 | Agentic Systems | $9,998 | While we build | Two months minimum. | Scope your system | `step-3` |

- **Keyed by number** (`StepNumber`, `1` to `3`). A step's route segment (unit 05) and its form payload value (unit 02) arrive with the units that need them, and get their rows here then.
- **The words are the V4 boards', word for word** (sprint decision D4). The Pricing board and Home's "What we build" board word each step's one line and its "next" line differently, so `Step` keeps both: `home` (`line`, `tag`, `next`) and `pricing` (`line`, and `next` for Steps 1 and 2, split around the step it names because the board links that name).
- **Caption:** "Step 1 · AI Strategy & Setup", the number and the name with a middle dot (`stepCaption`); "Step 1" alone is `stepLabel`. "Agentic Systems" keeps that name everywhere, never "platform".
- **Prices live in `STEPS` only.** `PRICES` (`src/content/services.ts`, the old offerings' figures, read by `/pricing`'s two tiers until unit 04, DORMANT since #85) reads Step 2's and Step 3's prices from there. **The marketing rate is internal and never on the site**: marketing lives inside Step 1, priced separately; $2,998 is Step 2's price only.
- **Internal Tool returns as Step 2** (#79): software the client owns, no AI needed. It is not #29's agentic Internal Tool (below), not Level 4's "Internal tools" (#72, which leaves with the levels in unit 06), and not the waitlist band's installable product (#58).
- **#77's terms hold for all three:** one monthly rate while we work, two months minimum, nothing paid upfront, the client owns what we built, ongoing work priced separately with no figure.

### The two offerings: **REPLACED by the three steps (#79); live until V4 units 02 to 06 move their surfaces**

**These two names are what the site says everywhere a visitor can read them** (until V4 moves each surface to the steps), agentic first — the hero **capability strip**, the Services cards, the `/pricing` tiers, both service routes' eyebrows, and the modal's quick-door selector (in sentence case there, §3). The one-vocabulary rule of #27 stands: a name the quick door does not use is a name that disappears mid-conversion.

| Display name | Slug | Payload value (§3) | Status |
|---|---|---|---|
| Agentic System Integration | `agentic-system` | `agentic` | **CHANGED** (#53; was "Agentic System") |
| AI Product Development | `product` | `new_product` | **CHANGED** (#53, new; the page slug it already had) |

**Three vocabularies, and the display name no longer mirrors its slug word for word.** The *display name* is what a visitor reads. The *slug* is kebab-case (§8) and is **the slug of the offering's page** (`/services/agentic-system`, `/services/product`; §6), which #53 left unchanged, so `ServiceSlug` and `ServicePageSlug` are one union. The *payload value* is snake_case (§3), is written to the lead record, and is a **contract that does not move with a rename**: no lead data migrates. Canonical in `src/lib/types.ts` → `ServiceSlug`, `src/content/services.ts` → `SERVICES` + `SERVICE_NEED` + `PRICES` (whose two figures are read from `STEPS` since #79), and `src/lib/schema.ts` → `PROJECT_TYPE_VALUES`.

**What retired, and where it went.** The four services of #27 (New Product, Product Completion, Product Support, Agentic System) leave every surface a visitor reads. **Internal Tool**, one of #29's two agentic depths, retires from the site (NextSketch is building an installable product of its own; the waitlist band of #58 shows it). *(Since #72 "internal tools" names Level 4, a kind of software built under AI Product Development; the retired offer stays retired. See the five levels, below.)* **Product Completion and Product Support fold into AI Product Development** as two of its three ways in, which keep their blocks and anchors on `/services/product` (§6). Their payload values (`rescue`, `partnership`) stay in the schema, where the qualifier still records them (§3). The capability strip reads its names from `SERVICES`, so it cannot drift from the cards; **do not "correct" it to the Messaging Kit**, which is out of date and outside this repo (Rule 4.1).

Coral (`brand`) is the only accent (#47); the old per-service accent pairs are **RETIRED**, and the dead `accent` field retired from `SERVICES` with the four services that carried it (#53). **Each offering carries one identifying colour since #67**, keyed by its slug and shown only as its offer tab; it is not an accent and never emphasises. **Since #80 the two colours are named by job** (§5): the agentic yellow is `step-3` and the product green `done`, same values, read by the offer tab until the offerings' surfaces retire.

### The five levels of AI — **CHANGED (new, decision-log #69, 2026-10-30)** · **RETIRED from the site (#90, V4 unit 06; D8)**

**Since #90 no surface shows a level.** The data (`src/content/levels.ts`) and the components (`level-mark.tsx`, `levels-band.tsx`) stay on disk, dormant, and still compile; the five level colours are retired (§5). What follows is the record.

The site explains its work as five levels of AI in business, from the owner's "NextSketch Messaging: The 5 Levels of AI" (`docs/five-levels-messaging.md`, the source for level language under Rule 4.1). **Names and one-liners are the doc's, verbatim; code is canonical** (`src/content/levels.ts`, `LEVELS`). Each level keeps one colour (#67) and one shape everywhere it appears (`LevelMark`).

| Level | Name | One line | Colour token | Shape | Covered by |
|---|---|---|---|---|---|
| 1 | Chatting with AI | You ask, it answers. You do the rest. | `level-1` | Circle, **hollow and dashed** (the outlier), its text a step dimmer | **Not sold**: where most businesses stop |
| 2 | AI automations | Runs on a schedule. Nobody has to start it. | `level-2` | Square | Agentic System Integration (`agentic-system`) |
| 3 | Integrating AI into your systems | Reads and updates the tools you already use. | `level-3` | Triangle | Agentic System Integration |
| 4 | Internal tools | Software you own, with always-on agents. | `level-4` | Diamond | AI Product Development (`product`) |
| 5 | Custom agentic systems | Software your team and clients use. | `level-5` | Hexagon | AI Product Development |

- **Which offering covers which** is `OFFER_LEVELS` (keyed by `ServiceSlug`); a `/pricing` tier reached it through `PRICING_OFFER` until #85 took the levels off `/pricing` (#86) and retired that map. A level number is `LevelNumber` (`1` to `5`); a level's covering offering is its `offer` field, `null` for Level 1.
- **Internal tools are Level 4, under AI Product Development (#72).** That is a kind of software NextSketch builds for a client's business. It is **not** the retired **Internal Tool** offer (#29, retired by #53, below), which does not return, and it is **not** the waitlist band's installable product (#58), which is NextSketch's own.
- **The agentic examples carry their level** (`ServicePageBlock.level`): email triage and weekly reporting are Level 2, quoting and intake and document and data entry are Level 3. Email triage is a morning sort (#71). The product page's three ways in carry none: any of them can be Level 4 or 5.
- **Not a payload value.** Levels are display vocabulary only: nothing is stored, and the quick door still offers the two offerings (§3).

### Two kinds of agentic system — **RETIRED (#53)**

`/pricing` sold the old Agentic System service at two depths, **AI Workflow Integration** and **Internal Tool** (#29, #36), both preselecting `agentic`. Internal Tool retired from the site and AI Workflow Integration's offer became Agentic System Integration, so there is one agentic tier and one agentic page. The page's blocks are now four example jobs (§6, #57), not depths. Recorded so the two names cannot be mistaken for current.

## 2. Process phases (ordered, exactly four) — **CHANGED (decision-log #55, 2026-10-15)** (model) · **RETIRED** (accent mapping)

The four-phase model is canonical in code (`src/content/copy.ts` → `PROCESS`), rendered by `/`'s Process section and both service routes' How it works. **#55 renamed two phases**: Strategy became **Map**, Partner became **Optimize**; Build and Validate keep their names. Slugs follow the names, so none is a fossil; they appear in no URL and no payload. The "this is the part most firms skip" aside renders on the phase `PROCESS.annotationPhase` names, **Map** since #55 (it was Validate). The old per-phase accent pairs are **RETIRED**: coral (`brand`) is the only accent (decision-log #47, superseding #14's gold). The `PROCESS` copy's accent fields (`gold` / `lavender` / `rose` / `sage`) and the dormant `PROCESS_ACCENTS` map are a leftover of the retired design, not a spec, and none of those names is a token any more (§5 RETIRED).

| Order | Display | Slug | Status |
|---|---|---|---|
| 01 | Map | `map` | **CHANGED** (#55; was Strategy / `strategy`) |
| 02 | Build | `build` | CURRENT |
| 03 | Validate | `validate` | CURRENT |
| 04 | Optimize | `optimize` | **CHANGED** (#55; was Partner / `partner`) |

## 3. Modal answers — label-to-payload mapping — **CHANGED** (the call form, decision-log #82) · **RETIRED** (the email-first kinds of #65, kept as the record)

Payload values are what the lead record stores (the Sheet writes the display **labels**; the snake_case values are the schema/contract). Builders never invent alternates. Canonical in `src/content/modal.ts` + `src/lib/schema.ts`.

**The call form (`kind: "call"`) — CHANGED (new, decision-log #82, V4):** one form, `step` (required), **`name`** (one field, required, 1–100 characters), **`email`** (required), **`company`** (required, 1–100) and **`details`** (the optional note, 1–1000), plus the §2.8 guards. No `lead_id`: nothing attaches to a call request after it is sent. Since #83 it is sent to the Sheet as an **upsert** (`action: "upsert"`, `asked_for: "call"`), one row per person.

**`step` — CHANGED (new, #82):** "Which step are you looking at?" The Sheet's "Project / Needs" stores the **label**.

| Value | Label (the Sheet stores this) | Line under it (form only, V4 board) |
|---|---|---|
| `step_1` | Step 1 · AI Strategy & Setup | Where AI fits, and your team using it |
| `step_2` | Step 2 · Internal Tool | Software you own, built around how you work |
| `step_3` | Step 3 · Agentic Systems | AI agents doing real work in your tools |
| `not_sure` | Not sure yet | We will help you pick on the call |

The three step labels are `stepCaption(n)` (§1, `STEPS`), so the form names a step as every surface does. A button picks a step by its number (`StepNumber`, `stepChoiceOf(n)` → `step_n`); `not_sure` is never preselected (D10). **Until V4 units 04 to 06, the old offerings' buttons pick `step_3`** (`SERVICE_NEED`, `PRICING_NEED`, both `3`).

**`asked_for` (CHANGED, new, #83):** what an upsert is for, `call` or `guide`, written to the Sheet's **Asked For** column (`call`, `guide`, or `call, guide`), which the script reads to answer what the person asked for before. **Since #94 a guide is recorded by its slug:** the upsert adds `guide: "<slug>"` (a slug in `GUIDES`), and Asked For holds `guide:<slug>` per guide taken, e.g. `call, guide:small-business-guide-to-keeping-ai-in-check, guide:small-business-guide-to-ai`; a plain `guide` is a value from before #94 and means The Small Business Guide to AI. A guide sign-up's **Details** is "Guide: <title>". On the site the values are `AskKind` (`"call" | "guide" | guide:<slug>`), checked by `isAskKind` (`lead-format.ts`).

**RETIRED by #82 (the email-first form, kept as the record; rows it wrote keep these labels):**

**Lead `kind` discriminator (CHANGED — Sprint 02 Unit 04; #58; #65):** a lead arrives in up to two parts. **`kind: "quick"`** is step 1, the lead itself (first name, last name, email and the offerings, `source: "quick_door"`); **`kind: "followup"`** is step 2, the qualifier's answers and the contact fields, all optional, carrying the step 1 **`lead_id`** and email so it updates that lead's row. A third kind, `kind: "waitlist"`, is the waitlist band's entry and not a lead (below). A fourth, **`kind: "guide"`** (#76), is the free guide card's lead (below). **Retired by #65:** `kind: "qualified"` (the qualifier's answers ride the follow-up now) and `source: "off_ramp"` (the off-ramp's capture is gone).

**`lead_id` (CHANGED, new, #65):** a random UUID the server mints for each step 1 lead, returned to the browser and written to the Sheet's **Lead ID** column. Step 2 is matched to its row by it (and the email). A waitlist entry has none.

**Qualifier (step 2, `kind: "followup"`) — CURRENT values, every answer optional since #65:**

**Q1 `project_type` — CHANGED (decision-log #53; labels and order only, values unchanged):** AI agents for the work my business already does → `agentic` · A new product built from scratch → `new_product` · Finishing a product someone else started → `rescue` · Ongoing help with a live product → `partnership` · I'm still exploring → `exploring`

**Q2 `readiness`:** Ready now → `now` · Within 1–3 months → `soon` · Just exploring → `exploring`

**Q3 `authority`:** Yes, it's my call → `full` · Shared decision → `shared` · No — I'd need buy-in → `none`

**Q4 `validation`:** Already validated → `validated` · Yes — that's why I'm here → `willing` · I just want it built → `build_first`

**Contact (step 2's last screen):** `company`, `details`, both optional (#65). `first_name`, `last_name` and `email` are step 1's; the follow-up repeats them (the email so the row can be matched, the names for Nate's follow-up alert, never rewritten on the row), and repeats step 1's `project_types` so a Q1 answer can be written beside them.

> `exploring` (Q1/Q2) ends step 2 on the off-ramp (Rule 2.1). **CHANGED (#65):** it is now a **stored value**, recorded on the lead (the Sheet writes its label, "I'm still exploring" or "Just exploring"). It was UI-only and refused by the schema while the qualifier was a door of its own (`src/lib/schema.ts`, `EXPLORING`).

**Quick door, step 1 (`kind: "quick"`) — CHANGED (#65, amended 2026-10-21):** collects **`first_name`** and **`last_name`** (both required, 1–50 characters; the Sheet's one Name column holds them joined, `"Jane Doe"`), `email` and the **multi-select** `project_types`, **at least one required**; nothing else (the single `name` it carried before #65 is split in two; its optional `details` moved to step 2). **Since #53 the door offers the two offerings**, agentic first, which combine freely (the old new-product / completion exclusion retired with them). The schema still accepts all four canonical values in `project_types`; the door shows two (`src/content/modal.ts` → `MODAL_QUICK.needsOptions`, typed as `QuickNeed`, which is also the type of every CTA's preselect):

| Value | Qualifier label (Q1) | Quick-door label |
|---|---|---|
| `agentic` | AI agents for the work my business already does | Agentic system integration |
| `new_product` | A new product built from scratch | AI product development |
| `rescue` | Finishing a product someone else started | (not offered; a way into AI Product Development) |
| `partnership` | Ongoing help with a live product | (not offered; a way into AI Product Development) |

In the Sheet's one project column, a step 2 Q1 answer is written after the step 1 offerings, `"; "`-joined ("AI product development; Finishing a product someone else started"). The off-ramp capture (`source: "off_ramp"`) is **retired** (#65).

**Waitlist (`kind: "waitlist"`) — CHANGED (new, decision-log #58):** the Services waitlist band's entry: `email` and the §2.8 guards, nothing else. Not a lead (§4). Still a plain append (no upsert, #83): a waitlist row never matches a person's row.

**Guide (`kind: "guide"`) — CHANGED (new, decision-log #76):** the free guide card's lead: **`name`** (one field, required, 1–100 characters; the Sheet's Name column holds it as typed), **`email`** (required) and the §2.8 guards, nothing else. No `project_types` (the card asks no offering; the modal's step 1 still requires one), no `source` (its `kind` is its own) and no `lead_id` (nothing attaches to it).

## 4. Lead types & signals — **CHANGED**

Computed in `src/lib/lead-format.ts` (`leadSignal`). **Since #82 the site writes three types: `call`, `guide` and `waitlist`.** The rest of the table is the email-first form's (#65), RETIRED by #82; rows that carry those types keep them, and the #83 script reads them as "asked for a call". The pre-pivot set (`qualified` / `flagged` / `off_ramp`, where off-ramp was "not a lead, not emailed") is superseded. **Since #65** step 1 writes `quick`, and step 2, if it adds anything, recomputes the type and label on the same row (first match in the order below, from `exploring` down to `partial`), so the label says how far a lead got: `[Lead — quick]` is step 1 only, anything else means step 2 added something.

| `lead_type` | Meaning | Signal label (Rule 2.5) |
|---|---|---|
| `exploring` | Step 2 answered Q1 or Q2 "still exploring" (#65; before, the off-ramp's own capture) | `[Lead — exploring]` |
| `flagged` | Step 2 answered Q3 = `none` and/or Q4 = `build_first` | `[Lead — review answers]` (both) · `[Lead — needs buy-in]` · `[Lead — build-first mindset]` |
| `qualified` | Step 2 answered all four questions, no flags | `[Lead]` |
| `partial` | Step 2 added something but passed over at least one question (new, #65) | `[Lead — partial]` |
| `quick` | Step 1 only: the name, email and offerings (#65; before, the quick door's own completion) | `[Lead — quick]` |
| `call` | **A call request (new, #82):** the call form's step, name, work email, company and note. One row per person (#83); a repeat updates it | `[Call request]` (builder DRAFT; no em dash, #19) |
| `waitlist` | Waitlist band entry (#58): an email for the installable product, not a lead | `[Waitlist]` |
| `guide` | Free guide card (#76): a name and an email for "The Small Business Guide to AI". A lead (a row, an Asana task and Nate's alert), with no offering and no lead ID | `[Guide lead]` (no em dash, #19; the `[Lead — …]` family keeps its form) |

**Lead `source` (quick kind only; RETIRED with the kind by #82):** `quick_door`, the one door left. `off_ramp` (the still-exploring capture) is **retired** (#65); its old rows keep `lead_type: exploring`. A waitlist entry has no `source`: its `kind` is its own, and so has a guide lead (#76).

## 5. Design tokens · **CHANGED (decision-log #47–#48, 2026-10-14)**

**This section owns the names; `04-ux-spec.md` §Color owns the roles** (what each token is for, where coral may be spent, the measured contrast). Every name below is declared in `src/app/globals.css` and nowhere else: raw custom properties on `:root`, republished into Tailwind's namespaces by an `@theme inline` bridge, so **the utility name is the token name** (`bg-card`, `text-muted-foreground`, `border-border`, `outline-ring`, `bg-brand`). The names are **fin's** (the Zen Linen design system), and the values are its **dark set only**, copied as values (#47): there is no light set, no `.dark` variant and no theme toggle, so fin's `.dark` values live on `:root`. Tailwind's stock `--color-*`, `--radius-*`, `--shadow-*`, `--text-shadow-*` and `--drop-shadow-*` namespaces are cleared to `initial` before the tokens are declared, so **a color, radius or shadow name not listed here does not compile**; that includes Tailwind's own `white` and `black`. Only Tailwind's keyword colors `transparent`, `current` and `inherit`, which are not theme names, still compile (components use `transparent` for clear borders and gradient ends). A component never writes a hex, an `rgb()` or a named color.

### Color: 39 names, Tailwind key `--color-{name}` · **CHANGED (decision-log #47; seven identifying colours, #67; the guide card's two, #76; colours by job, #80)**

| Name | Kind | In use |
|---|---|---|
| `background` · `foreground` | page ground · primary text | yes |
| `card` · `card-foreground` | elevated surface · text on it | `card` yes; `card-foreground` defined, unused (it equals `foreground`, which components use) |
| `popover` · `popover-foreground` | fin's overlay surface · text on it | defined, unused |
| `primary` · `primary-foreground` | the advance button · text on it | yes |
| `secondary` · `secondary-foreground` | sub-panel and control fill · text on it | `secondary` yes; `secondary-foreground` defined, unused |
| `muted` · `muted-foreground` | decorative fill · secondary text | yes |
| `accent` · `accent-foreground` | fin's **hover fill** (also the skeleton lines inside the diagrams) · text on it | `accent` yes; `accent-foreground` defined, unused |
| `destructive` | error mark | defined, unused |
| `border` · `input` | every hairline · input borders | yes (`border` is also the base-layer default border color and the scrollbar thumb) |
| `ring` | every focus indicator, one color site-wide | yes |
| `sidebar` | fin's darkest step | defined, unused |
| `brand` · `brand-foreground` | **coral, the one accent** · text and marks on a coral fill | yes. `brand-foreground` is **the site's own addition** (fin has none; #47, build-note 33) |
| `chart-1` · `chart-2` · `chart-3` · `chart-4` · `chart-5` | fin's dark categorical steps (terracotta · indigo · ochre · plum · sage) | defined; **the source values of `law`, `step-1`, `step-2`, `real-estate` (#80) and `level-*` (#67)**, never written by a component. `chart-3` (amber) is for charts only. `chart-1`, `-2`, `-4` and `-5` were interface chrome inside the service routes' wireframes (#31, carried by #47), which retired with #60 |
| `step-1` · `step-2` · `step-3` | **one per step** (#80, V4's colour plan of Dec 1), keyed by the step's number (§1): `step-1` blue (`chart-2`, `#698EDD`; also the guide's colour: the pop-up and the covers) · `step-2` purple (`chart-4`, `#B077C2`) · `step-3` ochre (`#C99A2E`, the value #67 named `offer-agentic-system`) | defined; no step mark renders yet (V4 units 02 to 07 draw them). Until units 04 to 06 retire the offerings' surfaces, `step-3` is also the agentic offer tab's colour (`offer-tab.tsx`) and the levels band's agentic line |
| `done` | **done and live states in visuals** (#80): green, `#7FA85E`, the value #67 named `offer-product` | yes: until units 04 to 06, the product offer tab (`offer-tab.tsx`) and the levels band's product line, with the same pixels; V4 gives it the visuals' done and live states (unit 06's process map, unit 07's diagrams) |
| `law` · `real-estate` | **law firms · real estate** (#80): `chart-1` terracotta (`#D17359`) · `chart-5` olive (`#7A9F46`) | defined, unused: no industry mark on Home (V4 call O8); they wait for a later page |
| `level-1` · `level-2` · `level-3` · `level-4` · `level-5` | **one per level of AI** (#67): `chart-2` blue · `chart-3` amber · `chart-1` reddish-brown · `chart-4` purple · `chart-5` olive | **RETIRED (#90, V4 unit 06; D8).** Read from #69 by `LevelMark` (`level-mark.tsx`) on the Services levels band and cards, the service routes' level sections and example rows, and the `/pricing` tiers; the levels band was the last. Removed from `globals.css`; the dormant `LevelMark` still compiles and its classes generate no CSS |
| `guide` · `guide-foreground` | **the free guide card's fill · everything written on it** (#76), named for that one use (§8): `guide` points at `step-1` since #80 (the same indigo, `chart-2`, it pointed at before), `guide-foreground` at `background` | yes: the free guide card only (`guide-offer.tsx`), which also re-points `ring` and `muted-foreground` to `guide-foreground` on itself (`04-ux-spec.md` §The guide card's indigo) |

**Three things called "accent", and only one is the accent.** The site's one accent (#47, the rule #14 set for gold) is the token **`brand`**. fin's token named **`accent`** is a neutral hover fill (a gray step), never a highlight. The **`accent` field** in `src/content` (§1, §2, RETIRED below) is dead data that names no token. Prose that says "the accent" means `brand`; a builder reaching for emphasis never uses `accent`. Nor does a builder reach for the **identifying colours** of #67 and #80 (`step-*`, `done`, `law`, `real-estate`, `level-*`): they say which level or which offering a thing is, never which thing matters, and their names say the one job each has.

**Pairing rule (fin's naming, CURRENT/binding):** a fill `X` pairs with `X-foreground` for the text and marks that sit on it. The old `-ink` pairing rule (accent bg ⇒ paired `-ink` text) is **RETIRED** with its tokens; its one live descendant is `brand` ⇒ `brand-foreground`: a coral fill always carries `brand-foreground`, never `foreground` (roles and ratios in `04-ux-spec.md` §Color).

**`chart-*` is not a service palette** (and since #60 not in use at all; the paragraph stays as the record). **Narrowed by #67:** each offering now has a colour of its own, but it is `offer-*`, not a chart step, and the chart steps' values are the five levels', read only through `level-*`. **Renamed by job by #80:** the offer colours are `step-3` and `done`, and four chart values carry a job name too (`step-1`, `step-2`, `law`, `real-estate`), which a component writes instead of the chart step. Still true: no block, tier or phase owns a `chart-*` step. The wireframes took the retired hues' places one for one (`rose` → `chart-1`, `lavender` → `chart-4`, `sage` → `chart-5`, the old gold file-type tints → `chart-2`), and the numbers say nothing about a service: no block, tier or phase owns a step, and the dead `accent` data must never be wired to them.

### Radius · **CHANGED (decision-log #48)**

One token, **`--radius`**, and five derived steps in the Tailwind radius namespace: **`sm` · `md` · `lg` · `xl` · `2xl`** (utilities `rounded-sm` … `rounded-2xl`; the derivation is fin's, ratios in `globals.css`). Tailwind's built-in `rounded-none` and `rounded-full` are not theme keys and still compile; **bare `rounded` compiles to nothing**, so every corner is a named step. Which step goes where is `04-ux-spec.md`.

### Type · **CHANGED (decision-log #47)**

| Tailwind key | Utility | Face | `next/font` variable (`src/app/layout.tsx`) |
|---|---|---|---|
| `--font-sans` | `font-sans` | Inter | `--font-inter` |
| `--font-serif` | `font-serif` | Playfair Display | `--font-playfair-display` |
| `--font-mono` | `font-mono` | JetBrains Mono | `--font-jetbrains-mono` |

`--font-space-grotesk` is **RETIRED** (§9). Usage by role is `04-ux-spec.md` §Typography.

### Shadow · **CHANGED (decision-log #47)**

- **`shadow-xs` · `shadow-sm` · `shadow-md` · `shadow-lg` · `shadow-xl` · `shadow-2xl`**: fin's soft scale, the only box shadows that compile.
- **`text-shadow-over-video`** and **`drop-shadow-over-video`**: the site's own additions (fin has none), for text and the logo over the home hero footage and nowhere else.
- **`shadow-guide`**: the site's own addition (#76), the free guide card's drop shadow and nowhere else.

### Motion · **CHANGED (decision-log #47)**

One easing, **`--ease-out`** (on `:root`), and ten animations: **`animate-modal-in` · `animate-step-in` · `animate-rise-in` · `animate-guide-in`** (the free guide card's entrance, #76) **· `animate-marquee`** (the marquee reads the component-local `--duration` and `--gap`), and the diagrams' ambient five (#62): **`animate-diagram-travel` · `animate-diagram-dash` · `animate-diagram-pulse` · `animate-diagram-trace` · `animate-diagram-sheet`**. Durations and the reduced-motion rule are `04-ux-spec.md` §Motion.

### Custom utilities (`@utility` in `globals.css`) · **CHANGED**

| Utility | What it is | Used by |
|---|---|---|
| `hero-fade` | The hero footage's all-edge spatial mask: two smoothstep ramps, one per axis, intersected, so the footage and its overlays dissolve into the page on every edge with no hard stop (#50). A mask, not a background, hence no `bg-` prefix | `hero-loop.tsx` only |
| `bg-hero-scrim` | The hero's bottom scrim under the headline, tuned for the #50 footage (the frame-by-frame contrast measurements are in build-note 33) | `hero-loop.tsx` only |
| `bg-page-glow` | The page glow of #35, recolored from gold to `brand` (#47), at 12% since #52, and since #68 a dot grid (a 1px dot every 16px, `bg-diagram-grid`'s) at that colour under a mask with the glow's geometry; the name is kept so its one call site is unchanged | `page-glow.tsx` (`/pricing`, `/services/*`) |
| `bg-diagram-grid` | The diagram canvas's dot grid: a 1px `border` dot every 16px (#60) | `diagram.tsx` (`DiagramFrame`) |
| `diagram-packet` | A dot that travels a diagram line: invisible until its `motion-safe` animation runs, dropped where `offset-path` is unsupported (#60, #62). Not a `bg-` utility because it paints nothing itself | `diagram.tsx` (`Flow`), `process-map-diagram.tsx` |
| `bg-visual-fade` | **RETIRED (#60):** the fade every service-route wireframe shared. Deleted with `visual-fade.tsx` and the wireframes | none |

`dialog::backdrop` carries a literal (the `background` value at 72%, plus a blur) rather than a token, because `::backdrop` did not inherit custom properties in the verification browser; it is a value, not a name, and nothing references it.

### RETIRED (decision-log #47, 2026-10-14)

These names have **left the token layer** and no longer compile. Successors are given where one exists; "none" means the role went with the old design.

| Retired name | Successor |
|---|---|
| `ink` | `background` (page ground); scrims and overlays take `background` at an alpha, most at their old one, but the hero's are retuned for the #50 footage (`background/25` plus `bg-hero-scrim`, was `ink/40` plus a short gradient) and the capability strip's ground is `background/40` (was `ink/30`) |
| `surface` | `card` |
| `white` (and its alpha ladder) | `foreground` for the upper steps, `muted-foreground` for the lower (roles in `04-ux-spec.md`) |
| `gold` | `brand` (coral), spent exactly where gold was and nowhere new; the one exception is the two gold file-type tints inside a wireframe, which are chrome and took `chart-2` (above) |
| `gold-ink` | `brand-foreground` |
| `paper` | `background`: the 404 goes dark (#47), which ends `paper`'s last live use |
| `paper-bright` | none |
| `lavender` · `rose` · `sage` | none as tokens; inside the wireframes only, `chart-4` · `chart-1` · `chart-5` (#31 carried), until the wireframes retired (#60) |
| `lavender-ink` · `rose-ink` · `sage-ink` | none (the `-ink` pairing retired; pairs are `-foreground` now) |
| `--shadow-modal` | `shadow-2xl` |
| `--ease-premium` | `--ease-out` (the same curve, renamed) |
| `--font-space-grotesk` | `--font-inter` / `--font-playfair-display` (Type, above) |

**The names survive as data, not as tokens.** The dead `accent` data in `src/content` still uses four of them as **data values**: `PROCESS` and `PROCESS_ACCENTS` (`src/content/copy.ts`) carry `gold`, `lavender`, `rose` and `sage`, typed by `ACCENT_NAMES` / `AccentName` in `src/lib/types.ts`. (`SERVICES` carried them too until its `accent` field retired with the four services, #53.) **It is never rendered**, it names no token (nothing in `globals.css` answers to those strings), and it stays as it is, because the rebrand did not touch `src/content`. The dormant held-section components use the type too (none is imported by a route): `testimonials-section.tsx`, `sketch-accent.tsx` and `placeholder.tsx` key their class maps by `AccentName`, so the string `gold` survives there as a **map key**, now resolving to `brand` classes, with the other three keys resolving to neutrals (except `sketch-accent.tsx`'s on-fill map, which gives every key `brand-foreground`); `hero-section.tsx` and `fit-section.tsx` pass `gold` and `sage` as an `accent` **prop value** to `SketchAccent`. A grep for `gold` that lands in any of these places is reading dead data, a key or a prop value, not a leftover token.

## 6. Routes and section IDs — **CHANGED** (four routes; an offering's slug is its route segment; V4 on `sprint/v4`: the three step routes, the old two redirect, #88) · **RETIRED** (held-section IDs)

### Routes — **CHANGED (decision-log #23, 2026-08-25; #30, 2026-08-28)**

| Route | What it is | Status |
|---|---|---|
| `/` | The home page — hero + five sections, one scroll (six until #78) | **CHANGED (#78)** |
| `/pricing` | Standalone pricing page, statically prerendered | **CHANGED (new, #23)** |
| `/services/ai-strategy-setup` | Step 1, AI Strategy & Setup: its V4 board | **CHANGED (new, V4 on `sprint/v4`, #88)** |
| `/services/internal-tool` | Step 2, Internal Tool: its V4 board | **CHANGED (new, V4 on `sprint/v4`, #88)** |
| `/services/agentic-systems` | Step 3, Agentic Systems: its V4 board; where both old routes redirect | **CHANGED (new, V4 on `sprint/v4`, #88)** |
| `/services/product` | AI Product Development: its three ways in, as anchored blocks | **CHANGED (new, #30; one offering since #53)** · on `sprint/v4` **a permanent redirect (308) to `/services/agentic-systems` (#88)** |
| `/services/agentic-system` | Agentic System Integration: four example jobs, as anchored blocks | **CHANGED (new, #30; #53, #57)** · on `sprint/v4` **a permanent redirect (308) to `/services/agentic-systems` (#88)** |
| `/api/qualify` | POST-only lead endpoint, no page | **CURRENT** (see `07-technical-spec.md`) |

Route paths are kebab-case per §8. **None of these is a server surface** — all four pages prerender to static HTML, so decision #8 is untouched. Canonical in `src/lib/types.ts` → `ROUTES` (the two static paths) and `serviceRoute` (the service segments, built from `ServicePageSlug` so the segment and the slug cannot disagree).

**There is no `/services` index route** (#30): the home page's `#services` section is the hub.

**V4 on `sprint/v4` (#88).** The step routes are call O1's, kebab-case per §8, canonical in `src/lib/types.ts` → `STEP_ROUTES` (keyed by `StepNumber`); a route folder per step under `src/app/services/`, and the content in `src/content/step-pages.ts` → `STEP_PAGES`. **The two old routes redirect permanently** to `STEP_ROUTES[3]` from `next.config.ts` (`redirects`, D15): 308, query string carried over, run before the filesystem, so their page files are gone. A fragment is kept by the browser and matches nothing on Step 3, so an old block link opens the page at the top, never an error. Until V4 unit 06, the home Services cards still link to the old routes (`SERVICE_PAGE_HREF`) and land on Step 3 through the redirect.

**The guides on `sprint/v4` (#93).** **`/guides`** (`ROUTES.guides`, `src/app/guides/`) holds every free guide; **a guide's own page is `/guides/{slug}`** (`guideRoute(slug)`, `src/lib/types.ts`), the slug kebab-case per §8 and the guide's own in `GUIDES` (the first: `small-business-guide-to-ai`). V4 unit 10 builds those pages; until then the address answers 404. The page carries no section IDs of its own beyond its headings' (`guides-headline`, `newest-guide-heading`, `more-guides-heading`, `guides-close-headline`), and nothing links to it until V4 unit 12 adds it to the header, menu and footer.

### Service page slugs and block anchors — **CHANGED (#30; #53, #57)** · **DORMANT on `sprint/v4` (#88)**

**On `sprint/v4` no page carries these anchors.** The step pages have no anchored blocks; `ServicePageSlug`, `ServiceBlockId`, `SERVICE_BLOCK_PAGE`, `serviceBlockHref` and `SERVICE_PAGES` are dormant, and every link to an old anchor lands on Step 3 at the top through the redirect. `serviceRoute` is still read by the home cards' `SERVICE_PAGE_HREF` until V4 unit 06. What follows is `main`'s record.

**Since #53 a service page slug is a `ServiceSlug` again**: each of the two offerings has one page, and its slug is that page's (`ServicePageSlug` is the same union). Under #30 it was not, because one page grouped three services.

| Page slug | Route | Blocks (anchor ids) |
|---|---|---|
| `product` | `/services/product` | `new-product` · `product-completion` · `product-support`: the three ways into AI Product Development (Build from scratch, Finish what someone started, Ongoing product support), **on the anchors the retired service slugs gave them**, so an old shared link still lands on its block |
| `agentic-system` | `/services/agentic-system` | `email-triage` · `weekly-reporting` · `quoting-and-intake` · `document-and-data-entry`: the four example jobs (#57), kebab-cased from their names because they appear in the URL |

**Retired anchors (#53):** `ai-workflow-integration` and `internal-tool`, the two depths' blocks. A link to either still opens `/services/agentic-system`, at the top: a fragment with no target is ignored, never an error. Canonical in `src/lib/types.ts` → `ServicePageSlug`, `ServiceBlockId`, `SERVICE_BLOCK_PAGE`, and `src/content/service-pages.ts` → `SERVICE_PAGES`.

The home page's cards link to the **route root**, so a visitor lands on the hero (#30, corrected 2026-08-30). The block anchors stay live for a shared or bookmarked URL, and `serviceBlockHref` remains the only sanctioned way to build one — it looks a block's page out of `SERVICE_BLOCK_PAGE`, so a link can never pair a block with a page that does not carry it and every href is root-relative by construction.

### Section IDs (anchor names)

**V4 on `sprint/v4` (#90), in page order:** `top` (on `<main>`) · `services` (02) What we build · `why` (03) Process mapping, the section · `process` its four phases, under the map (a `div`, with the same 5rem scroll margin `section[id]` gets) · `about` (04) Who you work with (#92; the id and the nav label About stay) · `faq` (05) Questions, **live again** · `start` (06) The next step. `what-we-do` (01) What we do, **live since unit 07 (#91)**, before `services`. The nav's Why and Process links both still land. On `main`: the live anchor set, all on `/`: `top` (page top — wordmark target, on `<main>`) · `why` (Manifesto) · `services` · `process` · `about` · `start` (Final CTA). **`what-we-do` (V4, #88)**: Home's What we do, the V4 Home board's anchor, in `SECTION_IDS` since unit 05 so the step pages' "See them working" links are typed (`sectionHref("what-we-do")`); the section itself lands on `/` in V4 unit 07, so until then the link opens Home at the top. These reuse the fitting old IDs, as this section anticipated. `start` is reached via the CTAs, not a nav item. **The service routes carry their own anchor set** (`ServiceBlockId`, above), which is deliberately separate from `SectionId`: these ids exist on `/services/*`, not on `/`, and typing them together would let a `/#new-product` ship.

### Nav item set and order — **CHANGED (decision-log #22–#24, 2026-08-25; Work out, #78)**

Five items since #78 (six before), in this order, rendered by both `SiteNav`'s overlay and `SiteFooter` from the same `NAV.items` array:

| # | Label | Destination | Kind |
|---|---|---|---|
| 1 | Why | `/#why` | section anchor; leads the set since Work left it (#78) |
| 2 | Services | `/#services` | section anchor |
| 3 | Process | `/#process` | section anchor |
| 4 | About | `/#about` | section anchor |
| 5 | **Pricing** | **`/pricing`** | **route** — last slot (#24) |

**The two service routes are not nav items (#30).** The nav is settled (#22, #24, #26) and was not reopened by #53 or #58: the service pages are reached from the `#services` cards, where each card's **name** links to its offering's route. Adding them to `NAV.items` is a separate owner call.

**Destinations are root-relative, never bare hashes** (#23). A bare `#services` resolves against the current route, so on `/pricing` it would mean `/pricing#services` — nothing. `NAV.items` therefore carries a finished `href` per item rather than a `SectionId` the components turn into `#${id}`; anchors are built by `sectionHref()` in `src/lib/types.ts`, which keeps the `SectionId` literal so a mistyped anchor still fails typecheck. Both wordmark targets are `NAV.home` = `/#top`.

**The nav is a hamburger at every breakpoint** (#22): there is no visible tab row at any width, and the overlay is the only place these five render.

**`work` dormant again — CHANGED (decision-log #78, 2026-11-13; reactivated by #16, 2026-08-24).** Since #78 the band is off the home page and `work` is a dormant id again, like `voices` · `fit` · `faq`: it stays in `SECTION_IDS`, nothing links to `/#work`, and Manifesto takes back (01), so the five run (01) to (05). What follows is the #16 record. It was dormant under #13, which required a new decision to bring it back; the owner made that call to fix a conversion problem (nothing on the page demonstrated proof of work). It ships as the **first section below the hero** and takes the **(01)** structural index, renumbering the rest to (02)–(06). The remaining old IDs (`voices` · `fit` · `faq`) stay dormant with their held sections — reactivating any still requires a new decision (#13).

## 7. Placeholder assets (naming convention) — **CURRENT** (convention) · **RETIRED** (old inventory)

The naming convention stands for any future section asset: `placeholder-{section}-{nn}.{ext}` in `/public/placeholders/`, fixed aspect ratio, swap-in at handoff.

**Work screenshots · DORMANT (decision-log #78, 2026-11-13; shipped by #16, 2026-08-24).** They stay at `/public/work/` (`work-01.webp` to `work-04.webp`), unused, for the case studies to come. The selected-work images are **shipped brand assets, not placeholders** (the hero/backdrop precedent below), so they land at **`/public/work/{id}.jpg`** (kebab-case per §8), `{id}` matching the item's `id` in `src/content/work.ts`. Any source resolution is fine: the card frame is a fixed **16/9** box and the image center-crops from the top (`object-cover object-top`), so every card matches regardless of the screenshot's real dimensions (owner requirement). An item with no `image` yet renders the layout-final placeholder (a `secondary` frame with a `muted-foreground` mono label; `ink` is a retired name, §5) in that same frame, so the real asset swaps in with zero layout shift. The old multi-section placeholder *inventory* (work tiles, testimonial blocks) is **RETIRED** with that build; redesign sections define their asset needs per-section (#13). The interim remote hero background image is **CLOSED** (Unit 03, decision-log #15): the hero footage is a **shipped brand asset**, not a placeholder. **CHANGED (decision-log #46, 2026-10-05):** the site carries exactly one video, **`hero-loop.mp4`** + **`hero-loop-poster.jpg`** (its first frame) in `/public/` (kebab-case per §8; referenced via `LANDING.backgroundVideo` / `backgroundPoster`, config not copy). The Unit 03 orbit clip and the three persona backdrop clips, each with its poster, are **RETIRED** and deleted from the repo (git history keeps them).

**Hero footage · CHANGED (decision-log #50, 2026-10-14).** The names do not move; the bytes do. **`hero-loop.mp4`** and **`hero-loop-poster.jpg`** now carry the fin-palette sketch footage, delivered as `hero-loop-sketch.mp4` + `hero-loop-sketch-poster.jpg` and installed byte-identical at the existing filenames (no re-encode, trim or resize), the way the #46 footage was hosted. So `LANDING.backgroundVideo` / `backgroundPoster` and everything in `src/content` are unchanged, and **the delivered `hero-loop-sketch*` names are source names only, never a path in `/public/`**: a new asset under that name would be a second video, which the one-video rule above (#46) does not allow. The footage of Nate the #46 loop carried (studio, strategist, builder, partner) is **RETIRED** (git history keeps it). The all-edge fade is not a property of the asset: it is the `hero-fade` mask in `globals.css` (§5), and the file still loops on its own seam.

**Team avatars · CHANGED (new, decision-log #63, 2026-10-15; a third member, #66, 2026-10-23).** The About team row's avatars are **shipped brand assets** under **`/public/team/`**: **`{id}.mp4`**, the owner's clip installed byte-identical (no re-encode, trim or resize), and **`{id}-poster.jpg`**, its first frame, `{id}` matching the member's `id` in `ABOUT.team` (`src/content/copy.ts`; kebab-case per §8). Three members today: `nate.mp4` + `nate-poster.jpg`, `julie.mp4` + `julie-poster.jpg`, and **`asha.mp4` + `asha-poster.jpg`** (#66: Asha, the AI Content Creator). The delivered names (`Nate-team-preview.mp4`; `Julie-team-preview_v2.mp4`, which replaced her first `Julie-team-preview.mp4` at the same path; `Asha Team Avatar.mp4`) are source names only, never a path in `/public/` (the #50 precedent). No poster was delivered, so the builder cut each from frame 0 of its file at 960×960; an owner still may replace any under the same name. **This narrows #46's one-video rule:** the hero still carries exactly one video, `hero-loop.mp4`, the only one that plays from load and the only footage behind text; the avatars are the site's only other clips, one per member, each playing only while on screen (#64). **V4 (#92, amended):** the team is five in the V4 order, and two members join: **`caroline`** (Caroline, Lead Marketing Strategist), `caroline.mp4` + `caroline-poster.jpg`, and **`devin`** (Devin, Software Developer), `devin.mp4` + `devin-poster.jpg`. The delivered names (`Caroline Team Preview.mp4`, `Devin Team Preview.mp4`, in the V4 project folder) are source names only; the clips are installed byte-identical and the posters builder-cut from frame 0 at 960×960, as the other three were (build-note 54).

**The free guide · CHANGED (new, decision-log #76, 2026-11-12).** Two shipped brand assets under **`/public/guides/`** (kebab-case per §8): **`small-business-guide-to-ai.pdf`**, the owner's guide installed **byte-identical** (5,325,535 bytes, 13 pages), and **`small-business-guide-to-ai-cover.png`**, the delivered cover resized from 1024px to 512px square and nothing else changed (244,404 bytes; `next/image` serves it to the card as WebP at the card's size). Referenced through `GUIDE_ASSETS` (`src/content/guide.ts`). The PDF is served **inline under the download name "The Small Business Guide to AI.pdf"** (`Content-Disposition`, `next.config.ts`) and `noindex`. **Since #93 the guides are one list, `GUIDES`** (newest first; each `Guide` has its `slug`, `pdf`, `cover` and `downloadName` beside its copy), and `GUIDE_ASSETS` reads its files (and its `slug`) from The Small Business Guide to AI's entry, the pop-up's guide. **Two more guides since #93's amendment (2026-12-10)**, each a PDF installed byte-identical from Nate's project folder and a 1024px cover: **`small-business-guide-to-keeping-ai-in-check.pdf`** (6,990,976 bytes, 14 pages) with **`small-business-guide-to-keeping-ai-in-check-cover.png`**, **builder-cut** (no cover file was delivered: the book was cut from the PDF's first page and set on black, framed like the delivered Growing cover; 1,177,855 bytes), and **`small-business-guide-to-growing-your-ai.pdf`** (6,789,526 bytes, 14 pages) with **`small-business-guide-to-growing-your-ai-cover.png`**, the delivered cover byte-identical (1,255,954 bytes). Delivered names (`Next Sketch Guides - Keeping AI in Check.pdf`, `Next Sketch Guides - Growing Your AI.pdf`, `Recreate-the-reference-book-cover-same.png`) are source names only. **A new guide's files** follow the same pattern: `/public/guides/{slug}.pdf` and `{slug}-cover.png`, the PDF byte-identical, the download name its title plus `.pdf`; `next.config.ts` gives every PDF in `GUIDES` its download name and `noindex`, so no config change is needed. The delivered names carried the illustration character's name; they are **source names only, never a path in `/public/` or a download name** (the #50 precedent).

## 8. Naming conventions — **CURRENT**

- Components: PascalCase (`QualificationModal`, `ModalTrigger`).
- What we do (#91): `WhatWeDoSection` (`what-we-do-section.tsx`), its copy `WHAT_WE_DO` with `WhatWeDoId`, `seeStepLabel` and `seeStepName` (`src/content/what-we-do.ts`); its items' ids are kebab-case job names (`intake-triage`, `marketing-automation`, `weekly-reporting`, `quotes-and-proposals`, `document-and-data-entry`, `product-support`), and its buttons and regions are `wwd-btn-n` and `wwd-words-n`. **Diagrams since #91:** `IntakeTriageDiagram` (`intake-triage-diagram.tsx`, content `INTAKE_TRIAGE`; `EmailTriageDiagram` and `EMAIL_TRIAGE` retired), `MarketingAutomationDiagram` (`MARKETING_AUTOMATION`, new), `WeeklyReportingDiagram` drawn by `ProductBuildDiagram` (`WEEKLY_REPORT`, reshaped; `weeklySourceLabel` retired), `QuotesProposalsDiagram` (`QUOTES_PROPOSALS`; was `QuotingIntakeDiagram` and `QUOTING_INTAKE`), `DocumentEntryDiagram` (`DOCUMENT_ENTRY`, reworded), `ProductSupportDiagram` (`product-support-diagram.tsx`, `PRODUCT_SUPPORT`; was `ProductTeamDiagram` and `ONGOING_TEAM`); new parts `Packet`, `DoneTitle`, `ProductBuildContent`; `DIAGRAM_WORDS.automation`. DORMANT: `BuildFromScratchDiagram`, `FinishStartedDiagram`, `ServiceBlockVisual`.
- Diagrams (#60): a component that draws a diagram ends in `Diagram` and names its job (`ProcessMapDiagram`, `EmailTriageDiagram`, `WeeklyReportingDiagram`, `QuotingIntakeDiagram`, `DocumentEntryDiagram`, `BuildFromScratchDiagram`, `FinishStartedDiagram`, `ProductTeamDiagram`); the shared parts are `DiagramFrame`, `DiagramStage`, `DiagramSvg`, `Flow`, `AgentHub`, `Panel`, `Place`, `ProductWindow`, `RowDiagram`, `BeforeAfterDiagram`, and the mark alone is `BrandMark`. Files: `diagram.tsx`, `diagram-stage.tsx`, `process-map-diagram.tsx`, `agentic-diagrams.tsx`, `weekly-reporting-diagram.tsx`, `product-diagrams.tsx`, `product-team-diagram.tsx`. Their strings are one export per diagram in `src/content/diagrams.ts` (`PROCESS_MAP`, `EMAIL_TRIAGE`, `WEEKLY_REPORT`, `QUOTING_INTAKE`, `DOCUMENT_ENTRY`, `BUILD_FROM_SCRATCH`, `FINISH_STARTED`, `ONGOING_TEAM`, plus the shared `DIAGRAM_WORDS`).
- About team (#63): one `TeamAvatar` (`team-avatar.tsx`) per `TeamMember` (`src/lib/types.ts`) in `ABOUT.team` (`src/content/copy.ts`); a member's `id` is kebab-case and names their files (§7): `nate`, `julie`, `caroline`, `devin` (#92) and `asha` (#66), in the row's order. Titles as shown: Founder / Lead Architect, Director of Operations (#92, was Client Partner), Lead Marketing Strategist, Software Developer, AI Content Creator. The looping-clip playback contract both the hero and the avatars use is `useLoopVideo` (`src/lib/use-loop-video.ts`, #64).
- Files/routes/slugs: kebab-case. Payload values: snake_case (§3). Apps Script reference: `scripts/inbound-leads.gs`.
- Design tokens: fin's kebab-case names exactly as `src/app/globals.css` declares them (§5); a fill `X` pairs with `X-foreground`. A site addition takes a fin-shaped name (`brand-foreground`) or names its one use (`over-video`), never a hue (`gold`, `coral`). An identifying colour (#67) names the thing it identifies: `level-{n}` for a level of AI, `offer-{slug}` for an offering, with the offering's slug exactly (§1). **CHANGED (#80): an identifying colour is named by its job:** `step-{n}` for a step (its number, §1), `done` for a done or live state, `law` and `real-estate` for an industry. `offer-{slug}` is retired (the two became `step-3` and `done`); `level-{n}` stands until the levels leave in V4 unit 06.
- Levels (#69): `LevelMark` (`level-mark.tsx`) draws a level's shape in its colour; `LevelsBand` (`levels-band.tsx`) is the five levels in the Services section; the service routes' section is `LevelsSection` inside `service-page.tsx`. Content is `src/content/levels.ts` (`LEVELS`, `OFFER_LEVELS`, `LEVELS_BAND`, `SERVICE_LEVELS`, `PRICING_LEVELS`).
- The pricing page (#85, #87): the tiers `PRICING_TIERS`, keyed by `step` (`PricingTier`: `step`, `description`, `afterLabel`, `keeps`, `ownership`, `ongoing`, `features`), the questions `PRICING_QUESTIONS` (`src/content/pricing.ts`); the questions pattern `FaqSection` (`faq-section.tsx`, revived; its items are `FaqItem`); the step pages' routes `STEP_ROUTES` (`src/lib/types.ts`, V4 call O1; the pages are unit 05's). **Retired with #85:** `PRICING_NEED`, `PRICING_OFFER`, `PRICING_CTA`, `PRICING_CTA_CUSTOM`, `PRICING.term`, `workLabel`, `buildLabel`; DORMANT: `PricingTierSlug` (read by the dormant `PRICING_LEVELS`), `PRICES`, `FAQ_ITEMS` and `FAQ.headline`.
- Home (#90): the hero copy `LANDING` (`accentPhrase` in place of `accentWords`), the trust strip `PROOF` rendered by `ProofBand` with `inHero`; What we build's `SERVICES_HEADLINE`, `SERVICES_ACCENT_PHRASE` and `SERVICES_INTRO` (`src/content/services.ts`) over `STEPS`, whose `home` lines gain `covers`; Process mapping is still `ManifestoSection` with `MANIFESTO` (`keep`, `phasesLabel`), and the phases are `ProcessPhases` (`process-section.tsx`; `ProcessSection` itself DORMANT); the questions `HOME_QUESTIONS` (`src/content/faq.ts`; `FaqItem.link` for an answer's closing link) through `FaqSection` (`index`); the close `FINAL_CTA`; the inline coral link `INLINE_LINK_CLASS` (`arrow-link.tsx`). **DORMANT since #90:** `SERVICES`, `SERVICE_NEED`, `SERVICE_PAGE_HREF`, `SERVICES_CTA`, `OfferTab`'s `offer` form, `LevelsBand`, `LevelMark`, the levels data, `ProcessSection`, `PROCESS.headline` and its payoff, `FAQ_ITEMS`.
- The step pages (#88): the content `STEP_PAGES` (keyed by `StepNumber`) and `STEP_PAGE_COPY` (`src/content/step-pages.ts`); the shapes `StepPageContent`, `StepPageCard` and `AccentHeading` (`src/lib/types.ts`); the layout is still `ServicePage` (`service-page.tsx`, extended, not renamed) with `ServiceProcess` (now props-driven); the text link `ArrowLink` with `ARROW_LINK_CLASS` and `LinkArrow` (`arrow-link.tsx`, shared with `ServiceCta`); the route folders are the slugs of `STEP_ROUTES`; the questions group is `step{n}-faq`. On a step page the `OfferTab` takes `step` and sits on the ribbon only. **DORMANT since #88:** `SERVICE_PAGES`, `SERVICE_PAGE_LABELS` (`service-pages.ts`), `ServicePageContent`, `ServicePageBlock`, `ServiceBlockId`, `SERVICE_BLOCK_PAGE`, `serviceBlockHref`, `ServiceBlockVisual` / `hasBlockVisual`, `SERVICE_LEVELS` and `LevelsSection` (gone with the old layout; git keeps it).
- The call form (#82, #83): `QualificationModal` (`qualification-modal.tsx`, the name kept) with its copy `MODAL_CALL` and the helpers `stepChoiceOf` / `stepChoiceLabel` (`src/content/modal.ts`); the payload `callPayloadSchema` / `CallPayload` and its answers `STEP_CHOICES` / `StepChoice` (`src/lib/schema.ts`); a step's colour mark `StepMark` (`step-mark.tsx`); the Sheet upsert `toSheetUpsert`, the label `CALL_SIGNAL` (`src/lib/lead-format.ts`) and the reply `Delivery` (`src/lib/lead-delivery.ts`); the visitor's email `LEAD_CALL_EMAIL` (`src/content/email.ts`). The Sheet column **Asked For** and the script's `upsertLeadRow` (`scripts/inbound-leads.gs`). A CTA's step is its `step` prop (`ModalTrigger`, `ServiceCta`), read from `SERVICE_NEED` / `PRICING_NEED` until V4 retires them.
- Free guide (#76): `GuideOffer` (`guide-offer.tsx`), mounted in the root layout; its copy is `GUIDE_OFFER` and its files `GUIDE_ASSETS` (`src/content/guide.ts`); the guide email and alert copy `LEAD_GUIDE_EMAIL` and `LEAD_GUIDE_ALERT` (`src/content/email.ts`); its signal `GUIDE_SIGNAL` (`src/lib/lead-format.ts`); the once-per-visitor flag `markGuideOffer` / `useGuideOfferMark` (`src/lib/guide-offer.ts`), stored under the `localStorage` key `nextsketch:guide-offer` with the values `closed`, `downloaded` or `form`. Tokens `guide` / `guide-foreground` name the card, not the hue (§5).
- The guides (#93): the list `GUIDES` and its type `Guide` (with `emailPointer`, the guide email's line into that guide), `guideBySlug`, `POPUP_GUIDE`, the page copy `GUIDES_PAGE`, `guideDetails` and `guideTileDetails` (`src/content/guide.ts`); a sign-up's guide is `guide` on `GuidePayload` (a slug), resolved by `guideOf` (`src/lib/lead-format.ts`); the slugs are the titles' kebab-case without "The": `small-business-guide-to-ai`, `small-business-guide-to-growing-your-ai`, `small-business-guide-to-keeping-ai-in-check`; the routes `ROUTES.guides` and `guideRoute` (`src/lib/types.ts`); the big card `GuideFeature` (`guide-feature.tsx`) and the grid `MoreGuides` (`more-guides.tsx`); **the shared sign-up** `useGuideSignup`, `downloadGuide` and `GuideSignupStatus` (`src/lib/guide-signup.ts`, moved out of `guide-offer.tsx`) with its form `GuideSignupForm` (`guide-signup-form.tsx`, tones `guide` and `card`); "asked once" is `isGuideSignedUp` (`src/lib/guide-offer.ts`: the `downloaded` or `form` mark, not `closed`). The inner pages' shared pieces `PageLockup`, `PAGE_MEASURE` and `NextStepBand` (`inner-page.tsx`) and the payoff-phrase helper `Accented` (`accented.tsx`), both moved out of `service-page.tsx` and `/pricing`.
- Offer colour (#67): `OfferTab` (`offer-tab.tsx`), the one component that renders an `offer-*` colour, keyed by `ServiceSlug`, or since #85 by `step` (a step's tab, `step-1` to `step-3`, on the `/pricing` tiers); a `/pricing` tier reaches its offering through `PRICING_OFFER` (`src/content/pricing.ts`).
- Brand name: **NextSketch** (one word, capital N and S) in all copy; legal line: "Next Sketch LLC".

## 9. Deprecation log

| Retired value | Replaced by | Why | Old-data handling |
|---|---|---|---|
| Fonts: **Inter**, **Caveat** | **Space Grotesk** (display/UI) + **JetBrains Mono** (mono) | 2026-06-14 pivot (decision-log #1, superseded) | None to migrate; Caveat must not appear as a current design claim. **Superseded in part 2026-10-14 (#47):** Inter returns as the interface face and Space Grotesk retires (row below) |
| Light **paper/ink** theme as the default page surface | **Dark** theme (`ink` surface, `white` text, `gold` accent) | 2026-06-14 pivot | The light design is **retired** (decision-log #13: the redesign builds dark), not deferred, and #47 keeps the site dark only. The token names themselves are retired 2026-10-14 (#47, rows below) |
| Per-service / per-phase **accent pairs** (rose, lavender, sage rotation) | **Gold-only accent** (`gold`/`gold-ink`) | Decision-log #14 (2026-07-06) | Dormant copy's accent fields are leftovers, not spec. **Superseded 2026-10-14 (#47):** the orphaned tokens are removed and the one accent is coral (rows below) |
| Color token names `ink` · `white` · `surface` · `gold`/`gold-ink` · `paper` · `paper-bright` · `lavender`/`rose`/`sage` and their `-ink` pairs; `--shadow-modal`; `--ease-premium` | fin's names (§5): `background`, `foreground` / `muted-foreground`, `card`, `brand` / `brand-foreground`, `chart-*` (wireframe chrome only), `shadow-2xl`, `--ease-out` | Decision-log #47 (2026-10-14): rebrand to fin's Zen Linen, dark only | Removed from `globals.css`; they no longer compile. The dead `accent` data in `src/content` keeps `gold` / `lavender` / `rose` / `sage` as data values, never rendered (§5 RETIRED) |
| **Gold-only accent** (`gold` `#E4B976`) | **Coral-only accent** (`brand` `#F26A4B`), the same one-accent rule | Decision-log #47 supersedes #14 | Spent exactly where gold was and nowhere new; no gold token, hex or utility class remains in code (the string survives only as an `AccentName` data value and map key, §5 RETIRED) |
| Font: **Space Grotesk** (display/UI) | **Inter** (interface and figures) + **Playfair Display** (display headings and the brand voice); JetBrains Mono unchanged | Decision-log #47 (2026-10-14) | `--font-space-grotesk` gone from `layout.tsx` and `globals.css` (§5 Type) |
| **Squared corners** (`rounded-none` as the shape of the brand) | fin's radius scale from one `--radius` token (§5 Radius) | Decision-log #48 (2026-10-14) | The "squared, not `rounded-xl`" clauses of #16 and #30 retire with it |
| The **light 404** (`paper` surface) | Dark, on `background`, like every route | Decision-log #47 (2026-10-14) | Ends `paper`'s last live use |
| Hero footage of Nate (studio, strategist, builder, partner) in `hero-loop.mp4` | The fin-palette sketch footage, same filenames (§7) | Decision-log #50 supersedes the footage portion of #46 | Paths and `LANDING` config unchanged; git history keeps the old footage |
| **Eleven-section light page plan** (dormant components + old anchors) | **Five-section dark redesign** — Manifesto, Services, Process, About, Final CTA against `04-ux-spec.md` v3.0 | Decision-log #13 (2026-07-06) | Component code/copy stays dormant on disk (delete vs. keep = separate owner call, build-note 08); must not be referenced for new sections |
| Lead type **`off_ramp`** ("not a lead, not emailed, not counted") | **`exploring`** (a captured lead from the off-ramp) | Sprint 02 Unit 04 — off-ramp now captures an email | No data to migrate; honest "exploring" signal instead of a non-lead |
| Payload **`kind: "qualified"`**; **`source: "off_ramp"`**; the side door "Rather walk us through it? Answer a few questions" (`MODAL_QUICK.toQualifier`); the off-ramp's "Stay in Touch" capture and its confirmation (`MODAL_OFF_RAMP.capture`, `MODAL_OFF_RAMP_SUCCESS`); the qualifier and exploring auto-replies (`LEAD_AUTOREPLY`, `LEAD_AUTOREPLY_EXPLORING`) | Step 1 (`kind: "quick"`, first name + last name + email + offerings; the single `name` field split in two) and step 2 (`kind: "followup"`, on the same `lead_id`) | Decision-log #65 (2026-10-21): email-first modal | **No lead data migrates.** Old rows keep their values (`qualified`, `flagged`, `quick`, `exploring`) and a blank Lead ID; the Sheet gains the Lead ID column on the right. Code and copy are deleted (git history keeps them) |
| "Leads exist only as emails" / single email to `hello@nextsketch.com` | **Google Sheet system of record** (+ best-effort Asana) with Resend **notification** | Sprint 02 Units 02–03 | See `07-technical-spec.md` §Data model |
| Services: Industrial Design, UI/UX Design, Mechanical Design | §1 services | Repositioning, June 2026 | None to migrate; must not appear (Rule 3.4) |
| Service names: "New Products from Scratch", "Rescue & Completion", "Agentic Systems Integration", "Ongoing Product Partnership" (and the 2026-08-04 card short forms "Agentic Systems" / "Ongoing Partnership") | §1 names — New Product, Product Completion, Product Support, Agentic System | Decision-log #27–#28 (2026-08-28): one vocabulary, the quick door's | Display only. **Payload values are unchanged**, so no lead data migrates and no `/api/qualify` contract moves |
| Service slugs `rescue`, `agentic`, `partnership` | `product-completion`, `agentic-system`, `product-support` | Decision-log #27 — a slug should not be a fossil of a retired name | Internal only; never appeared in a URL or a payload. **Pricing tier slugs are NOT renamed** — `custom` ("New Product") and `rescue` ("Product Completion") stay as they are, and the mismatch is a separate owner call |
| Pricing tier names "Save Your Project", "Custom Product" | "Product Completion", "New Product" | Decision-log #27 | Display only; prices, descriptions, notes, order and the empty `features` arrays are untouched |
| Brand: Autonomous Whales | NextSketch (single brand) | DBA retired | Banned term (Rule 3.4) |
| Term: "automations" / "agentic workflows" | "embedded agents" / "agentic systems" | Brand Philosophy changelog | Banned term (Rule 3.2) until **#54 (2026-10-15)** lifted "automation" / "automations": "AI automation" now describes the offer that "agentic system" names (Rule 3.3) |
| Service names New Product, Product Completion, Product Support, Agentic System (#27), and the agentic depths AI Workflow Integration and Internal Tool (#29) | The two offerings (§1): **Agentic System Integration** and **AI Product Development** | Decision-log #53 (2026-10-15): two offerings, agentic first; Internal Tool retires from the site | Display only. **Payload values unchanged**, so no lead data migrates. Product Completion and Product Support live on as ways into AI Product Development, on their old block anchors (§6) |
| Service slugs `new-product`, `product-completion`, `product-support` as offering keys | `agentic-system`, `product`: the route slugs the two pages already had | #53 | Internal only. The three survive as `/services/product` block anchors, so no URL moved |
| Agentic block anchors `ai-workflow-integration`, `internal-tool` | `email-triage` · `weekly-reporting` · `quoting-and-intake` · `document-and-data-entry` (§6) | #53, #57 | A link to an old anchor opens the page at the top |
| Pricing tier Internal Tool (`tool`), the struck former prices and their "Down from" label; tier slugs `tool` and `rescue` | Two tiers, `workflow` (Agentic System Integration) and `custom` (AI Product Development), each with "Included" and "What the monthly covers" lists | #56 | Display only; the two kept slugs are unchanged fossils (§1) |
| Way-in name "Ongoing product team"; the product tier's "What the monthly covers" label | "Ongoing product support", on the unchanged `product-support` anchor; "What support covers" | #75 | Display only. `ONGOING_TEAM` (`src/content/diagrams.ts`) and `ProductTeamDiagram` (`product-team-diagram.tsx`) keep the old name: fossils, recorded like the tier slugs. The tier field `monthlyCovers` keeps its name on both tiers; `upfront`, `upfrontNote` became `headlinePrice`, `headlinePriceNote`, because the product tier has no upfront price |
| The agentic tier's $3,998 upfront and the product tier's $4,998 support rate; the ongoing band's figure; the per-tier labels Upfront, Ongoing, Build and Ongoing product support on the tiers; the lists "What the monthly covers" (tier and agentic route) and "What support covers"; `PricingTier.ongoing`, `ongoingLabel`, `ongoingNote`, `coversLabel`, `monthlyCovers`; `ServicePageContent.offer.monthlyCovers`; `PRICES[*].upfront`, `.build`, `.support`; `PRICING.upfrontLabel`, `ongoingLabel`, `supportLabel`, `monthlyCoversLabel`, `supportCoversLabel` | One price per tier, `PRICES[*].monthly`, labelled "While we work" or "While we build" (`PRICING.workLabel`, `buildLabel`); the "After the build" band (`PRICING.afterLabel`) with `PricingTier.ownership` and `PRICING.ongoingWork`; `ServicePageContent.offer.afterBuild` | #77 | Display and code only; no payload, slug or anchor changed. The product route's "Ongoing product support" way in stays, with no figure. The `headlinePrice*` fields keep #75's names |
| Nav item Work (`/#work`) and the home page's Selected Work band | None; Why leads the nav | #78 | `work` stays a dormant `SectionId`; `work-section.tsx`, `work-rail.tsx`, `src/content/work.ts`, `WorkItem` and `/public/work/` stay on disk, unused |
| Process phases Strategy (`strategy`) and Partner (`partner`) | **Map** (`map`) and **Optimize** (`optimize`) (§2) | #55 | No URL or payload carries a phase slug |
| Quick-door labels New product, Product completion, Product support, Agentic system; the qualifier's Q1 labels | "Agentic system integration", "AI product development"; the #53 Q1 labels (§3) | #53 | Values unchanged. `rescue` and `partnership` stay in the schema, where the qualifier sends them |
| Vocabulary: "from idea to production" (Rule 3.3) | none: retired from the vocabulary | #54 | Its last live uses (site title and description, the product route description) were replaced by #59; the dormant `HERO` copy keeps it on disk |
| The service routes' decorative wireframes (`NewProductVisual`, `ProductCompletionVisual`, `ProductSupportVisual`), `VisualFade` / `bg-visual-fade`, and `chart-*` as wireframe chrome (#31) | The diagrams (§8; `04-ux-spec.md` §Diagrams) | Decision-log #60 (2026-10-15): one diagram language, the Ink Orbit style | Deleted; git keeps them. The `chart-*` tokens stay defined, unused |
| "Never per service" and "the one accent" as the whole colour system (#31, #47) | Seven identifying colours beside coral: `level-1` to `level-5` and `offer-agentic-system` / `offer-product` (§5) | Decision-log #67 (2026-10-30): the 5 Levels doc gives each level and each offering a colour | Coral is still the one accent and the only emphasis; nothing that was coral changed |
| Colour token names `offer-agentic-system` · `offer-product` (#67) | `step-3` · `done`, same values (§5), beside the new job names `step-1`, `step-2`, `law` and `real-estate` | Decision-log #80 (2026-12-09, V4 unit 01): V4's colour plan names each colour by its job | A rename: the two old names no longer compile, and the offer tab and the levels band read the new ones with the same pixels until V4 units 04 to 06 retire them. The level tokens stay until unit 06 |
| The two offerings as what the site sells (#53): Agentic System Integration (`agentic-system`), AI Product Development (`product`) | The three steps (§1): AI Strategy & Setup, Internal Tool, Agentic Systems (`STEPS`, keyed by `StepNumber`) | Decision-log #79 (2026-12-09, V4 unit 01) | Nothing migrates yet: the offerings' data (`SERVICES`, `SERVICE_NEED`, `PRICES`, `ServiceSlug`) keeps every live surface working until V4 units 02 to 06 move it; `PRICES` reads its two figures from `STEPS`. Stored payload values (`agentic`, `new_product`, `rescue`, `partnership`) are unit 02's |
| The no-text rule for visuals (#30; Rule 4.3 as applied to visuals) | Visuals may carry labels, sample names, sample numbers and generic tool names | Decision-log #61 | Copy outside visuals still states only real facts |
| CTA: "Book a free chat" + Calendly links | Modal + Rule 3.1 CTA set | Qualification mindset | Calendly removed entirely |
| About portrait (`public/placeholders/placeholder-about-01.jpg`, `ABOUT.portraitAlt`) | The team row: `ABOUT.team`, `/public/team/{id}.mp4` + `{id}-poster.jpg` (§7) | Decision-log #63 (2026-10-15): About becomes the team | The file is deleted (git history keeps it); the `placeholder-{section}-{nn}` convention (§7) stands for future assets, and `/public/placeholders/` stays with its `.gitkeep` |
| Pages: /projects, /about-us, /contact-us | Single page | Architecture decision | 301 redirects (`08-runbook.md`) — owner-executed at domain cutover |
