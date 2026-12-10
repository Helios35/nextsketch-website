import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/arrow-icon";

/**
 * The coral underlined text link with its trailing arrow: the
 * §Interaction-vocabulary text link (docs/04-ux-spec.md; coral since
 * decision-log #47). One recipe, two hosts:
 *
 * - `ServiceCta`, the home Services cards' link that opens the call
 *   form (a client component, the modal's mailto seam);
 * - `ArrowLink`, below: a plain link to a page, for the step pages'
 *   "See them working", "See Step 2", "See Step 3" and "See pricing"
 *   (decision-log #88, V4 unit 05).
 *
 * The recipe was `ServiceCta`'s alone until unit 05 extracted it here,
 * so the two read the same class string and the same arrow rather than
 * a copy of either. This module is server-safe, so the client
 * `ServiceCta` can import it and a server page can render `ArrowLink`
 * with no client boundary.
 *
 * `min-h-11` keeps the 44px hit area; the arrow nudges 2px on hover
 * (motion-safe) and is hidden from assistive tech, so the link's name
 * is its text alone.
 */
export const ARROW_LINK_CLASS =
  "group/cta inline-flex min-h-11 items-center gap-2 text-base font-medium text-brand underline underline-offset-4 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * The inline coral link, inside a sentence (no arrow, no hit-area
 * padding): `/pricing`'s next-step links (#85), and since V4 unit 06
 * (#90) Home's "See pricing" in What we build's intro and in the
 * questions. It was `pricing-tiers.tsx`'s own `LINK_CLASS` until #90.
 */
export const INLINE_LINK_CLASS =
  "text-brand underline underline-offset-4 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** The trailing arrow, nudged on the link's hover. */
export function LinkArrow() {
  return (
    <span className="transition-[translate] duration-150 motion-safe:group-hover/cta:translate-x-0.5">
      <ArrowIcon className="size-4" />
    </span>
  );
}

/**
 * A plain link to a page, in the text-link recipe. Root-relative `href`.
 * `label` names it to assistive tech where its text alone would not tell
 * it apart (What we do's "See Step 1: AI Strategy & Setup", #91).
 */
export function ArrowLink({
  href,
  label,
  children,
}: {
  href: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} aria-label={label} className={ARROW_LINK_CLASS}>
      {children}
      <LinkArrow />
    </a>
  );
}
