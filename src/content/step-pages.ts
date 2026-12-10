import { stepOf } from "@/content/steps";
import {
  ROUTES,
  sectionHref,
  STEP_ROUTES,
  type StepNumber,
  type StepPageContent,
} from "@/lib/types";

/**
 * The three step pages' content: decision-log **#88** (V4 unit 05). One
 * page per step at its route (call O1, `STEP_ROUTES`), all three on the
 * shared service page layout (`ServicePage`). They replace the two
 * offering pages of #30 and #53, whose content stays dormant in
 * `src/content/service-pages.ts`.
 *
 * **Owner copy, word for word (sprint decision D4).** Every rendered
 * string is the step's V4 board (`03-ai-strategy-and-setup`,
 * `04-internal-tool`, `05-agentic-systems`), except three kinds of line,
 * each marked DRAFT where it is written:
 *
 * - the search `title` and `description` of each page;
 * - **the price line** (call O2, #89): the board's first "While we
 *   work" or "While we build" line says the rate is "shown on the
 *   pricing page"; the step pages show it, so the line names the figure
 *   instead. The figure is read from `STEPS` (#79), the one place a
 *   price is written. The words around it are builder DRAFT.
 *
 * Names are read, not copied: the eyebrow is `stepCaption`, the button
 * is the step's `cta`, the first card's title is its `priceLabel`, all
 * from `STEPS`. Step 3 keeps "Build from scratch" and "Finish what
 * someone started" as its board has them (call O4).
 *
 * No em dashes in any rendered string (decision-log #19); the doc
 * blocks are exempt. Titles separate with a pipe, like `PRICING.title`.
 */

/**
 * What every step page says the same way, from the three boards. The
 * strip's label is the board's accessible name for the ribbon.
 */
export const STEP_PAGE_COPY = {
  stripLabel: "What this step covers",
  /** The mono tag on Step 1's and Step 2's example cards. */
  exampleTag: "Example",
  /** The label over Step 3's examples line. */
  examplesLabel: "Examples",
  /**
   * Home's What we do (`/#what-we-do`). V4 unit 07 adds that section;
   * until then the link opens Home at the top (#88).
   */
  seeThemWorking: { label: "See them working", href: sectionHref("what-we-do") },
  monthly: {
    eyebrow: "How the monthly works",
    intro: "No hourly billing, no meter running during meetings, no surprise invoices.",
  },
  process: {
    eyebrow: "How we work",
    /** The coral italic aside on the Map card, every page. */
    annotation: "this is the part most firms skip",
  },
  questions: {
    eyebrow: "Questions",
    headline: "Common questions.",
    accentPhrase: "questions",
  },
  close: {
    eyebrow: "The next step",
    /** Rule 3.1 (#81); opens the call form with no step picked (D10). */
    cta: "Book a 20-minute call",
  },
} as const;

/**
 * The price line (call O2, #89): the first line of the "While we work"
 * or "While we build" card. The board's "One monthly rate, shown on the
 * pricing page. No hourly billing." becomes the figure itself. The
 * figure is `STEPS`'; the words around it are builder DRAFT.
 */
function priceLine(step: StepNumber): string {
  return `One monthly rate: ${stepOf(step).price} a month. No hourly billing.`;
}

