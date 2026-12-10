/**
 * Shared domain types. Canonical names and values come from
 * docs/06-taxonomy.md — never invent alternates.
 */

/** Section anchor IDs, exact, per Taxonomy §6. */
export const SECTION_IDS = [
  "top",
  "why",
  "process",
  "work",
  "services",
  "about",
  "voices",
  "fit",
  "faq",
  "start",
  /**
   * Home's "What we do" (the V4 Home board's anchor). The step pages'
   * "See them working" links point at it from V4 unit 05 (#88); the
   * section itself lands on `/` in unit 07, so until then the link
   * opens Home at the top.
   */
  "what-we-do",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/**
 * The dead per-service / per-phase accent data names (Taxonomy §5,
 * RETIRED). None is a colour token since decision-log #47; the data is
 * never rendered (coral `brand` is the one accent).
 */
export const ACCENT_NAMES = ["gold", "lavender", "rose", "sage"] as const;

export type AccentName = (typeof ACCENT_NAMES)[number];

/**
 * The two offerings' slugs, per docs/06-taxonomy.md §1 (decision-log
 * #53). Agentic System Integration is `agentic-system` and AI Product
 * Development is `product`: each is the route slug that offering's
 * page already had (#30), so no URL moved. A display name no longer
 * mirrors its slug word for word.
 *
 * The four service slugs of #27 retire as offering keys. Three live on
 * as the `/services/product` block anchors (`ServiceBlockId`, below),
 * which is where a shared or bookmarked link still points.
 *
 * Distinct from `ProjectType` in `src/lib/schema.ts`, which is the
 * stored payload vocabulary (snake_case, §3) and does **not** change
 * with a rename — the lead record's values are a contract.
 */
export type ServiceSlug = "agentic-system" | "product";

/**
 * The five levels of AI in business (decision-log #69), from the owner's
 * "NextSketch Messaging: The 5 Levels of AI" (`docs/five-levels-messaging.md`).
 * Content lives in `src/content/levels.ts`.
 */
export type LevelNumber = 1 | 2 | 3 | 4 | 5;

export interface Level {
  readonly level: LevelNumber;
  /** The doc's level name, verbatim. */
  readonly name: string;
  /** The doc's one line, verbatim. */
  readonly line: string;
  /** What the level means for a business, from the doc's "How to tell them apart". */
  readonly means: string;
  /** The doc's examples, verbatim. */
  readonly examples: string;
  /** The offering that covers it; Level 1 is not sold (`null`). */
  readonly offer: ServiceSlug | null;
}

/**
 * One offering on the home page's Services cards (#53). Copy lives in
 * `src/content/services.ts`.
 *
 * The dead `accent` field retired with the four services it carried:
 * it was never rendered (#47), and two new offerings would have needed
 * invented values to keep it.
 */
export interface Service {
  readonly slug: ServiceSlug;
  readonly name: string;
  /** The line under the name: what the offering is, in buyer words. */
  readonly subtitle: string;
  readonly description: string;
  /**
   * The example jobs (#57). The card no longer previews them (#74);
   * they are the names of the blocks on that offering's page, read from here by
   * `src/content/service-pages.ts`, so the two cannot drift.
   */
  readonly examples?: readonly string[];
}

/**
 * The three steps of V4 (decision-log #79), in order: Step 1 AI Strategy
 * & Setup, Step 2 Internal Tool, Step 3 Agentic Systems. They replace
 * the two offerings of #53 surface by surface (V4 units 02 to 06); until
 * a surface moves, it still reads `ServiceSlug`. Content lives in
 * `src/content/steps.ts` (`STEPS`), per docs/06-taxonomy.md §1.
 *
 * A step is keyed by its number. Its route segment (unit 05) and its
 * form payload value (unit 02) are added by the units that need them.
 */
export type StepNumber = 1 | 2 | 3;

/**
 * A step's colour mark, by job (decision-log #80): the token
 * `step-{n}` in `globals.css`. A mark is a small shape beside the step's
 * name, never a fill or a background, and never the only thing telling
 * two steps apart (docs/04-ux-spec.md §Identifying colours).
 */
export type StepColor = `step-${StepNumber}`;

export interface Step {
  readonly number: StepNumber;
  /** The step's name, exact casing: "AI Strategy & Setup". */
  readonly name: string;
  /** Its colour mark's token, `step-{n}`. */
  readonly mark: StepColor;
  /** The monthly price, the one place it is written: "$1,198". */
  readonly price: string;
  /** The label over the price: "While we work" or "While we build". */
  readonly priceLabel: string;
  /** The minimum term, the Pricing board's line: "Two months minimum." */
  readonly term: string;
  /** The step's button (Rule 3.1): "Start with Step 1". */
  readonly cta: string;
  /** The V4 Home board's "What we build" card lines, word for word. */
  readonly home: {
    /** The one line under the name. */
    readonly line: string;
    /** The tag after "Step n · ". */
    readonly tag: string;
    /** What the step covers, the card's body line (V4 unit 06, #90). */
    readonly covers: string;
    /** The line that names what comes next. */
    readonly next: string;
  };
  /** The V4 Pricing board's tier lines, word for word. */
  readonly pricing: {
    /** The one line after "Step n. ". */
    readonly line: string;
    /**
     * The line that names the next step, split around that step's name
     * (the board links it): `${lead}Step ${step}${tail}`. Step 3 has none.
     */
    readonly next?: {
      readonly lead: string;
      readonly step: StepNumber;
      readonly tail: string;
    };
  };
}

/** Process phase slugs per Taxonomy §2, ordered, exactly four (#55). */
export type ProcessPhaseSlug = "map" | "build" | "validate" | "optimize";

export interface ProcessPhase {
  /** Two-digit display order, "01"–"04". */
  readonly order: "01" | "02" | "03" | "04";
  readonly slug: ProcessPhaseSlug;
  readonly name: string;
  readonly description: string;
  readonly accent: AccentName;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
  /**
   * A link that closes the answer, as the V4 Home board's "How much
   * does it cost?" ends on "See pricing." (#90). Rendered after the
   * answer with a space before it and the sentence's period after it.
   */
  readonly link?: { readonly label: string; readonly href: string };
}

/**
 * One card in the selected-work rail (#work). Content lives in
 * src/content/work.ts; Rule 4.3 forbids invented names or outcomes, so
 * every field here is owner-supplied.
 *
 * `image`/`alt` and `href` are optional on purpose, and independently:
 * a project whose screenshot is still owed renders the layout-final
 * placeholder (a `secondary` frame with a mono label) in the same 16/9
 * frame (zero layout shift on swap-in), and a project with no public
 * URL renders as a non-linking tile rather than a dead link. `alt` is
 * required whenever `image` is set — enforced by the union below, so a
 * screenshot can never ship without its accessible description.
 */
export type WorkItem = {
  /** Stable key; also the screenshot's file name under /public/work/. */
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  /** Live product URL. Omitted when the work has no public link. */
  readonly href?: string;
} & (
  | {
      readonly image: string;
      readonly alt: string;
      /**
       * Which edge the 16/9 crop holds when the source is taller than
       * the frame. "center" (default) suits mockups whose subject is
       * vertically centered; "top" suits a full-page screenshot whose
       * content sits at the top over trailing whitespace.
       */
      readonly focal?: "center" | "top";
      /**
       * How hard the grading mask works on this screenshot. "light"
       * (default) suits anything from a mid-toned mockup to a mixed
       * one; "bright" is for a near-white screenshot that would
       * otherwise glare against the dark `background` band.
       *
       * Measured, not guessed — the four shipped screenshots run
       * 0.40–0.92 mean luminance, and only the white dashboard (0.92)
       * needs the stronger hold-back. Under one flat mask its card
       * reads noticeably hotter than the rest; with "bright" the set
       * lands inside a 0.18 band.
       *
       * There is deliberately no "dark" variant. A genuinely near-black
       * screenshot would need one, but none of the current set is: the
       * CAD tool looks dark yet is bimodal — a near-black app inside a
       * light grey canvas — so lifting it would blow that canvas out
       * and make it the second-brightest card in the rail.
       */
      readonly tone?: "light" | "bright";
    }
  | {
      readonly image?: undefined;
      readonly alt?: undefined;
      readonly focal?: undefined;
      readonly tone?: undefined;
    }
);

/**
 * One person in About's team list (decision-log #63). The list lives in
 * `ABOUT.team` (src/content/copy.ts), and the section maps it, so adding
 * a person is a row there plus their two files under `/public/team/`:
 * no component changes (closes build-note 34's F13 for About).
 *
 * Every field is required, so a person can never render without a name,
 * a title, the avatar's accessible name or the still that reduced-motion
 * and no-JS visitors see.
 */
export type TeamMember = {
  /** Stable key; also the base of the person's file names under /public/team/. */
  readonly id: string;
  /** Always shown beneath the card, with the title. */
  readonly name: string;
  readonly title: string;
  /** The avatar's accessible name: who the person is, said in one line. */
  readonly alt: string;
  /**
   * The back of the card: who the person is, written to fill it, about
   * 250 characters (it must still fit the smallest card, 272px on a 320px
   * phone). Also the card's accessible description.
   */
  readonly bio: string;
  /** Muted clip that loops natively: `/team/{id}.mp4`, shipped as delivered. */
  readonly video: string;
  /** The clip's first frame: `/team/{id}-poster.jpg`, the reduced-motion and no-JS view. */
  readonly poster: string;
};

/**
 * The routes the site serves (docs/03-site-architecture.md §Sitemap).
 * `/` is the scrolling home page; `/pricing` is the first standalone
 * route (decision-log #23) and the **two service routes** under
 * `/services/` are the next (**#30**). `/api/qualify` is POST-only and
 * has no page, so it is not a destination anything links to.
 *
 * The service routes are built by `serviceRoute` rather than listed
 * here, so the segment and the slug can never disagree. There is
 * deliberately **no `/services` index** — the home page's `#services`
 * section is the hub.
 *
 * `/guides` is every free guide (decision-log #93, V4 unit 09); each
 * guide's own page is `guideRoute(slug)` (V4 unit 10).
 */
export const ROUTES = {
  home: "/",
  pricing: "/pricing",
  guides: "/guides",
} as const;

/**
 * A guide's own page, `/guides/{slug}` (V4 unit 10 builds them; until
 * then the address answers 404). The slug is the guide's in `GUIDES`.
 */
export function guideRoute(slug: string): string {
  return `${ROUTES.guides}/${slug}`;
}

/**
 * The three step pages' routes (V4 call O1): Step 1
 * `/services/ai-strategy-setup`, Step 2 `/services/internal-tool`, Step 3
 * `/services/agentic-systems`. `/pricing` linked to them first (unit
 * 04); V4 unit 05 builds the pages (#88), one folder each under
 * `src/app/services/`. `next.config.ts` reads Step 3's entry as the
 * destination of the two old service routes' permanent redirects.
 */
export const STEP_ROUTES: Record<StepNumber, string> = {
  1: "/services/ai-strategy-setup",
  2: "/services/internal-tool",
  3: "/services/agentic-systems",
};

/**
 * DORMANT since #88 (V4 unit 05): both routes redirect for good to Step
 * 3's page (`next.config.ts`), and their page files are gone. Read by the
 * dormant `src/content/service-pages.ts` and, until V4 unit 06, by the
 * home Services cards' `SERVICE_PAGE_HREF` (which the redirects carry on
 * to Step 3).
 *
 * The two service routes (decision-log **#30**).
 *
 * The unit-26 brief specified four routes, one per service slug; the
 * owner reduced that to two pages, each covering a related group, with
 * an in-page anchored block per topic (owner direction, 2026-08-28).
 * Under #30 a page slug was therefore not a `ServiceSlug`.
 *
 * **Since #53 it is again.** The site sells two offerings, one per
 * page, and each offering's slug is its page's slug, so the two names
 * are one union. `ServicePageSlug` stays as the name the routing code
 * reads.
 */
export type ServicePageSlug = ServiceSlug;

/**
 * Root-relative path for a service route — `/services/product`, never
 * a hand-written string. Generic so the literal survives, the same
 * guarantee `sectionHref` gives its anchors.
 */
export const serviceRoute = <P extends ServicePageSlug>(
  page: P,
): `/services/${P}` => `/services/${page}`;

/**
 * DORMANT since #88 (V4 unit 05): no page carries these blocks now. An
 * old link to one lands on Step 3's page, at the top (the redirect keeps
 * the fragment, which matches nothing there and is ignored).
 *
 * The anchored blocks a service route carries — the "sections covering
 * each topic clicked" (owner direction, 2026-08-28). Each is the `id`
 * of a real `<section>`, so `globals.css`'s `section[id]` scroll-margin
 * clears the fixed bar for free.
 *
 * The first three are the `product` page's three ways in (#53). They
 * keep the anchors the retired service slugs gave them, so a shared or
 * bookmarked `/services/product#product-support` still lands on its
 * block. The last four are the agentic page's example jobs (#57),
 * kebab-cased from their names (§8) because a visitor sees them in the
 * URL. The two agentic depths' anchors (`ai-workflow-integration`,
 * `internal-tool`) retired with their blocks; a link to either still
 * opens the page, at the top.
 */
export type ServiceBlockId =
  | "new-product"
  | "product-completion"
  | "product-support"
  | "email-triage"
  | "weekly-reporting"
  | "quoting-and-intake"
  | "document-and-data-entry";

/**
 * Which route hosts each block. Total over `ServiceBlockId`, so a new
 * block that has not been given a page fails typecheck instead of
 * shipping a link to nowhere.
 */
export const SERVICE_BLOCK_PAGE: Record<ServiceBlockId, ServicePageSlug> = {
  "new-product": "product",
  "product-completion": "product",
  "product-support": "product",
  "email-triage": "agentic-system",
  "weekly-reporting": "agentic-system",
  "quoting-and-intake": "agentic-system",
  "document-and-data-entry": "agentic-system",
};

/**
 * Root-relative anchor for a service block — `/services/product#new-product`.
 *
 * The unit-26 brief calls the bare hash the trap this unit multiplies:
 * `#new-product` written on `/services/agentic-system` resolves to
 * nothing. Nothing hand-writes one; the block id picks its own page out
 * of `SERVICE_BLOCK_PAGE`, so a link can never pair a block with a page
 * that does not carry it.
 */
export const serviceBlockHref = (block: ServiceBlockId): string =>
  `${serviceRoute(SERVICE_BLOCK_PAGE[block])}#${block}`;

/**
 * Root-relative anchor for a section: `/#services`, never `#services`.
 *
 * A bare hash is resolved against the *current* route, so `#services`
 * on `/pricing` means `/pricing#services`, which is nothing. Every nav and
 * footer link now leaves the page it is on, so all of them must be
 * root-relative (decision-log #23). On `/` the two forms behave
 * identically: same document, same fragment navigation, same
 * motion-gated smooth scroll.
 *
 * Generic rather than `(id: SectionId) => string` so the literal
 * survives — a mistyped anchor fails typecheck instead of shipping a
 * dead link, which is the guarantee the old `id`-plus-derived-hash
 * shape gave and a plain href string would have thrown away.
 */
export const sectionHref = <T extends SectionId>(id: T): `/#${T}` => `/#${id}`;

/**
 * DORMANT since #85 (V4 unit 04 keys the tiers by step). Read only by
 * the dormant `PRICING_LEVELS` in `src/content/levels.ts`.
 *
 * Pricing tier slugs, one per offering (decision-log #53, #56). They
 * are unchanged by the move to two tiers, so `workflow` carries Agentic
 * System Integration and `custom` carries AI Product Development: both
 * are fossils of retired tier names, recorded rather than renamed. The
 * `tool` and `rescue` slugs retired with their tiers.
 */
export type PricingTierSlug = "workflow" | "custom";

/**
 * One tier on `/pricing` (decision-log #25, reshaped by #56). Copy
 * lives in `src/content/pricing.ts`; nothing here is rendered from a
 * component literal.
 *
 * `headlinePrice` is a **display string, not a number**. It was chosen
 * when two tiers had no numeric upfront (one retainer-only, one quoted);
 * every tier carries a figure since #45, and the string stays because it
 * already carries its own currency symbol. The figure a visitor reads is
 * the figure in content.
 *
 * The struck former price (`upfrontWas`) retired with #56: a discount
 * that never expires stopped reading as one.
 *
 * **One price per tier since #77** (2026-11-13): a monthly rate while we
 * work, two months minimum, nothing upfront. The second band no longer
 * carries a figure: it says what happens after the build (the client owns
 * what we built, and ongoing work is priced separately). So the ongoing
 * figure and its label and caption (`ongoing`, `ongoingLabel`,
 * `ongoingNote`) and the second list with its label (`monthlyCovers`,
 * `coversLabel`) are gone.
 *
 * **One tier per step since #85** (V4 unit 04). A tier is keyed by its
 * step, and its name, price, price label, term, button and colour come
 * from `STEPS` (`src/content/steps.ts`), so a tier can never show a
 * price or a name the rest of the site doesn't. What stays here is what
 * only the V4 Pricing board says: the description, the "after" band and
 * the "Included" list. The `headlinePrice*`, `name` and `slug` fields
 * retired with the two offer tiers.
 */
export interface PricingTier {
  /** The step this tier sells (#79). */
  readonly step: StepNumber;
  /** The line under the step's caption. */
  readonly description: string;
  /** Mono label over the after band: "After Step 1" or "After the build". */
  readonly afterLabel: string;
  /** What the client keeps, in plain weight (Step 1). */
  readonly keeps?: string;
  /** The ownership line, set `font-medium` (Steps 2 and 3, #77). */
  readonly ownership?: string;
  /** "Ongoing work is priced separately." where the tier carries it (#77). */
  readonly ongoing?: string;
  /** "Included": what the paid months deliver (#56, #77). */
  readonly features: readonly string[];
}

/**
 * DORMANT since #88 (V4 unit 05), with `ServicePageContent` below: the
 * step pages read `StepPageContent` instead.
 *
 * One anchored block on a service route (decision-log **#30**) — what a
 * visitor lands on when they click a topic, plus the CTA that carries
 * it into the modal.
 *
 * `need` is the step the block's CTA picks in the call form (#82; it
 * was the quick door's "What do you need?" value until then). It is a
 * field rather than a second slug-to-step map because every value is
 * read out of `SERVICE_NEED` in content, so there is exactly one
 * mapping and this type only carries the result.
 *
 * `included` is `readonly string[]` and **may be empty**: a block with
 * no bullets renders no list at all, and no empty frame either (Rule
 * 4.3). `mapFirst` is the agentic example blocks' "What we map first"
 * line (#57); a block without one renders no panel. `level` is the
 * level of AI the example job sits at (#69): the agentic examples carry
 * one, the product ways in do not (any of them can be Level 4 or 5).
 */
export interface ServicePageBlock {
  readonly id: ServiceBlockId;
  readonly name: string;
  /** What the block delivers or what the agent does, in one paragraph. */
  readonly description: string;
  readonly mapFirst?: string;
  readonly need: StepNumber;
  readonly included: readonly string[];
  readonly level?: LevelNumber;
}

/**
 * One service route's content (decision-log **#30**; one offering per
 * route since **#53**).
 *
 * **Optional fields render nothing when absent** (Rule 4.3: "render
 * nothing in that slot — not a placeholder heading, not an empty
 * frame"):
 *
 * - `headline` — the one-line promise. Without it the `<h1>` falls back
 *   to `name`, which is canonical vocabulary rather than drafted copy,
 *   so the page is never headless. Both routes carry one since #53.
 * - `accentPhrase` — the coral payoff word inside `headline`. Matched
 *   against the string, so it degrades to an unaccented heading exactly
 *   like every other section's `ACCENT_PHRASE`.
 * - `leadLine`, `intro` — the hero's lead line and supporting
 *   paragraph (#53). No price: prices live on `/pricing` only (#73).
 * - `offer`: the "What you get" and "After the build" lists, the
 *   agentic page's (#57; the second was "What the monthly covers" until
 *   #77, when ongoing work came out of the monthly).
 *
 * `need` is optional for the same reason it is optional on
 * `ModalTrigger`; both routes carry one since each is one offering.
 */
export interface ServicePageContent {
  readonly slug: ServicePageSlug;
  /** Browser tab and search-result title, in the `PRICING.title` house form. */
  readonly title: string;
  readonly description: string;
  /** Mono micro-label above the heading (docs/04-ux-spec.md §Typography). */
  readonly eyebrow: string;
  /** Canonical name; the `<h1>` fallback when there is no `headline`. */
  readonly name: string;
  readonly headline?: string;
  readonly accentPhrase?: string;
  readonly leadLine?: string;
  readonly intro?: string;
  readonly need?: StepNumber;
  /**
   * Labels for the hero's capability strip — the same marquee the
   * landing hero carries (`CapabilityStrip`), with this route's own
   * block names in it (decision-log **#30**, owner direction
   * 2026-08-30). Read from the blocks rather than re-literalled, so a
   * rename cannot leave the strip behind.
   */
  readonly strip: readonly string[];
  readonly blocks: readonly ServicePageBlock[];
  readonly offer?: {
    readonly included: readonly string[];
    /** The ongoing work we can pick up once the build is done (#77). */
    readonly afterBuild: readonly string[];
  };
}

/**
 * A section heading as the V4 boards draw it: the mono eyebrow, the
 * Playfair heading and its coral payoff phrase. The phrase is matched
 * against `headline` verbatim, so an unmatched phrase renders the heading
 * unaccented instead of breaking it (the site's `ACCENT_PHRASE` rule).
 */
export interface AccentHeading {
  readonly eyebrow: string;
  readonly headline: string;
  readonly accentPhrase: string;
}

/**
 * One card in a step page's examples section (decision-log #88): Step
 * 1's "What we set up", Step 2's "What it can be", Step 3's "Three ways
 * in". `tag` is the mono label over the name ("Example", or Step 3's
 * way in, "In your tools"); `examples` is Step 3's "Examples" line, and
 * a card without one renders no label and no line.
 */
export interface StepPageCard {
  readonly tag: string;
  readonly name: string;
  readonly description: string;
  readonly examples?: string;
}

/**
 * One step page's content (decision-log **#88**, V4 unit 05): what the
 * shared service page layout (`ServicePage`) renders at the step's route
 * (`STEP_ROUTES`). Every string is the step's V4 board, word for word
 * (sprint decision D4), except the search `title` and `description` and
 * the price line, which are builder DRAFT. The step's name, price, label
 * and button are read from `STEPS` (#79), not repeated here.
 *
 * In board order: the hero (`strip`, the heading, `leadLine`, `intro`),
 * Step 2's "Who it's for" (`who`, the only optional section), the
 * examples (`covers`), "How the monthly works" (`monthly`), "How we
 * work" (`process`), the questions and the close.
 */
export interface StepPageContent {
  readonly step: StepNumber;
  /** Browser tab and search-result title, in the `PRICING.title` house form. DRAFT. */
  readonly title: string;
  /** Search description. DRAFT. */
  readonly description: string;
  /** The hero ribbon's labels, the board's six. */
  readonly strip: readonly string[];
  readonly headline: string;
  readonly accentPhrase: string;
  readonly leadLine: string;
  readonly intro: string;
  /** Step 2's "Who it's for": a heading and a paragraph, no cards. */
  readonly who?: AccentHeading & { readonly body: string };
  readonly covers: AccentHeading & {
    readonly intro: string;
    readonly cards: readonly StepPageCard[];
    /** Columns from `lg:` (two from `md:` either way), as the board's grid. */
    readonly columns: 2 | 3;
    /** Whether the section ends on "See them working" (Home's What we do). */
    readonly seeThemWorking: boolean;
  };
  readonly monthly: {
    readonly headline: string;
    readonly accentPhrase: string;
    /** The first card's list ("While we work" or "While we build"). */
    readonly during: readonly string[];
    /** The second card's title: "After Step 1" or "After the build". */
    readonly afterLabel: string;
    readonly after: readonly string[];
    /** The link under the second card's list. */
    readonly link: { readonly label: string; readonly href: string };
  };
  /** "How we work": the heading and its four cards, Map first. */
  readonly process: {
    readonly headline: string;
    readonly accentPhrase: string;
    readonly phases: readonly {
      readonly name: string;
      readonly description: string;
    }[];
  };
  readonly questions: readonly FaqItem[];
  /** The close's heading; its eyebrow and button are every step page's. */
  readonly close: { readonly headline: string; readonly accentPhrase: string };
}
