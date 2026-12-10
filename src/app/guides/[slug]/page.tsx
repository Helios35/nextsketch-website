import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accented } from "@/components/accented";
import { GuideArticle } from "@/components/guide-article";
import { NextStepBand, PAGE_MEASURE, PageLockup } from "@/components/inner-page";
import { MoreGuides } from "@/components/more-guides";
import { PageGlow } from "@/components/page-glow";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { GUIDES, GUIDES_PAGE, guideBySlug, type Guide } from "@/content/guide";
import { GUIDE_PAGE, guideText, type GuideText } from "@/content/guide-pages";
import { ROUTES } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

/**
 * One page per guide in `GUIDES`, prerendered at build; any other slug
 * is a 404 (`dynamicParams = false`).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

/** The guide and its page text. A guide with no text fails the build. */
function load(slug: string): { guide: Guide; text: GuideText } {
  const guide = guideBySlug(slug);
  if (guide === undefined) notFound();
  const text = guideText(slug);
  if (text === undefined) {
    throw new Error(`The guide "${slug}" has no page text in src/content/guide-pages.`);
  }
  return { guide, text };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { text } = load((await params).slug);
  return { title: text.searchTitle, description: text.searchDescription };
}

/**
 * `/guides/[slug]`: **a guide's own page** (decision-log #95, V4 unit
 * 10), read like a blog post, as the V4 guide page boards draw it
 * (`07-guide-page`, and `07b` once open). Its words are its PDF's, word
 * for word (Nate, Dec 10); the page's own words are the board's (D4).
 *
 * **In board order:** the hero ("Guides" back to `/guides`, "Free
 * guide", the title with its coral subject, the PDF's line, "A Next
 * Sketch guide · About a 10-minute read · 13 pages") → **the guide**
 * (`GuideArticle`: the open part, then the rest behind the name and
 * email box, then the PDF) → **"What to read next"**, the other guides
 * (`MoreGuides` with the board's heading, no covers, "See all guides";
 * call O11 is met, with three real guides) → **the close**, the Guides
 * page's (`NextStepBand`).
 *
 * **The inner-page look** (D16): the page's own lockup, the dotted page
 * glow (#68), the step pages' measure, the hero's `rise-in`. Nav and
 * footer mount here, as on `/guides`.
 *
 * **Search engines** receive the whole guide in the HTML (D13); the box
 * hides the rest from people only. Each guide's search title and
 * description are builder DRAFT. The PDF itself stays out of search
 * (`X-Robots-Tag: noindex`, `next.config.ts`).
 *
 * **Not yet:** the pop-up can still appear here until V4 unit 11 keeps
 * it off guide pages (it steps aside while the box's form is on screen).
 */
export default async function GuidePage({ params }: Props) {
  const { guide, text } = load((await params).slug);
  const others = GUIDES.filter((other) => other.slug !== guide.slug);

  return (
    <>
      <PageGlow />
      <SiteNav />
      <main className="grow">
        <section aria-labelledby="guide-headline" className="relative flex w-full flex-col">
          {/* Load-bearing. See `PageLockup`: it stays the first child,
              with no padding above it. */}
          <PageLockup />
          <div className="w-full px-6 pt-32 pb-16 sm:px-8 sm:pt-40 lg:px-16 lg:pt-48 lg:pb-20">
            <div className={PAGE_MEASURE}>
              <div className="motion-safe:animate-rise-in">
                <p className="mb-4 flex items-baseline gap-3 font-mono text-[0.7rem] tracking-[0.14em] uppercase">
                  <a
                    href={ROUTES.guides}
                    className="-my-1.5 inline-block py-1.5 text-muted-foreground underline underline-offset-4 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {GUIDE_PAGE.back}
                  </a>
                  <span className="text-muted-foreground">{GUIDE_PAGE.kind}</span>
                </p>
                <SectionHeading as="h1">
                  <span id="guide-headline">
                    <Accented text={guide.title} phrase={text.accentPhrase} />
                  </span>
                </SectionHeading>
              </div>
              <p
                className="mt-8 max-w-2xl text-base leading-relaxed text-foreground motion-safe:animate-rise-in md:text-lg"
                style={{ animationDelay: "120ms" }}
              >
                {text.subtitle}
              </p>
              <p className="mt-6 font-mono text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
                {`${GUIDE_PAGE.byline} · ${guide.readTime} · ${guide.pages} pages`}
              </p>
            </div>
          </div>
        </section>
        <GuideArticle guide={guide} text={text} />
        {others.length > 0 && (
          <MoreGuides
            guides={others}
            headingId="related-heading"
            copy={GUIDE_PAGE.next}
            covers={false}
            all={{ href: ROUTES.guides, label: GUIDE_PAGE.next.all }}
          />
        )}
        <NextStepBand
          headingId="guide-close-headline"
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
