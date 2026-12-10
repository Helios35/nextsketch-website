import { PRICING } from "@/content/pricing";
import { SERVICE_NEED, SERVICES } from "@/content/services";
import type {
  ServicePageBlock,
  ServicePageContent,
  ServicePageSlug,
  ServiceSlug,
} from "@/lib/types";

/**
 * **DORMANT since #88 (V4 unit 05).** Nothing renders this file now: the
 * three step pages (`src/content/step-pages.ts`) replace both pages,
 * and both routes redirect for good to Step 3 (`next.config.ts`). The
 * content stays on disk, unused, as this repo retires things (#13,
 * #78); the example jobs' diagrams come back, reworked, on Home in V4
 * unit 07. Unit 13 checks nothing live reads it before launch.
 *
 * The two service routes' content — decision-log **#30** (the routes),
 * reshaped by **#53** (2026-10-15): one offering per route.
 *
 * - `/services/agentic-system` is **Agentic System Integration**. Its
 *   blocks are four example jobs (#57), each saying what the agent does
 *   and what we map first, and the page lists what you get and, since
 *   #77, the ongoing work we can pick up after the build (it was "what
 *   the monthly covers"). The two depths of #29 (AI Workflow
 *   Integration, Internal Tool) retired with their blocks and anchors.
 * - `/services/product` is **AI Product Development**, one offer with
 *   three ways in: build from scratch, finish what someone started, and
 *   ongoing product support. They reuse the three existing blocks and their
 *   anchors (`#new-product`, `#product-completion`, `#product-support`),
 *   so a shared or bookmarked link still lands where it did.
 *
 * Every rendered string here is owner copy from the two-offerings brief
 * (2026-10-15), shipped verbatim, except the lines marked DRAFT below:
 * #71's morning sort, the lines #75 changed (build-note 44), and the
 * lines #77 changed (build-note 46). Names are referenced, never copied:
 * the eyebrows are the offerings' names, the agentic block names are the
 * offering's `examples`, and each ribbon is its page's block names. A
 * rename lands everywhere at once. No price: prices live on `/pricing`
 * only (#73), and ongoing work has no figure anywhere (#77).
 *
 * `need` on every CTA comes from `SERVICE_NEED`, so the page, its
 * blocks, its card and its tier preselect the same need.
 *
 * No em dashes in any rendered string (decision-log #19); this doc
 * block is exempt. Titles separate with a pipe, like `PRICING.title`.
 */

/**
 * Lookups by slug. `satisfies` a mapped type over each slug union, so a
 * mis-paired key and entry fails typecheck rather than silently
 * rendering the wrong offering under the right name.
 */
const SERVICE = {
  "agentic-system": SERVICES[0],
  product: SERVICES[1],
} satisfies {
  [S in ServiceSlug]: Extract<(typeof SERVICES)[number], { slug: S }>;
};

/**
 * Labels the routes render around their lists (#57). Owner copy, except
 * `afterBuild` (DRAFT, #77), which is `/pricing`'s band label, and
 * `afterBuildNote`, the #77 owner line both tiers carry.
 */
export const SERVICE_PAGE_LABELS = {
  mapFirst: "What we map first",
  included: "What you get",
  afterBuild: PRICING.afterLabel,
  afterBuildNote: PRICING.ongoingWork,
} as const;

const EXAMPLES = SERVICE["agentic-system"].examples;

/**
 * The four example jobs (#57), in owner order. Each block is the job's
 * name, what the agent does, and what we map first, and since #69 the
 * level of AI it sits at, from the doc's examples: the morning inbox
 * sort and the weekly report are Level 2 (AI automations), quotes and
 * intake and data entry are Level 3 (integrating AI into your systems). Each carries a
 * before-and-after diagram of the job (decision-log #60;
 * `service-block-visual.tsx`), so its map panel sits under the
 * description.
 */
const AGENTIC_BLOCKS = [
  {
    id: "email-triage",
    name: EXAMPLES[0],
    /**
     * A morning sort, Level 2 (#71, Nate, 2026-10-30), replacing "An
     * agent reads every email that comes in, sorts it, ...", which
     * read as always-on (Level 4). Builder DRAFT.
     */
    description:
      "Every morning, an agent sorts the inbox, drafts the replies, and flags the few you actually need to look at.",
    mapFirst:
      "How mail really flows: who handles what, which messages matter, and the replies you send over and over.",
    need: SERVICE_NEED["agentic-system"],
    included: [],
    level: 2,
  },
  {
    id: "weekly-reporting",
    name: EXAMPLES[1],
    description:
      "An agent pulls the numbers from your tools every week and hands you the report you used to build by hand.",
    mapFirst: "Where your numbers live, and how you build the report today, by hand.",
    need: SERVICE_NEED["agentic-system"],
    included: [],
    level: 2,
  },
  {
    id: "quoting-and-intake",
    name: EXAMPLES[2],
    description:
      "A request comes in. An agent gathers the details, drafts the quote or fills the intake form, and routes it to the right person.",
    mapFirst:
      "Your quoting steps: what gets asked, what gets checked, and where requests stall.",
    need: SERVICE_NEED["agentic-system"],
    included: [],
    level: 3,
  },
  {
    id: "document-and-data-entry",
    name: EXAMPLES[3],
    description:
      "An agent reads invoices, forms, and PDFs and puts the data where it belongs, so nobody is copying and pasting.",
    mapFirst:
      "Which documents come in, what you pull from them, and where it has to land.",
    need: SERVICE_NEED["agentic-system"],
    included: [],
    level: 3,
  },
] as const satisfies readonly ServicePageBlock[];

