import { ROUTES, type FaqItem } from "@/lib/types";

/**
 * Home's questions (#faq): decision-log **#90** (V4 unit 06). The V4
 * Home board's seven questions and answers, word for word (D4), except
 * "How long does it take?", whose answer is call O5's (the board said
 * "Step 1 is planned for about three months. A new product is live in 6
 * to 8 weeks. We give you a timeline once the map is done."). Rendered
 * by the shared questions pattern (`FaqSection`, #87) at `#faq`, index
 * (05). "How much does it cost?" ends on the board's "See pricing" link.
 */
export const HOME_QUESTIONS = {
  index: "05",
  eyebrow: "Questions",
  headline: "Common questions.",
  /** The coral payoff word, matched against `headline` verbatim. */
  accentPhrase: "questions",
  items: [
    {
      question: "What does NextSketch do?",
      answer:
        "We map how your business runs, then take repeat work off your team. Depending on the step, that means AI set up and taught to your team, software you own, or AI agents built into your tools.",
    },
    {
      question: "Where should we start?",
      answer:
        "Most clients start with Step 1: a map of how your work runs, an AI plan ranked by time saved, and your team using Claude every day. You can also start at Step 2 or Step 3.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Each step has a published monthly price, with a two-month minimum. No hourly billing and no surprise invoices.",
      link: { label: "See pricing", href: ROUTES.pricing },
    },
    {
      question: "Do we need AI to work with you?",
      answer:
        "No. Step 2 builds software you own, made around how your team works, with no AI needed.",
    },
    {
      question: "How long does it take?",
      /** Call O5. */
      answer:
        "Step 1 runs about three months. Steps 2 and 3 run two months or more, set by the map. You get a timeline once the map is done.",
    },
    {
      question: "Which AI tools do you use?",
      answer: "Mostly Claude, and OpenAI where it fits, inside the tools you already use.",
    },
    {
      question: "What happens after launch?",
      answer:
        "We stay. We watch what's running, fix what breaks and keep improving it. Ongoing work is priced separately.",
    },
  ] as const satisfies readonly FaqItem[],
} as const;

/**
 * DORMANT (#87, #90): the old six Messaging Kit Q&As. Home's questions
 * are `HOME_QUESTIONS` above since V4 unit 06.
 *
 * The six Q&As verbatim from Messaging Kit §05 (PRD F9).
 */
export const FAQ_ITEMS = [
  {
    question: "How is this different from any other dev shop?",
    answer:
      "Most dev shops build what you ask for without questioning whether it's the right thing to build. We validate first, build second. And we don't hand off — we stay with you after launch.",
  },
  {
    question: "Do you only build AI/agent products?",
    answer:
      "No. We build whatever the problem requires — traditional software, agentic systems, or a combination. We don't default to agents. We default to what works.",
  },
  {
    question: "What if we've already started building?",
    answer:
      "We handle rescues. We assess what's been built, validate the direction, and either get you to the finish line or help you make the call to restart.",
  },
  {
    question: "What does the ongoing partnership actually look like?",
    answer:
      "Retainer-based. We stay involved with the product — managing, iterating, and building what comes next. Scoped case-by-case based on what the product needs.",
  },
  {
    question: "Do you work with non-technical founders?",
    answer:
      "Yes. You don't need to understand how to build it. You need to understand the problem you're solving. We handle everything else.",
  },
  {
    question: "How do you price it?",
    answer:
      "Strategy and build are scoped upfront with defined deliverables. Ongoing partnership is retainer-based, scoped to what the product needs. No surprise invoices.",
  },
] as const satisfies readonly FaqItem[];
