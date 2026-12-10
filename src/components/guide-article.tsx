import { Button } from "@/components/button";
import { GuideGate } from "@/components/guide-gate";
import { GUIDE_CAPTION, GuideBlockView } from "@/components/guide-pieces";
import { PAGE_MEASURE } from "@/components/inner-page";
import type { Guide } from "@/content/guide";
import { GUIDE_PAGE, type GuideText } from "@/content/guide-pages";

/**
 * **A guide, as a page** (decision-log #95, V4 unit 10): every block of
 * its text in order (`GuideBlockView`), in the V4 guide page board's
 * reading column (`max-w-2xl` on the step pages' measure).
 *
 * The blocks before the guide's `gate` are open to everyone (D18: its
 * first three paragraphs, with whatever sits between them). The rest,
 * and the PDF at its end ("Keep a copy", the board's), render here on
 * the server too, so the served HTML holds the whole guide (D13), and
 * go inside `GuideGate`, which hides them from people until they have
 * signed up once.
 */
export function GuideArticle({ guide, text }: { guide: Guide; text: GuideText }) {
  const at = text.blocks.findIndex((block) => block.type === "gate");
  if (at === -1) throw new Error(`The guide "${guide.slug}" has no gate block.`);
  const open = text.blocks.slice(0, at);
  const rest = text.blocks.slice(at + 1);

  return (
    <section className="w-full px-6 pb-24 sm:px-8 sm:pb-28 lg:px-16 lg:pb-32">
      <div className={PAGE_MEASURE}>
        <article aria-labelledby="guide-headline" className="max-w-2xl">
          {open.map((block, i) => (
            <GuideBlockView key={i} block={block} first={i === 0} index={i} />
          ))}
          <GuideGate
            guide={{
              slug: guide.slug,
              title: guide.title,
              pdf: guide.pdf,
              downloadName: guide.downloadName,
            }}
          >
            {rest.map((block, i) => (
              <GuideBlockView key={i} block={block} index={at + 1 + i} />
            ))}
            <div className="mt-12 rounded-xl border border-border bg-card p-6 md:p-8">
              <p className={GUIDE_CAPTION}>{GUIDE_PAGE.keep.eyebrow}</p>
              <h3 className="mt-4 font-serif text-2xl leading-[1.08] font-bold tracking-tight text-foreground md:text-3xl">
                {GUIDE_PAGE.keep.heading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
                {GUIDE_PAGE.keep.body(guide.pages)}
              </p>
              <div className="mt-6">
                <Button href={guide.pdf} download={guide.downloadName}>
                  {GUIDE_PAGE.keep.download}
                </Button>
              </div>
            </div>
          </GuideGate>
        </article>
      </div>
    </section>
  );
}
