"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { GuideSignupForm } from "@/components/guide-signup-form";
import { CAPTION_CLASS } from "@/components/qualification-modal";
import { GUIDE_PAGE } from "@/content/guide-pages/copy";
import {
  GUIDE_OFFER_KEY,
  isGuideSignedUp,
  SIGNED_UP_MARKS,
  useGuideOfferMark,
} from "@/lib/guide-offer";
import { useGuideSignup } from "@/lib/guide-signup";

/**
 * Before React runs, a signed-up visitor's page opens straight away: this
 * marks `<html data-guide-open>` from the same browser mark the pop-up
 * keeps, and `globals.css` keys the open look off it, so a returning
 * reader never sees the box flash or the page jump at hydration (a
 * reload mid-guide keeps its place). It only adds an attribute, and a
 * blocked storage throws into the `catch`, leaving the box. React never
 * runs it again on a client render, where the gate reads the mark
 * itself.
 */
const OPEN_BEFORE_PAINT = `try{var m=localStorage.getItem(${JSON.stringify(GUIDE_OFFER_KEY)});if(${JSON.stringify(SIGNED_UP_MARKS)}.indexOf(m)>-1)document.documentElement.setAttribute("data-guide-open","")}catch(e){}`;

/**
 * **A guide page's name and email box** (decision-log #95, V4 unit 10;
 * sprint decision D18). The page renders the whole guide on the server
 * (D13: search engines read all of it); this hides the part after the
 * first three paragraphs from people until they have signed up once.
 *
 * - **Locked:** the rest shows its first 15rem, fading out (the V4 guide
 *   page board's mask), hidden from assistive tech and out of the tab
 *   order (`inert`); the box follows it: "Free to read", "Read the rest
 *   of the guide", the board's line, name and email, "Keep reading", and
 *   "You only do this once…".
 * - **Sending it** goes through the guide sign-up every guide form uses
 *   (`useGuideSignup`, `kind: "guide"` naming this guide, #93 and #94):
 *   the lead is saved (one person, one lead), that guide's email goes
 *   out with its PDF, and the visitor is marked signed up. Nothing
 *   downloads (`download: false`): the rest opens right there, and focus
 *   moves to it so a keyboard or screen reader carries on reading. It
 *   fades in, motion-safe only; under reduced motion it simply appears.
 *   A failure keeps what they typed, with the escape hatch.
 * - **Asked once:** a visitor who has given a name and an email
 *   anywhere on the site (`isGuideSignedUp`: a guide sign-up or a saved
 *   call request) reads every guide in full, with no box.
 *
 * The server and the hydration pass render it locked (the mark is
 * pending until then); the pre-paint script above opens it for a
 * signed-up visitor before that. Without JavaScript the box stays, and
 * its form's action is the escape-hatch mailto (`noJsMailto`), never a
 * URL with their details in it.
 */
export function GuideGate({
  guide,
  children,
}: {
  guide: { readonly slug: string; readonly title: string; readonly pdf: string; readonly downloadName: string };
  /** The rest of the guide, rendered on the server. */
  children: ReactNode;
}) {
  const mark = useGuideOfferMark();
  /** When the gate mounted, for the minimum-time check (Rule 2.8). */
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const signup = useGuideSignup(guide, () => mountedAt.current, { download: false });
  const justOpened = signup.status === "success";
  const open = justOpened || isGuideSignedUp(mark);

  const restRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (justOpened) restRef.current?.focus();
  }, [justOpened]);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: OPEN_BEFORE_PAINT }} />
      <div
        ref={restRef}
        tabIndex={-1}
        data-guide-rest=""
        data-locked={open ? undefined : ""}
        aria-hidden={open ? undefined : true}
        inert={!open}
        className={`outline-none ${justOpened ? "motion-safe:animate-guide-open" : ""}`}
      >
        {children}
      </div>
      {!open && (
        <div
          data-guide-box=""
          className="relative mt-6 rounded-xl border border-border bg-card p-6 md:p-8"
        >
          <p className={CAPTION_CLASS}>{GUIDE_PAGE.box.eyebrow}</p>
          <h3 className="mt-4 font-serif text-2xl leading-[1.08] font-bold tracking-tight text-foreground md:text-3xl">
            {GUIDE_PAGE.box.heading}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
            {GUIDE_PAGE.box.body}
          </p>
          <GuideSignupForm
            signup={signup}
            subject={guide.title}
            tone="gate"
            noJsMailto
            submitLabel={GUIDE_PAGE.box.submit}
            smallPrint={GUIDE_PAGE.box.smallPrint}
          />
        </div>
      )}
    </>
  );
}
