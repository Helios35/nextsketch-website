import type { Step, StepNumber } from "@/lib/types";

/**
 * The three steps: decision-log **#79** (V4 unit 01, 2026-12-09). V4
 * sells three steps, in order, in place of the two offerings of #53.
 * Every surface that shows a step reads it from here, so the names,
 * prices, terms and buttons cannot drift apart. Names and types per
 * docs/06-taxonomy.md §1; the colour marks per §5 (#80); the buttons are
 * Rule 3.1's (#81).
 *
 * **Owner copy, word for word (D4).** Every string below is from the V4
 * boards: `name`, `price`, `priceLabel`, `term`, `cta` and `pricing`
 * from the Pricing board, `home` from Home's "What we build" cards. The
 * two boards give each step a different one line and a different "next"
 * line, so both are kept, each under the board it comes from.
 *
 * **Prices live here and nowhere else.** `PRICES` in
 * `src/content/services.ts` (the old offerings' figures, read by
 * `/pricing` until unit 04 replaces its tiers) reads them from this
 * file, so no price is written twice. The marketing rate is internal
 * and never appears on the site: marketing lives inside Step 1 and is
 * priced separately, with no figure. $2,998 is Step 2's price and only
 * Step 2's.
 *
 * #77's terms stand for all three: one monthly rate while we work, two
 * months minimum, nothing paid upfront, the client owns what we built,
 * and ongoing work is priced separately with no figure.
 *
 * The call form (#82), `/pricing` (#85), the step pages (#88) and Home's
 * What we build cards (#90) read them. `home` is the Home board's card,
 * line for line: `line`, `tag`, `covers` and `next`.
 *
 * Decision-log #19 (no em dashes) binds every string here; the doc
 * blocks are exempt.
 */
export const STEPS = [
  {
    number: 1,
    name: "AI Strategy & Setup",
    mark: "step-1",
    price: "$1,198",
    priceLabel: "While we work",
    term: "Two months minimum. Planned for about three.",
    cta: "Start with Step 1",
    home: {
      line: "Where AI fits, and your team using it",
      tag: "Most clients start here",
      covers:
        "We learn how your business runs, build your AI plan, and get your team using Claude, with a few simple automations running on their own.",
      next: "Next: software of your own, in Step 2.",
    },
    pricing: {
      line: "Where most clients start.",
      next: { lead: "Ready for more? ", step: 2, tail: " builds software you own." },
    },
  },
  {
    number: 2,
    name: "Internal Tool",
    mark: "step-2",
    price: "$2,998",
    priceLabel: "While we build",
    term: "Two months minimum.",
    cta: "Plan your tool",
    home: {
      line: "Software you own, built around how you work",
      tag: "Software you own",
      covers:
        "A staff portal, job tracker or dashboard built around your process. You own the code and your data, with no per-seat licenses.",
      next: "Next: agents inside it, in Step 3.",
    },
    pricing: {
      line: "Software you own. No AI.",
      next: { lead: "Want agents inside it later? That's ", step: 3, tail: "." },
    },
  },
  {
    number: 3,
    name: "Agentic Systems",
    mark: "step-3",
    price: "$9,998",
    priceLabel: "While we build",
    term: "Two months minimum.",
    cta: "Scope your system",
    home: {
      line: "AI agents doing real work",
      tag: "AI agents",
      covers:
        "AI agents built into your tools, your internal tool, or a new product. Running in production, not a demo.",
      next: "Every build starts with a process map.",
    },
    pricing: {
      line: "AI agents doing real work.",
    },
  },
] as const satisfies readonly Step[];

/** One step by its number. */
export function stepOf(step: StepNumber): Step {
  return STEPS[step - 1];
}

/** "Step 1": a step's number as the boards write it. */
export function stepLabel(step: StepNumber): string {
  return `Step ${step}`;
}

/**
 * "Step 1 · AI Strategy & Setup": the caption the boards put on a step
 * (What we do, the step pages' eyebrows, the form's options), the
 * number and the name with a middle dot between them.
 */
export function stepCaption(step: StepNumber): string {
  return `${stepLabel(step)} · ${stepOf(step).name}`;
}
