/**
 * The free guides. Since decision-log #93 (V4 unit 09) this file holds
 * the guide list (`GUIDES`, newest first) and the Guides page's copy
 * (`GUIDES_PAGE`) beside the pop-up's.
 *
 * The free guide card (decision-log #76): a toast that offers "The
 * Small Business Guide to AI" for a name and an email, after a scroll,
 * on every page but `/pricing`, once per visitor.
 *
 * Owner copy (the free guide brief, Part B, Nate 2026-11-12), word for
 * word. The failure line is split around the address only so the
 * address can be the escape-hatch link; rendered, it reads exactly as
 * Part B wrote it. The guide email's copy lives with the other emails
 * in `email.ts`.
 *
 * No dependencies on purpose: `next.config.ts` imports the asset paths
 * from here for the PDF's download name, so this file stays a leaf.
 */
export const GUIDE_OFFER = {
  eyebrow: "Free guide",
  heading: "The Small Business Guide to AI",
  body: "Where AI gives you back hours and money, in plain English. About a 10-minute read.",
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
};

/**
 * The Small Business Guide to AI (#76). The PDF is installed
 * byte-identical; the cover is the delivered image resized from 1024px
 * to 512px, nothing else changed (call O10: no newer files arrived for
 * V4). Its title, line and bullets are the V4 Guides board's, word for
 * word; `topic` is builder DRAFT (the board's tiles say only "Topic").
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
 */
export const GUIDES: readonly Guide[] = [SMALL_BUSINESS_GUIDE];

/**
 * The pop-up's guide (#76): the same files as the guide above, read
 * from its entry so no path is written twice. It stays pinned to this
 * guide, whose title the pop-up's copy names, until V4 unit 11 points
 * the pop-up at the newest guide.
 */
export const GUIDE_ASSETS = {
  pdf: SMALL_BUSINESS_GUIDE.pdf,
  cover: SMALL_BUSINESS_GUIDE.cover,
  downloadName: SMALL_BUSINESS_GUIDE.downloadName,
} as const;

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
