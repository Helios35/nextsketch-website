import type { Metadata } from "next";
import { Accented } from "@/components/accented";
import { GuideFeature } from "@/components/guide-feature";
import { NextStepBand, PAGE_MEASURE, PageLockup } from "@/components/inner-page";
import { MoreGuides } from "@/components/more-guides";
import { PageGlow } from "@/components/page-glow";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { GUIDES, GUIDES_PAGE } from "@/content/guide";

export const metadata: Metadata = {
  title: GUIDES_PAGE.title,
  description: GUIDES_PAGE.description,
};

/**
 * `/guides`: every free guide (decision-log **#93**, V4 unit 09), the V4
 * Guides board, copy word for word (sprint decision D4) but the search
 * title and description (builder DRAFT).
 *
 * **In board order:** the hero ("Free guides to AI and software, in
 * plain English.", coral on "plain English", and its line) → **the big
 * card**, the newest guide with its sign-up (`GuideFeature`) → **"More
 * guides"**, the rest, only once a second real guide exists (call O11,
 * `MoreGuides`) → **the close**, "Rather talk it through? Give us 20
 * minutes." with "Book a 20-minute call" (`NextStepBand`, the step
 * pages' close).
 *
 * **Guides are one list** (`GUIDES` in `src/content/guide.ts`, newest
 * first). This page shows the first in the big card and the rest in the
 * grid, so adding a guide is a content edit plus its files.
 *
 * **The inner-page look** (D16): the page's own lockup on the zero-height
 * sticky wrapper (`PageLockup`, as `/pricing` and the step pages have
 * it), the dotted page glow (#68) behind transparent bands, the content
 * on the step pages' measure, the hero's load-time `rise-in` stagger and
 * `ScrollReveal` below. Nav and footer mount here, not in the layout, so
 * the 404 keeps its own bare surface. No footage is mounted.
 *
 * **Not yet:** the header's Guides button and the menu and footer items
 * that reach this page are V4 unit 12; "Or read it here" and "Read the
 * guide" open guide pages that V4 unit 10 builds; and the pop-up still
 * shows here until V4 unit 11 keeps it off this page (it steps aside
 * while the big card's form is on screen).
 *
 * Server component; the big card brings its own client boundary, so the
 * page prerenders to static HTML. Decision #8 holds: the sign-up posts
 * to the existing `/api/qualify`.
 */
export default function Guides() {
  const [newest, ...rest] = GUIDES;

  return (
    <>
      {/* The viewport-fixed page glow (#35, #68). The bands below are
          transparent so it shows through. */}
      <PageGlow />
      <SiteNav />
      <main className="grow">
        <section aria-labelledby="guides-headline" className="relative flex w-full flex-col">
          {/* Load-bearing. See `PageLockup`: it stays the first child,
              with no padding above it. */}
          <PageLockup />
          <div className="w-full px-6 pt-32 pb-16 sm:px-8 sm:pt-40 lg:px-16 lg:pt-48 lg:pb-20">
            <div className={PAGE_MEASURE}>
              <SectionHeading
                as="h1"
                eyebrow={GUIDES_PAGE.eyebrow}
                className="motion-safe:animate-rise-in"
              >
                <span id="guides-headline">
                  <Accented text={GUIDES_PAGE.headline} phrase={GUIDES_PAGE.accentPhrase} />
                </span>
              </SectionHeading>
              <p
                className="mt-8 max-w-2xl text-base leading-relaxed text-foreground motion-safe:animate-rise-in md:text-lg"
                style={{ animationDelay: "120ms" }}
              >
                {GUIDES_PAGE.intro}
              </p>
            </div>
          </div>
        </section>
        <GuideFeature guide={newest} />
        {rest.length > 0 && <MoreGuides guides={rest} />}
        <NextStepBand
          headingId="guides-close-headline"
          eyebrow={GUIDES_PAGE.close.eyebrow}
          headline={GUIDES_PAGE.close.headline}
          accentPhrase={GUIDES_PAGE.close.accentPhrase}
          cta={GUIDES_PAGE.close.cta}
        />
      </main>
      <SiteFooter />
    </>
  );
}
