/**
 * The free guides. Since decision-log #93 (V4 unit 09) this file holds
 * the guide list (`GUIDES`, newest first) and the Guides page's copy
 * (`GUIDES_PAGE`) beside the pop-up's.
 *
 * The free guide card (decision-log #76): a toast that offers a guide
 * for a name and an email, after a scroll. Since #96 (V4 unit 11) it
 * offers **the newest guide** (`POPUP_GUIDE`), comes back every visit
 * until the visitor signs up, shrinks to a corner strip when closed, and
 * stays off `/pricing`, `/guides` and the guide pages.
 *
 * Owner copy (the free guide brief, Part B, Nate 2026-11-12), word for
 * word, apart from what the newest guide changes (#96): the heading is
 * the guide's title and the line under it is the guide's line and read
 * time (`guideOfferBody`), which for The Small Business Guide to AI is
 * Part B's line exactly. The failure line is split around the address
 * only so the address can be the escape-hatch link; rendered, it reads
 * exactly as Part B wrote it. The guide email's copy lives with the
 * other emails in `email.ts`.
 *
 * No dependencies on purpose: `next.config.ts` imports the asset paths
 * from here for the PDF's download name, so this file stays a leaf.
 */
export const GUIDE_OFFER = {
  /** The card's label, and the strip's words once it is closed (#96). */
  eyebrow: "Free guide",
  fields: {
    name: { label: "Name", maxLength: 100 },
    email: { label: "Email" },
  },
  submit: "Download the guide",
  smallPrint: "We'll email you a copy too.",
  /** The close control's accessible name (it shows only the ×). */
  close: "Close",
  success: "It's downloading now. A copy is on its way to your inbox.",
  /** "That didn't go through. Try again, or email hello@… and we'll send it over." */
  failure: {
    lead: "That didn't go through. Try again, or email",
    tail: "and we'll send it over.",
  },
} as const;

/**
 * One free guide (decision-log #93, V4 unit 09). Every field but the
 * files is what a visitor reads: the big card on `/guides` shows the
 * details line ("Free guide · {pages} pages · {readTime}"), the title,
 * the line and the bullets; a "More guides" tile shows the topic, the
 * read time, the title and the line. Defined here, not in
 * `src/lib/types.ts`, so this file stays a leaf (see above).
 */
export type Guide = {
  /** The guide page's address, `/guides/{slug}` (V4 unit 10), kebab-case. */
  readonly slug: string;
  readonly title: string;
  /** One line on what the guide helps with. */
  readonly line: string;
  readonly pages: number;
  /** As the big card's details line says it: "About a 10-minute read". */
  readonly readTime: string;
  /**
   * What a "More guides" tile names before the read time. AI guides and
   * product guides sit in one grid, so this is how a reader tells them
   * apart.
   */
  readonly topic: string;
  /** The big card's three bullets: what is inside. */
  readonly bullets: readonly string[];
  /** Public paths under `/public/guides/` (Taxonomy §7). */
  readonly pdf: string;
  readonly cover: string;
  /**
   * What the visitor's file is saved as, from any download and from the
   * email's link alike (the PDF is served with this name in its
   * Content-Disposition, `next.config.ts`).
   */
  readonly downloadName: string;
  /**
   * The guide email's pointer into this guide (#93): the line after the
   * link, saying where to start. The rest of the email is the same for
   * every guide (`LEAD_GUIDE_EMAIL`, `email.ts`).
   */
  readonly emailPointer: string;
};

/**
 * The Small Business Guide to AI (#76). The PDF is installed
 * byte-identical; the cover is the delivered image resized from 1024px
 * to 512px, nothing else changed (call O10: no newer files arrived for
 * V4). Its title, line and bullets are the V4 Guides board's, word for
 * word; `topic` is builder DRAFT (the board's tiles say only "Topic").
 * Its email pointer is the guide email's owner copy (#76, Part B),
 * moved here from `email.ts` unchanged.
 */
