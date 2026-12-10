import type { FaqItem, PricingTier } from "@/lib/types";

/**
 * Pricing page (`/pricing`) copy — decision-log #23 (the route),
 * **#25** (the tier structure, the term, and the naming), **#45** (the
 * 2026-09-25 price reset), **#56** (two tiers, one per offering), **#75**
 * (a two-month minimum), **#77** (one monthly rate while we work; the
 * client owns what we built, and ongoing work is priced separately, with
 * no figure) and **#85** (V4 unit 04, 2026-12-09: three tiers, one per
 * step, the note under the cards, the marketing line and the pricing
 * questions; the level lines leave).
 *
 * Pricing ships as a **standalone route, not a section**. A static
 * route is not a backend, so decision #8 is untouched: the page
 * prerenders to static HTML, **sells nothing directly, and takes no
 * payment**. `/api/qualify` remains the entire server-side footprint.
 *
 * **Owner copy, word for word (sprint decision D4):** every rendered
 * string here is the V4 Pricing board's, except `title` and
 * `description` (builder DRAFT, the brief) and `tiersHeading` (screen
 * reader only, unchanged). Each tier's name, price, price label, term,
 * button and colour come from `STEPS` (`src/content/steps.ts`), the one
 * place a price lives, so the page cannot show a figure the rest of the
 * site doesn't. The marketing rate is internal: no marketing price
 * appears here or anywhere.
 *
 * No em dashes in any rendered string (decision-log #19); the doc
 * blocks in this file are exempt. `title` separates with a pipe.
 */
export const PRICING = {
  /** Browser tab and search-result title (#59). Builder DRAFT (#85). */
  title: "Pricing: Three Steps, One Monthly Rate Each | NextSketch",
  /** Builder DRAFT (#85). */
  description:
    "Published prices for NextSketch's three steps: AI Strategy & Setup, an Internal Tool you own, and Agentic Systems. One monthly rate while we work, two months minimum. No hourly billing, no surprise invoices.",
  /** Mono micro-label above the heading (docs/04-ux-spec.md §Typography). */
  eyebrow: "Pricing",
  /**
   * The board keeps it (#75 call 4, #77): "upfront" means the price is
   * out in the open. No line on the site says "nothing upfront".
   */
  headline: "NextSketch puts the price upfront.",
  /**
   * The headline's coral payoff word (docs/04-ux-spec.md §Typography),
   * matched against `headline` verbatim.
   */
  accentPhrase: "upfront",
  intro:
    "All three steps are one monthly rate while we work, with two months minimum. When the work is done, you own what we built, and anything after that is priced when it comes up. No hourly billing, no meter running during meetings, no surprise invoices.",
  /**
   * The line under the intro, behind the coral list marker, where the
   * term sat until #85 (each card now carries its own term).
   */
  ladder:
    "Start at any step. Each step names the one after it, so you can grow when it pays off.",
  /**
   * Accessible name for the tier grid (screen-reader only). The grid is
   * a landmark region with no visible heading of its own — the page's
   * <h1> already names it — so it needs one that is not the eyebrow.
   */
  tiersHeading: "Pricing tiers",
  /** What a tier's price is per (#75; every tier since #77). */
  perMonth: "per month",
  /**
   * Mono label over the "after" band on Steps 2 and 3 (#77). The agentic
   * route's second list read it too, until V4 unit 05 (#88) replaced that
   * page; the dormant `SERVICE_PAGE_LABELS` still names it.
   */
  afterLabel: "After the build",
  /**
   * Owner copy (#77, Nate, 2026-11-13). Steps 2 and 3 (and the agentic
   * route's "After the build" list until unit 05, #88). No figure and no
   * "starting at", anywhere.
   */
  ongoingWork: "Ongoing work is priced separately.",
  featuresLabel: "Included",
  /** Under the cards: the page sells nothing directly (#8, D9). */
  footnote:
    "Nothing is bought on this page. Every button opens a short form with that step picked, then you book a 20-minute call. We see the shape of the work before either of us commits.",
  /** The marketing line (notes: marketing lives inside Step 1, no price shown). */
  marketing:
    "Marketing work, like ads, posts, emails and lead forms, is priced separately, once we see what you need.",
} as const;

/**
 * The pricing questions (#85): the board's three, word for word, on the
 * shared questions pattern (`FaqSection`), which the step pages and Home
 * reuse in V4 units 05 and 06.
 */
export const PRICING_QUESTIONS = {
  eyebrow: "Questions",
  headline: "Pricing questions.",
  /** The coral payoff word, matched against `headline` verbatim. */
  accentPhrase: "questions",
  items: [
    {
      question: "What does two months minimum mean?",
      answer:
        "Each step bills monthly while we work, for at least two months. When the work is done, the monthly stops.",
    },
    {
      question: "Can we skip Step 1?",
      answer:
        "Yes. You can start at any step. Every build still starts with a map of how your work runs.",
    },
    {
      question: "What is priced separately?",
      answer:
        "Ongoing work after Steps 2 and 3, like fixes, updates and improvements. We scope it with you when it comes up.",
    },
  ],
} as const satisfies {
  eyebrow: string;
  headline: string;
  accentPhrase: string;
  items: readonly FaqItem[];
};

/**
 * The three tiers, one per step, in step order (#85). Only what the
 * Pricing board says on a tier and nowhere else lives here: the line
 * under the caption, the "after" band and the "Included" list. The rest
 * is the step's (`STEPS`): its name (linked to its page), its caption
 * line ("Step 1. Where most clients start."), price, price label, term,
 * the "next" line that names the step after it, and its button, which
 * opens the call form with that step picked (#82).
 *
 * **What the client keeps or owns after:** Step 1 keeps the map, the
 * plan and the setup; Steps 2 and 3 own what we built, and ongoing work
 * is priced separately (#77).
 */
export const PRICING_TIERS = [
  {
    step: 1,
    description:
      "We learn how your business runs, build your AI plan, and get your team using Claude.",
    afterLabel: "After Step 1",
    keeps: "You keep the map, the plan and the setup.",
    features: [
      "A map of how the work runs today",
      "Your AI plan, ranked by time saved",
      "Claude set up and taught to your team",
      "Simple automations that run on their own",
    ],
  },
  {
    step: 2,
    description:
      "Your own software for running the business, built around how you work.",
    afterLabel: PRICING.afterLabel,
    ownership: "You own what we built.",
    ongoing: PRICING.ongoingWork,
    features: [
      "A map of the process the tool runs",
      "A custom web app, staff portal or dashboard",
      "Code, accounts and hosting handed over",
      "You own it, with no per-seat licenses",
    ],
  },
  {
    step: 3,
    description:
      "AI agents built into your tools, your internal tool, or a new product.",
    afterLabel: PRICING.afterLabel,
    ownership: "You own what we built.",
    ongoing: PRICING.ongoingWork,
    features: [
      "A mapped scope you sign off on",
      "Agents that read and update the tools you already use",
      "Always-on agents and custom agentic systems",
      "Working in production, not a demo",
    ],
  },
] as const satisfies readonly PricingTier[];
