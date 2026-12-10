import { stepLabel, stepOf } from "@/content/steps";
import type { StepNumber } from "@/lib/types";

/**
 * (01) What we do on Home (`#what-we-do`): decision-log **#91** (V4 unit
 * 07). Six jobs NextSketch takes off a team's plate, each tied to the
 * step that does it and drawn as its diagram. **The V4 Home board's
 * copy, word for word** (sprint decision D4): the heading, the intro,
 * the six names and lines. The step captions and links are read from
 * `STEPS` (#79), so a job names its step as every other surface does.
 *
 * The diagrams' own words live in `src/content/diagrams.ts`; which
 * diagram draws which job is `what-we-do-section.tsx`'s map, keyed by
 * `id`.
 *
 * Decision-log #19 (no em dashes) binds every string here.
 */
export const WHAT_WE_DO = {
  index: "01",
  eyebrow: "What we do",
  headline: "What we take off your team's plate.",
  /** The coral payoff word, matched against `headline` verbatim. */
  accentPhrase: "plate",
  intro:
    "Real work we set up and build for law firms and real estate teams. Pick one to see it, and the step that does it.",
  /** The list's accessible name (the board's). */
  listLabel: "What we do",
  items: [
    {
      id: "intake-triage",
      name: "Intake triage",
      words:
        "Every morning, an automation sorts what came in, drafts the routine replies, and flags the few that need a person.",
      step: 1,
    },
    {
      id: "marketing-automation",
      name: "Marketing automation",
      words:
        "A new listing becomes posts, a buyer email and an open house invite, ready to approve. Replies go to intake triage.",
      step: 1,
    },
    {
      id: "weekly-reporting",
      name: "Weekly reporting",
      words:
        "Every Monday, the week's numbers come out of your tools and land in one report, without anyone building it.",
      step: 1,
    },
    {
      id: "quotes-and-proposals",
      name: "Quotes and proposals",
      words:
        "An agent reads each request, drafts the quote or engagement letter from your fees, and sends it to the right person.",
      step: 3,
    },
    {
      id: "document-and-data-entry",
      name: "Document and data entry",
      words:
        "An agent reads contracts, forms and PDFs and puts every detail where it belongs. Nothing gets retyped.",
      step: 3,
    },
    {
      id: "product-support",
      name: "Product support",
      words:
        "After launch, we watch what's running, fix what breaks, and keep making it faster and better.",
      step: 3,
    },
  ],
} as const satisfies {
  items: readonly { id: string; name: string; words: string; step: StepNumber }[];
} & Record<string, unknown>;

export type WhatWeDoId = (typeof WHAT_WE_DO.items)[number]["id"];

/** "See Step 1", the link beside a job's step (the board's words). */
export function seeStepLabel(step: StepNumber): string {
  return `See ${stepLabel(step)}`;
}

/**
 * The link's accessible name, "See Step 1: AI Strategy & Setup" (the
 * board's), so six links that read "See Step 1" or "See Step 3" are told
 * apart out of context.
 */
export function seeStepName(step: StepNumber): string {
  return `${seeStepLabel(step)}: ${stepOf(step).name}`;
}