const SMALL_BUSINESS_GUIDE = {
  slug: "small-business-guide-to-ai",
  title: "The Small Business Guide to AI",
  line: "Where AI gives you back hours and money, in plain English.",
  pages: 13,
  readTime: "About a 10-minute read",
  /** DRAFT. */
  topic: "AI",
  bullets: [
    "What AI, automations and agents are",
    "Where they fit in your business",
    'A "map one job this week" checklist',
  ],
  pdf: "/guides/small-business-guide-to-ai.pdf",
  cover: "/guides/small-business-guide-to-ai-cover.png",
  downloadName: "The Small Business Guide to AI.pdf",
  emailPointer:
    'Start with the "map one job this week" checklist near the end. It shows you where your first agent should go.',
} as const satisfies Guide;

/**
 * The Small Business Guide to Keeping AI in Check (#93, amended: Nate's
 * second guide, 2026-12-10). The PDF is installed byte-identical. **The
 * cover is builder-cut**: no cover file was delivered, so the book was
 * cut from the PDF's own first page and set on black at 1024px, framed
 * like the Growing Your AI cover Nate supplied. The title, the line (the
 * PDF cover's), the page count, the read time and the bullets (its
 * "Inside this guide") are the guide's own words; `topic` and
 * `emailPointer` are builder DRAFT (the pointer is drawn from the
 * guide's "Try this" page, "Six questions before your first agent").
 */
const KEEPING_AI_IN_CHECK_GUIDE = {
  slug: "small-business-guide-to-keeping-ai-in-check",
  title: "The Small Business Guide to Keeping AI in Check",
  line: "How to let AI agents do real work without risking your clients, your data or your good name.",
  pages: 14,
  readTime: "About a 10-minute read",
  /** DRAFT. */
  topic: "AI",
  bullets: [
    "The eight ways an agent can go wrong, and the plain fix for each",
    "The questions to answer before your first agent",
    "How we build agents that keep you in charge",
  ],
  pdf: "/guides/small-business-guide-to-keeping-ai-in-check.pdf",
  cover: "/guides/small-business-guide-to-keeping-ai-in-check-cover.png",
  downloadName: "The Small Business Guide to Keeping AI in Check.pdf",
  /** DRAFT. */
  emailPointer:
    "Start with the six questions near the end. Answer them with whoever does the job today, before your first agent goes in.",
} as const satisfies Guide;

/**
 * The Small Business Guide to Growing Your AI (#93, amended: Nate's
 * second guide, 2026-12-10). The PDF and the cover are installed
 * byte-identical as delivered (the cover is 1024px, book on black). The
 * title, the line (the PDF cover's), the page count, the read time and
 * the bullets (its "Inside this guide") are the guide's own words;
 * `topic` and `emailPointer` are builder DRAFT (the pointer is drawn
 * from its "Try this" page, "Grade the AI you have now").
 */
const GROWING_YOUR_AI_GUIDE = {
  slug: "small-business-guide-to-growing-your-ai",
  title: "The Small Business Guide to Growing Your AI",
  line: "How to go from one helpful AI tool to AI that runs through your whole business.",
  pages: 14,
  readTime: "About a 10-minute read",
  /** DRAFT. */
  topic: "AI",
  bullets: [
    'Why AI stalls at "helpful tool"',
    "How to grow one working agent into AI that runs the business",
    "The four jobs every agent needs, and a quick way to grade yours",
  ],
  pdf: "/guides/small-business-guide-to-growing-your-ai.pdf",
  cover: "/guides/small-business-guide-to-growing-your-ai-cover.png",
  downloadName: "The Small Business Guide to Growing Your AI.pdf",
  /** DRAFT. */
  emailPointer:
    'Start with "Grade the AI you have now" near the end. It shows how far the AI you already use can go.',
} as const satisfies Guide;