/**
 * The three ways into AI Product Development (#53), on the anchors the
 * retired service slugs gave them. All three preselect the one product
 * need: the quick door offers the offering, not the way in.
 */
const PRODUCT_BLOCKS = [
  {
    id: "new-product",
    name: "Build from scratch",
    description:
      "You have an idea. We map it, define the scope, and build it into a working product in production in 6 to 8 weeks, with AI agents built in where they pay off.",
    need: SERVICE_NEED.product,
    included: [
      "A mapped scope you sign off on before we build",
      "A working product in production, not a demo",
      "Everything handed over: code, accounts, deployment",
      "A team still there the week after launch",
    ],
  },
  {
    id: "product-completion",
    name: "Finish what someone started",
    description:
      "Someone got you 70% there and disappeared. We assess what was built, map where it needs to go, and get you to launch.",
    need: SERVICE_NEED.product,
    /**
     * The last line is DRAFT (#77), replacing #75's "Two months minimum,
     * then staying on is your call", which read as a plan carrying on.
     * The monthly covers the assessment, so "the same published price as
     * a new build" stays true (an open owner item under #73).
     */
    included: [
      "A written assessment of what was built and what to keep",
      "The direction checked before more money goes in",
      "The same published price as a new build",
      "Two months minimum, and the finished product is yours",
    ],
  },
  {
    id: "product-support",
    /**
     * Still a way in (#77), with no figure and no set rate. The name is
     * Nate's words for it (#75, 2026-11-04); the anchor already says
     * `product-support`. The description is DRAFT (#77) and ends on the
     * #77 owner line; it replaces #75's, which said support had no new
     * features and that new features went back to the build rate. The
     * list is #75's (the after-launch list in Nate's Strata proposal),
     * less its last line, "One monthly rate, never billed by the hour".
     */
    name: "Ongoing product support",
    description: `The product is live, and you own it. If you want us to keep it tuned and running, we scope that work with you. ${PRICING.ongoingWork}`,
    need: SERVICE_NEED.product,
    included: [
      "Tuning the agents so they keep getting better",
      "Bug fixes and monitoring",
      "Security patches and updates",
      "Upkeep when outside tools change",
      "Watching what it costs to run, and keeping backups",
      "Small changes, help for your team, and documentation",
    ],
  },
] as const satisfies readonly ServicePageBlock[];

/**
 * The two pages, keyed by route slug, agentic first (#53). Total over
 * `ServicePageSlug`, so a third route cannot be added without content.
 */
export const SERVICE_PAGES: Record<ServicePageSlug, ServicePageContent> = {
  "agentic-system": {
    slug: "agentic-system",
    /** Buyer words (#59). */
    title: "Agentic System Integration: AI Automation for Small Business | NextSketch",
    description:
      "We map how your business runs, then build AI agents into the work you already do: email, reports, quotes and data entry. Kept running and improving every month.",
    eyebrow: SERVICE["agentic-system"].name,
    name: SERVICE["agentic-system"].name,
    /**
     * The one-line promise, owner-approved 2026-08-31 (#37) and
     * unchanged by #53. Find, build, stay: the process in one breath.
     */
    headline: "We find where agents pay off, build them in, and stay.",
    accentPhrase: "stay",
    leadLine: "AI automation for the work you already do.",
    /**
     * Problem, approach, honesty (#37), rewritten around the map (#55):
     * we map how the work runs before building anything.
     */
    intro:
      "Most teams guessing at AI buy the wrong tools and stall in pilots that never ship. We map how your work really runs first, then build agents into the exact steps where they pay off. If the map shows nothing worth building, we'll tell you.",
    strip: AGENTIC_BLOCKS.map((block) => block.name),
    need: SERVICE_NEED["agentic-system"],
    blocks: AGENTIC_BLOCKS,
    offer: {
      included: [
        "A map of how the work runs today, and where agents pay off",
        "Claude or OpenAI agents built into the tools you already use",
        "Everyday work handled: emails, reports, quotes, data entry",
        "Validated in production, on your real work",
      ],
      /**
       * The ongoing work we can pick up after the build (#77), under
       * "After the build" and above "Ongoing work is priced separately."
       * These are the four lines the agentic tier listed as "What the
       * monthly covers" (#56), word for word; they left the tier when the
       * monthly became the rate while we work, and live here now.
       */
      afterBuild: [
        "Watching what's running, so problems get caught early",
        "Fixes when your tools or data change",
        "Tuning the agents so they keep getting better",
        "Mapping the next step worth handing to an agent",
      ],
    },
  },
  product: {
    slug: "product",
    /** Buyer words (#59). The closing sentence is DRAFT (#75). */
    title: "AI Product Development: New Software With AI Built In | NextSketch",
    description:
      "New software products with AI agents built in, live in 6 to 8 weeks, or finished after someone else stalled. Then we stay on after launch.",
    eyebrow: SERVICE.product.name,
    name: SERVICE.product.name,
    /** Owner copy (#53), closing the h1 owed since #30. */
    headline: "We build products with agents inside, take them live, and stay.",
    accentPhrase: "stay",
    leadLine: "New software with AI agents built in.",
    /** "Keep a live product running" and "stay on after launch": DRAFT (#75). */
    intro:
      "Three ways in, one way of working. Start from an idea, finish a product someone else got 70% of the way, or keep a live product running. We map the business first, build it correctly, and stay on after launch.",
    strip: PRODUCT_BLOCKS.map((block) => block.name),
    /**
     * One offering now, so the hero and close preselect it too. Under
     * #30 they preselected nothing, because three services shared the
     * page and picking one would have guessed.
     */
    need: SERVICE_NEED.product,
    blocks: PRODUCT_BLOCKS,
  },
};
