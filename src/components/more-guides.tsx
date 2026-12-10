import Image from "next/image";
import { Accented } from "@/components/accented";
import { ArrowLink } from "@/components/arrow-link";
import { PAGE_MEASURE } from "@/components/inner-page";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { GUIDES_PAGE, guideTileDetails, type Guide } from "@/content/guide";
import { guideRoute } from "@/lib/types";

/**
 * **"More guides"** on the Guides page (decision-log #93, V4 unit 09):
 * every guide but the newest, as the V4 Guides board draws it. The
 * heading block, then the guides three across from `lg:` (two from
 * `md:`), AI and product guides together; each tile has its cover, its
 * topic and read time, its title, its line and "Read the guide" to its
 * page.
 *
 * **Only real guides (call O11).** The page renders this section only
 * when `GUIDES` holds a second guide, so no "Guide title" placeholder
 * ever ships; with one guide there is no section, heading or empty grid
 * at all. A new guide takes the big card and the one it replaces lands
 * here, first, by itself (the list is newest first).
 *
 * Server component: the tiles are links, nothing more. Each link's name
 * carries the guide's title ("Read the guide: …", builder DRAFT), since
 * the visible "Read the guide" repeats on every tile.
 */

/**
 * The mono micro-label, as the board's tiles draw it. Written out here
 * rather than imported as the modal's `CAPTION_CLASS`: that file is a
 * client module, and a server component that imports a value from one
 * gets a client reference in its place, not the string.
 */
const TILE_CAPTION =
  "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground";
export function MoreGuides({ guides }: { guides: readonly Guide[] }) {
  return (
    <section
      aria-labelledby="more-guides-heading"
      className="w-full px-6 pb-24 sm:px-8 sm:pb-28 lg:px-16 lg:pb-32"
    >
      <div className={PAGE_MEASURE}>
        <ScrollReveal>
          <SectionHeading as="h2" eyebrow={GUIDES_PAGE.more.eyebrow} className="max-w-3xl">
            <span id="more-guides-heading">
              <Accented
                text={GUIDES_PAGE.more.headline}
                phrase={GUIDES_PAGE.more.accentPhrase}
              />
            </span>
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
            {GUIDES_PAGE.more.intro}
          </p>
        </ScrollReveal>
        <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide, i) => (
            <li key={guide.slug} className="h-full">
              <ScrollReveal delay={120 + i * 80} className="h-full">
                <article className="relative flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8">
                  <div className="relative aspect-[5/7] w-full overflow-hidden rounded-lg border border-border">
                    <Image
                      src={guide.cover}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                  <p className={`mt-6 ${TILE_CAPTION}`}>{guideTileDetails(guide)}</p>
                  <h3 className="mt-3 font-serif text-xl leading-[1.08] font-bold tracking-tight text-foreground md:text-2xl">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-foreground">
                    {guide.line}
                  </p>
                  <div className="mt-auto">
                    <div className="mt-4">
                      <ArrowLink
                        href={guideRoute(guide.slug)}
                        label={`${GUIDES_PAGE.more.read}: ${guide.title}`}
                      >
                        {GUIDES_PAGE.more.read}
                      </ArrowLink>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