/**
 * **Every guide, newest first** (#93). The Guides page's big card shows
 * the first; "More guides" shows the rest and stays hidden until there
 * is a second (call O11); the guide pages (V4 unit 10) and the pop-up
 * (V4 unit 11) read this list too. **Adding a guide is a content edit:**
 * a new entry at the top, its PDF and cover under `/public/guides/`
 * (`next.config.ts` gives every PDF here its download name and keeps it
 * out of search), and, with unit 10, its page text. The one it replaces
 * moves to the first spot in the grid by itself.
 *
 * **The order is Nate's** (2026-12-10): Keeping AI in Check takes the
 * big card; Growing Your AI, then The Small Business Guide to AI, fill
 * "More guides".
 */
export const GUIDES: readonly Guide[] = [
  KEEPING_AI_IN_CHECK_GUIDE,
  GROWING_YOUR_AI_GUIDE,
  SMALL_BUSINESS_GUIDE,
];

/**
 * A guide by its slug: what a guide sign-up names (#93). `undefined` for
 * a slug no guide has.
 */
export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

/**
 * **The pop-up's guide: the newest** (#96, V4 unit 11; until then it was
 * pinned to The Small Business Guide to AI). Its cover, title, line,
 * read time, PDF and slug (which the sign-up names, #93) all come from
 * its entry, so a new guide at the top of `GUIDES` is the pop-up's
 * offer with no other change.
 */
export const POPUP_GUIDE: Guide = GUIDES[0];

/**
 * **The guide a sign-up naming no guide is for: The Small Business Guide
 * to AI.** Every such sign-up predates #93 (a page cached from before
 * it), when the pop-up offered only this guide; so does a plain `guide`
 * in the Sheet's Asked For (#94). It was `POPUP_GUIDE` until #96 pointed
 * the pop-up at the newest guide; this keeps what those old sign-ups
 * meant.
 */
export const UNNAMED_GUIDE: Guide = SMALL_BUSINESS_GUIDE;

/**
 * The line under the pop-up's heading (#76, Part B's form): the guide's
 * line, then its read time. For The Small Business Guide to AI this is
 * Part B's line word for word ("Where AI gives you back hours and
 * money, in plain English. About a 10-minute read.").
 */
export function guideOfferBody(guide: Guide): string {
  return `${guide.line} ${guide.readTime}.`;
}

/**
 * The Guides page, `/guides` (#93, V4 unit 09). The V4 Guides board's
 * copy, word for word (sprint decision D4), except `title` and
 * `description`, which are builder DRAFT. The big card's form reuses the
 * pop-up's labels, button and small print (`GUIDE_OFFER`), which the
 * board repeats word for word.
 */
export const GUIDES_PAGE = {
  /** DRAFT. */
  title: "Free Guides to AI and Software for Small Business | NextSketch",
  /** DRAFT. */
  description:
    "Free, plain-English guides for small business owners: where AI saves time, what agents do, and how to get software built around the way you work.",
  eyebrow: "Guides",
  headline: "Free guides to AI and software, in plain English.",
  /** The headline's coral payoff phrase, matched verbatim. */
  accentPhrase: "plain English",
  intro:
    "Short, practical guides for small business owners: where AI saves time, what agents do, and how to get software built around the way you work.",
  newest: {
    label: "Newest guide",
    /** The details line's first part; the pages and read time follow. */
    kind: "Free guide",
    readHere: "Or read it here",
  },
  more: {
    eyebrow: "More guides",
    headline: "More guides to read next.",
    accentPhrase: "next",
    intro:
      "Short reads on AI, agents and getting software built, for small business owners.",
    read: "Read the guide",
  },
  close: {
    eyebrow: "The next step",
    headline: "Rather talk it through? Give us 20 minutes.",
    accentPhrase: "20 minutes",
    /** Rule 3.1 (#81); opens the call form with no step picked (D10). */
    cta: "Book a 20-minute call",
  },
} as const;

/** "Free guide · 13 pages · About a 10-minute read", as the board writes it. */
export function guideDetails(guide: Guide): string {
  return `${GUIDES_PAGE.newest.kind} · ${guide.pages} pages · ${guide.readTime}`;
}

/** "AI · About a 10-minute read": a "More guides" tile's line. */
export function guideTileDetails(guide: Guide): string {
  return `${guide.topic} · ${guide.readTime}`;
}