/** The three pages, keyed by step. Total over `StepNumber`. */
export const STEP_PAGES: Record<StepNumber, StepPageContent> = {
  1: {
    step: 1,
    /** DRAFT. */
    title: "AI Strategy & Setup: Your AI Plan and Claude for Your Team | NextSketch",
    /** DRAFT. */
    description:
      "We map how your work runs, rank where AI saves the most time, set up Claude for your team, and put a few simple automations to work. One monthly rate while we work.",
    strip: [
      "A map of your work",
      "Your AI plan",
      "Claude for your team",
      "Intake triage",
      "Marketing automation",
      "Weekly reporting",
    ],
    headline: "Know where AI pays off, and get your team using it every day.",
    accentPhrase: "every day",
    leadLine: "AI strategy and setup for your business.",
    intro:
      "Most teams have tried AI and stalled. We map how your work really runs, rank where AI saves the most time, and set up Claude for your team. Then we teach your team to use it on real work and put a few simple automations to work. If the map shows nothing worth doing, we'll tell you.",
    covers: {
      eyebrow: "What we set up",
      headline: "Three places most teams start.",
      accentPhrase: "start",
      intro: "Your map decides what comes first. These are the most common.",
      cards: [
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Intake triage",
          description:
            "Every morning, new inquiries get sorted, routine replies get drafted, and the few that need a person get flagged.",
        },
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Marketing automation",
          description:
            "New listings and news turn into posts and emails, scheduled for you to approve. Replies go straight to intake triage.",
        },
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Weekly reporting",
          description:
            "The numbers from your tools land in one report every Monday, without anyone building it by hand.",
        },
      ],
      columns: 3,
      seeThemWorking: true,
    },
    monthly: {
      headline: "One monthly rate while we work, then it stops.",
      accentPhrase: "then it stops",
      during: [
        priceLine(1),
        "Two months minimum. Step 1 is planned for about three.",
        "We work with your team each week, on the work they already do.",
      ],
      afterLabel: "After Step 1",
      after: [
        "You keep the map, the plan and the setup.",
        "Your automations keep running, and your team knows how to use them.",
        "Ready for more? Step 2 builds software you own.",
      ],
      link: { label: "See Step 2", href: STEP_ROUTES[2] },
    },
    process: {
      headline: "Map. Plan. Set up. Automate.",
      accentPhrase: "Automate.",
      phases: [
        {
          name: "Map",
          description:
            "A map of how the work runs today. Every step your team repeats by hand gets marked. You see where the time goes, and you keep the map.",
        },
        {
          name: "Plan",
          description:
            "Your AI plan, ranked by time saved: what to hand to AI first, what to leave alone, and what each step takes.",
        },
        {
          name: "Set up",
          description:
            "Claude set up for your business, connected to the tools where it helps, and taught on the work your team already does.",
        },
        {
          name: "Automate",
          description:
            "Simple automations that run on their own. Work like the morning intake sort or the weekly report runs on a schedule, and a person checks what it did.",
        },
      ],
    },
    questions: [
      {
        question: "Do we need to be technical?",
        answer: "No. We set everything up and teach your team on the work they already do.",
      },
      {
        question: "Which AI will my team use?",
        answer: "Claude, set up for your business. We connect it to the tools where it helps.",
      },
      {
        question: "Can you run our marketing too?",
        answer:
          "Yes. We can set up and run your ads, posts, emails and lead forms alongside this step, so new leads land in the systems we set up. Marketing is priced separately, once we see what you need.",
      },
      {
        question: "What does two months minimum mean?",
        answer:
          "Step 1 bills monthly while we work, for at least two months. Most teams finish in about three. When the work is done, the monthly stops.",
      },
    ],
    close: {
      headline: "Not sure where AI fits? Give us 20 minutes.",
      accentPhrase: "20 minutes",
    },
  },
  2: {
    step: 2,
    /** DRAFT. */
    title: "Internal Tool: Software You Own, Built for Your Business | NextSketch",
    /** DRAFT. */
    description:
      "Your own software, planned around your process and built for your whole team: client portals, case and deal management, staff hubs and live dashboards. You own the code, the accounts and your data.",
    strip: [
      "Mapped to your process",
      "Built front to back",
      "Your own web address",
      "Connected to your tools",
      "Your whole team on it",
      "Yours to keep",
    ],
    headline: "Software you'd normally rent, built for your business, and it's yours.",
    accentPhrase: "yours",
    leadLine: "A complete product, planned around your process and built for your whole team.",
    intro:
      "Off-the-shelf software makes your team work its way, and charges you for every person who uses it. We map how your business really runs, then design and build the product around it, from the screens your team sees to the system behind them. It runs in the cloud at its own web address, connects to the tools you already use, and your whole team can log in from anywhere. You own the code, the accounts and your data.",
    who: {
      eyebrow: "Who it's for",
      headline: "Running a smaller firm or brokerage?",
      accentPhrase: "smaller",
      body: "Big firms and brokerages build their own platforms, and their people get to use them. Smaller teams rent whatever's on the shelf and work around it. We build you the same level of tool, made around how your team works. You own it, and you compete with the big names in your field.",
    },
    covers: {
      eyebrow: "What it can be",
      headline: "Software your business runs on.",
      accentPhrase: "runs on",
      intro: "A few of the products we build. Yours is planned from the map of how your team works.",
      cards: [
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Client portal",
          description:
            "Clients sign in to see where their case or deal stands, upload documents and message your team. One secure place instead of long email chains.",
        },
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Case and deal management",
          description:
            "Every case or deal from first call to close: deadlines, documents, tasks and who owns what, in one system your team runs on.",
        },
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Staff hub",
          description:
            "Schedules, showings and consults, requests and team documents behind one login, connected to your calendar and email.",
        },
        {
          tag: STEP_PAGE_COPY.exampleTag,
          name: "Live dashboard",
          description:
            "Your numbers pulled from accounting, your CRM and your case or listing tools, always current, with no spreadsheet to rebuild.",
        },
      ],
      columns: 2,
      seeThemWorking: false,
    },
    monthly: {
      headline: "One monthly rate while we build, then it's yours.",
      accentPhrase: "then it's yours",
      during: [
        priceLine(2),
        "Two months minimum.",
        "You see the product working on your real work as it comes together.",
      ],
      afterLabel: "After the build",
      after: [
        "The monthly stops when the build is done.",
        "We stay to support it: updates, fixes and new features as you grow, priced when they come up.",
        "Want agents inside it later? That's Step 3.",
      ],
      link: { label: "See Step 3", href: STEP_ROUTES[3] },
    },
    process: {
      headline: "Map. Build. Launch. Own it.",
      accentPhrase: "Own it.",
      phases: [
        {
          name: "Map",
          description:
            "Your process, mapped first. We map how work really moves through your business, so the product fits your team instead of the other way around.",
        },
        {
          name: "Build",
          description:
            "A complete product, built front to back: the screens your team uses, the system and data behind them, and connections to the tools and services you already use.",
        },
        {
          name: "Launch",
          description:
            "Live in the cloud, at its own address. Your whole team logs in from the office, home or the road.",
        },
        {
          name: "Own it",
          description:
            "Yours to keep, with no per-person fees. When the build is done, the code, data, accounts and hosting are in your name. Add people without adding a monthly fee for each one.",
        },
      ],
    },
    questions: [
      {
        question: "How is this different from the software we pay for now?",
        answer:
          "Subscription software is built for everyone, so your team bends to fit it, and the bill grows with every person you add. This is built for how your business works, and you own it.",
      },
      {
        question: "Can it work with the tools we already use?",
        answer:
          "Usually, yes. It can connect to tools like your calendar, email, accounting, CRM or case software. The map shows which ones it needs, and we plan those connections before we build.",
      },
      {
        question: "What does two months minimum mean?",
        answer:
          "Step 2 bills monthly while we build, for at least two months. When the build is done, the monthly stops and what we built is yours.",
      },
    ],
    close: {
      headline: "Ready to plan your tool? Let's see if we're the right fit.",
      accentPhrase: "right fit",
    },
  },
  3: {
    step: 3,
    /** DRAFT. */
    title: "Agentic Systems: AI Agents Built Into Your Work | NextSketch",
    /** DRAFT. */
    description:
      "We map how your work runs, then build AI agents into your tools, your internal tool or a new product, and stay through launch. Build from scratch, or finish what someone started.",
    strip: [
      "A mapped scope",
      "Agents in your tools",
      "Quotes and proposals",
      "Document and data entry",
      "Build from scratch",
      "Finish what someone started",
    ],
    headline: "We find where agents pay off, build them in, and stay.",
    accentPhrase: "stay",
    leadLine: "AI agents built into your tools, your internal tool, or a new product.",
    intro:
      "Most teams guessing at AI buy the wrong tools and stall in pilots that never ship. We map how your work really runs first, then build agents into the exact steps where they pay off. If the map shows nothing worth building, we'll tell you.",
    covers: {
      eyebrow: "Three ways in",
      headline: "Agents in your tools, your own tool, or a new product.",
      accentPhrase: "new product",
      intro:
        "Every build starts with a process map. It shows where agents save real time, and where they would just add noise.",
      cards: [
        {
          tag: "In your tools",
          name: "In the tools you already use",
          description:
            "Agents that read and update your CRM, calendar, files and accounting, not just the text they write.",
          examples: "Quotes and proposals, document and data entry, CRM updates",
        },
        {
          tag: "In your own tool",
          name: "In your internal tool",
          description:
            "Your own software with always-on agents inside, working even when nobody is at a desk.",
          examples: "Your own dashboard, 24/7 agents, phone and chat",
        },
        {
          tag: "In a new product",
          name: "In a new product",
          description:
            "Software your team and your clients use, built from scratch or finished after someone else stalled.",
          examples: "Build from scratch, or finish what someone started",
        },
      ],
      columns: 3,
      seeThemWorking: true,
    },
    monthly: {
      headline: "One monthly rate while we build, then it's yours.",
      accentPhrase: "then it's yours",
      during: [
        priceLine(3),
        "Two months minimum.",
        "You know exactly what the monthly buys before we start.",
      ],
      afterLabel: "After the build",
      after: [
        "You own what we built.",
        "Ongoing work, like fixes and improvements, is priced when it comes up.",
        "We stay through launch and the weeks after it.",
      ],
      link: { label: "See pricing", href: ROUTES.pricing },
    },
    process: {
      headline: "Map. Build. Validate. Optimize.",
      accentPhrase: "Optimize.",
      phases: [
        {
          name: "Map",
          description:
            "We map how the work really runs and mark every step someone repeats by hand. Then you sign off on a scope: where agents go, and where they don't.",
        },
        {
          name: "Build",
          description:
            "We build custom agents and agentic systems around your process, with an AI-accelerated workflow. They keep working when nobody is at a desk.",
        },
        {
          name: "Validate",
          description:
            "We check it on your real work, then go live. In production, not a demo, with a person approving what matters.",
        },
        {
          name: "Optimize",
          description:
            "We stay. Every month we watch what's running, fix what breaks when your tools change, and tune the agents so they keep getting better.",
        },
      ],
    },
    questions: [
      {
        question: "Do we need Step 1 or Step 2 first?",
        answer:
          "No. You can start here. Every build still starts with a process map, so the agents go where they pay off.",
      },
      {
        question: "Can you finish a product someone else started?",
        answer:
          "Yes. We assess what was built, check the direction, keep what works and get you to launch, at the same published price.",
      },
      {
        question: "Which AI do you use?",
        answer: "Claude or OpenAI, built into the tools you already use.",
      },
      {
        question: "Does our client data go to an outside AI?",
        answer:
          "Only if you want it to. You own your data, and we can set your agents up to run on your own systems, so client data never leaves them.",
      },
      {
        question: "What does two months minimum mean?",
        answer:
          "Step 3 bills monthly while we build, for at least two months. When the build is done, the monthly stops and what we built is yours.",
      },
    ],
    close: {
      headline: "Ready to build? Let's figure out if we're the right fit.",
      accentPhrase: "right fit",
    },
  },
};
