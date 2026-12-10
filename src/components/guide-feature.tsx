"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLink } from "@/components/arrow-link";
import { Button } from "@/components/button";
import { GuideSignupForm } from "@/components/guide-signup-form";
import { PAGE_MEASURE } from "@/components/inner-page";
import { CAPTION_CLASS } from "@/components/qualification-modal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { GUIDE_OFFER, GUIDES_PAGE, guideDetails, type Guide } from "@/content/guide";
import { isGuideSignedUp, useGuideOfferMark } from "@/lib/guide-offer";
import { useGuideSignup } from "@/lib/guide-signup";
import { guideRoute } from "@/lib/types";

/**
 * **The Guides page's big card** (decision-log #93, V4 unit 09): the
 * newest guide (`GUIDES[0]`), as the V4 Guides board draws it. The cover
 * on one side; on the other the details line ("Free guide · 13 pages ·
 * About a 10-minute read"), the title, its line, three bullets behind
 * the system's coral diamonds, the sign-up and "Or read it here". Side
 * by side from `md:`, stacked below.
 *
 * **The sign-up is the pop-up's** (`useGuideSignup` and
 * `GuideSignupForm` at the `card` tone): the same capture as `kind:
 * "guide"`, the same anti-bot guards (the minimum time runs from when
 * this card mounted), the download only once the save succeeds, the
 * guide email, and on a failure the typed answers kept with the escape
 * hatch. One person, one lead (#83) is the server's: a repeat email
 * updates that person's row and gets no second guide email.
 *
 * **Asked once.** A visitor who has already given a name and an email on
 * this browser (a guide sign-up anywhere, or a saved call request:
 * `isGuideSignedUp`) gets the download and the read link without the
 * form. The download is a plain link to the PDF that saves it under its
 * clean name; nothing is captured again, and the small print ("We'll
 * email you a copy too.") goes with the form, since no email follows.
 * Right after signing up here, the card keeps its thank-you instead.
 * The check reads the browser mark after hydration, so the server and
 * no-JS visitors get the form (whose no-JS action is the escape-hatch
 * mailto, never a URL with their details in it).
 *
 * **The cover** is the guide's real one (call O10), cropped to the book
 * as the pop-up crops it (`aspect-[5/7]`, `object-cover`), at most 20rem
 * wide as the board's stand-in was, on `rounded-lg` with the guide's
 * shadow. Decorative: the title beside it says what it is.
 *
 * **"Or read it here"** opens the guide's own page (`guideRoute`, V4
 * unit 10), which answers 404 until that unit lands.
 */
export function GuideFeature({ guide }: { guide: Guide }) {
  const mark = useGuideOfferMark();
  /** When the card mounted, for the minimum-time check (Rule 2.8). */
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const signup = useGuideSignup(guide, () => mountedAt.current);
  const signedUp = isGuideSignedUp(mark) && signup.status !== "success";

  return (
    <section
      aria-labelledby="newest-guide-heading"
      className="w-full px-6 pb-24 sm:px-8 sm:pb-28 lg:px-16 lg:pb-32"
    >
      <div className={PAGE_MEASURE}>
        <h2
          id="newest-guide-heading"
          className="mb-4 flex items-baseline gap-3 font-mono text-[0.7rem] tracking-[0.14em] uppercase"
        >
          <span className="text-muted-foreground">{GUIDES_PAGE.newest.label}</span>
        </h2>
        <ScrollReveal>
          <div className="relative rounded-xl border border-border bg-card p-6 transition-colors duration-150 hover:border-muted-foreground/50 md:p-8">
            <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div className="mx-auto w-full max-w-80">
                <div className="relative aspect-[5/7] w-full overflow-hidden rounded-lg shadow-guide">
                  <Image
                    src={guide.cover}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <p className={CAPTION_CLASS}>{guideDetails(guide)}</p>
                <h3 className="mt-4 font-serif text-2xl leading-[1.08] font-bold tracking-tight text-foreground md:text-3xl">
                  {guide.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
                  {guide.line}
                </p>
                <ul className="mt-6 space-y-3">
                  {guide.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
                      />
                      <span className="text-base leading-relaxed text-foreground">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
                {signedUp ? (
                  <div className="mt-8">
                    <Button href={guide.pdf} download={guide.downloadName}>
                      {GUIDE_OFFER.submit}
                    </Button>
                  </div>
                ) : (
                  <GuideSignupForm
                    signup={signup}
                    subject={guide.title}
                    tone="card"
                    noJsMailto
                  />
                )}
                <div className="mt-4">
                  <ArrowLink href={guideRoute(guide.slug)}>
                    {GUIDES_PAGE.newest.readHere}
                  </ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
