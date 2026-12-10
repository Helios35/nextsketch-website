import { Accented } from "@/components/accented";
import { BrandWordmark } from "@/components/brand-wordmark";
import { ModalTrigger } from "@/components/modal-trigger";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { NAV } from "@/content/copy";

/**
 * The pieces every inner page shares (sprint decision D16: the inner-page
 * look `/pricing` has). Until the Guides page (decision-log #93, V4 unit
 * 09) they lived as copies inside `/pricing` and `service-page.tsx`;
 * they moved here unchanged so a third page could use them without a
 * third copy. Both older pages render byte-identical HTML with them.
 */

/**
 * Content measure for the inner pages (owner direction, 2026-08-30, for
 * the service routes; the step pages and the Guides page use it).
 *
 * The bands stay full-width and keep the binding gutter ladder
 * (`px-6 → sm:px-8 → lg:px-16`, §Layout); this centres their **content**
 * so every row stops at the same edge. `max-w-6xl` is the value
 * `<Container>` already uses, so no new measure is invented. It sits on
 * an inner wrapper rather than on the band itself because
 * `box-sizing: border-box` would otherwise subtract the gutters from the
 * measure and shrink the content at `lg:` by 128px.
 *
 * **The page lockup is deliberately outside it.** It has to stay on the
 * viewport gutter, because the nav bar's wordmark is there and the two
 * must land in the same place across the 80px handoff.
 */
export const PAGE_MEASURE = "mx-auto w-full max-w-6xl";

/**
 * **The inner page's own lockup** (Unit 22): a page with no hero video
 * renders its above-the-fold wordmark itself, because `site-nav.tsx`
 * renders an empty slot until 80px of scroll so the two never double up.
 *
 * The zero-height `sticky top-0` wrapper is **load-bearing and must not
 * be simplified**: `h-0` keeps it out of the flow so the lockup still
 * paints at the hero's exact 24px offset, and `sticky` pins it for the
 * intro band's full height. A plain `absolute` copy scrolls out at 52px
 * while the nav's does not arrive until 80px, leaving a 28px window with
 * no logo anywhere on screen. Pure CSS, so no-JS behaves the same. It
 * must stay **the first child of the page's first section, with no top
 * padding above it**; the padding lives on the content block, or the
 * lockup starts 128px low.
 *
 * **It is a link** to `NAV.home` (`/#top`), reachable because the fixed
 * bar is `pointer-events-none` except on its own controls (#26). The
 * gutter padding sits on the anchor, not the `<header>`, so the lockup
 * keeps that 24px offset while the hit area (76px tall) clears the
 * binding 44px minimum.
 */
export function PageLockup() {
  return (
    <div className="sticky top-0 z-10 h-0">
      <header>
        <a
          href={NAV.home}
          className="pointer-events-auto inline-flex px-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-8 lg:px-16"
        >
          <BrandWordmark className="h-7 w-auto" />
        </a>
      </header>
    </div>
  );
}

/**
 * **The inner pages' close**: the mono eyebrow ("The next step"), a
 * Playfair `<h2>` with its coral payoff phrase, and "Book a 20-minute
 * call", which opens the call form with no step picked (D10), with
 * nothing beside it. The step pages' close (#88), moved here for the
 * Guides page (#93), which the V4 Guides board closes the same way. The
 * copy comes from each page's content file.
 */
export function NextStepBand({
  headingId,
  eyebrow,
  headline,
  accentPhrase,
  cta,
}: {
  headingId: string;
  eyebrow: string;
  headline: string;
  accentPhrase: string;
  cta: string;
}) {
  return (
    <section
      aria-labelledby={headingId}
      className="w-full px-6 pb-28 sm:px-8 sm:pb-32 lg:px-16 lg:pb-44"
    >
      <div className={PAGE_MEASURE}>
        <ScrollReveal>
          <SectionHeading as="h2" eyebrow={eyebrow} className="max-w-3xl">
            <span id={headingId}>
              <Accented text={headline} phrase={accentPhrase} />
            </span>
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal delay={120} className="mt-10">
          <ModalTrigger variant="inverse" arrow>
            {cta}
          </ModalTrigger>
        </ScrollReveal>
      </div>
    </section>
  );
}
