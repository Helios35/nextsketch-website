/*
 * Kept apart from the guides' text (`index.ts` imports all three) so
 * the client gate can import the box's words without pulling every
 * guide into the browser's bundle.
 */
/**
 * **The guide page's own copy** (#95): the V4 guide page board's words,
 * word for word (sprint decision D4), the same on every guide's page.
 * The close and "Read the guide" are the Guides page's (`GUIDES_PAGE`),
 * which the board repeats.
 */
export const GUIDE_PAGE = {
  /** The hero's label: the link back, then the kind. */
  back: "Guides",
  kind: "Free guide",
  /** The meta line's first part; the read time and pages follow. */
  byline: "A Next Sketch guide",
  /** The name and email box after the open part (D18). */
  box: {
    eyebrow: "Free to read",
    heading: "Read the rest of the guide",
    body: "Add your name and email and the full guide opens right here. We'll email you a PDF copy too.",
    submit: "Keep reading",
    smallPrint: "You only do this once. After that, every guide on the site stays open for you.",
  },
  /** The PDF, at the end of the guide. */
  keep: {
    eyebrow: "Keep a copy",
    heading: "Download the whole guide",
    /** "The full guide as a PDF, 13 pages, yours to keep." */
    body: (pages: number) => `The full guide as a PDF, ${pages} pages, yours to keep.`,
    download: "Download the PDF",
  },
  /** "What to read next": the other guides. */
  next: {
    eyebrow: "More guides",
    headline: "What to read next.",
    accentPhrase: "next",
    intro: "More short reads on AI and the software your team runs on.",
    all: "See all guides",
  },
  /** The FIX line's label inside a risk card (the PDF's own word). */
  fix: "Fix",
} as const;
