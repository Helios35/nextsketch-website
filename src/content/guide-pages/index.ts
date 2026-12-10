import { GROWING_YOUR_AI_TEXT } from "./small-business-guide-to-growing-your-ai";
import { KEEPING_AI_IN_CHECK_TEXT } from "./small-business-guide-to-keeping-ai-in-check";
import { SMALL_BUSINESS_GUIDE_TEXT } from "./small-business-guide-to-ai";
import type { GuideText } from "./types";

export type { GuideBlock, GuideDiagram, GuideText, Rich } from "./types";
export { GUIDE_PAGE } from "./copy";

/**
 * **Each guide's page text, by its slug** (decision-log #95, V4 unit 10).
 * The guide list itself, the files and the card copy stay in
 * `src/content/guide.ts` (`GUIDES`); this holds what only a guide's own
 * page shows. **Adding a guide's page** is a file beside these, from its
 * PDF, and one line here; `/guides/[slug]` builds a page for every guide
 * in `GUIDES` and fails the build for one with no text here.
 */
const GUIDE_TEXTS: Readonly<Record<string, GuideText>> = {
  "small-business-guide-to-keeping-ai-in-check": KEEPING_AI_IN_CHECK_TEXT,
  "small-business-guide-to-growing-your-ai": GROWING_YOUR_AI_TEXT,
  "small-business-guide-to-ai": SMALL_BUSINESS_GUIDE_TEXT,
};

/** A guide's page text by its slug; `undefined` for a slug with none. */
export function guideText(slug: string): GuideText | undefined {
  return GUIDE_TEXTS[slug];
}
