"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon } from "@/components/close-icon";
import { GuideSignupForm } from "@/components/guide-signup-form";
import { CAPTION_CLASS } from "@/components/qualification-modal";
import { useQualificationModal } from "@/components/qualification-modal-provider";
import { GUIDE_OFFER, guideOfferBody, POPUP_GUIDE } from "@/content/guide";
import {
  closeGuideOffer,
  forgetOldClose,
  GUIDE_OFFER_PENDING,
  isGuideSignedUp,
  reopenGuideOffer,
  useGuideOfferMark,
  useGuideOfferVisit,
} from "@/lib/guide-offer";
import { useGuideSignup } from "@/lib/guide-signup";
import { ROUTES } from "@/lib/types";

/**
 * How far down the page counts as "a bit of a scroll": half a viewport.
 * Far enough that a visitor has chosen to read on, near enough that it
 * shows on every page that scrolls at all.
 */
const SCROLL_TRIGGER = 0.5;

/**
 * Where neither the card nor the strip ever shows (#76, #96; sprint
 * decision D12): `/pricing`, where the visitor is already close to the
 * call form, and `/guides` and every guide page, which offer the guides
 * themselves.
 */
function isOffPage(pathname: string): boolean {
  return (
    pathname === ROUTES.pricing ||
    pathname === ROUTES.guides ||
    pathname.startsWith(`${ROUTES.guides}/`)
  );
}

/**
 * The free guide card (decision-log **#76**; **#96**, V4 unit 11): a toast
 * that offers **the newest guide** (`POPUP_GUIDE`, the first in `GUIDES`)
 * for a name and an email.
 *
 * **When it shows (#96).** On **every visit** (a browser session), once
 * the visitor scrolls half a viewport down a page, until they sign up.
 * Never on `/pricing`, `/guides` or a guide page (D12), never on load,
 * never server-rendered (so no-JS visitors never see it), and never
 * while the call form (the qualification modal) is open. It steps aside
 * while another form on the page is on screen (the waitlist band),
 * unless the visitor is using the card.
 *
 * **Closing it shrinks it to the strip** (× or Esc): a small button in
 * the bottom-right corner, made of the card's own parts (its guide blue,
 * the cover, "Free guide", its shadow), on every page the card can show
 * on, for the rest of the visit, with no scroll needed. It steps aside
 * too, while a form or the footer is on screen, so it never covers a
 * field, a button or the footer's links. Clicking it opens the card
 * again, with focus in it; closing the card from the keyboard puts focus
 * on the strip. **The strip's look is builder DRAFT** (the mock-ups don't
 * draw it).
 *
 * **Signing up anywhere ends it for good** (`isGuideSignedUp`): the
 * card's own sign-up, the Guides page, a guide page's box, or a saved
 * call request. No card and no strip, on this visit or any later one,
 * and it disappears at once if the sign-up happens elsewhere on the page
 * (the call form). The card's own sign-up keeps its thank-you until the
 * visitor closes it. What is stored, and where: `src/lib/guide-offer.ts`.
 *
 * **One capture path, not a second one.** It submits through the
 * modal's seam (`submitQualification` → `POST /api/qualify`) as `kind:
 * "guide"` naming its guide (#93), so the lead is re-validated
 * server-side, written to the Sheet that gates success, tasked in Asana
 * and alerted to Nate under `[Guide lead]`, and that guide's email goes
 * out in place of the auto-reply. Same anti-bot guards (Rule 2.8): the
 * modal's honeypot, and the minimum time measured from when the card
 * first appeared. The submit and the form are shared with the Guides
 * page and the guide pages (`useGuideSignup`, `GuideSignupForm` at its
 * `guide` tone, #93).
 *
 * **The download only follows a save.** `ok` is the server's verdict,
 * true only once the Sheet row is written; then the PDF downloads and
 * the thank-you shows. Anything else keeps what they typed and shows
 * the failure line with the escape hatch (Rule 2.7), nothing downloaded.
 *
 * **Indigo.** The card and the strip are the site's `chart-2` indigo,
 * the `guide` token, the one place it is a fill. Since #80 that indigo
 * is Step 1's blue (`step-1`), which `guide` points at: the V4 colour
 * plan gives the guide Step 1's colour. Everything on it is `guide-
 * foreground` (the page's dark step, 5.71:1). The card re-points two
 * tokens for its own subtree: `muted-foreground` (the shared caption's
 * colour, 1.07:1 on indigo) and `ring` (the focus outline, 2.06:1 on
 * indigo) both become `guide-foreground`, so the shared field and
 * caption pass on it. The fields and the button keep their dark fills,
 * which read 4.94:1 against the card (3.75:1 on hover).
 *
 * **Calm.** It never takes focus when it appears by itself; a polite
 * live region says it is there. It comes first in the document, so the
 * first Tab on a page reaches it (or the strip). Esc closes it when
 * focus is in it or nowhere. Under reduced motion the card and the strip
 * appear without moving (the `motion-safe` gate, and the base layer's
 * reduced-motion block).
 */
export function GuideOffer() {
  const guide = POPUP_GUIDE;
  const pathname = usePathname();
  const { isOpen: formOpen } = useQualificationModal();
  const mark = useGuideOfferMark();
  const visit = useGuideOfferVisit();
  const cardRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLButtonElement>(null);
  /** Where focus goes once the next render has drawn it. */
  const focusNext = useRef<"card" | "strip" | null>(null);
  /** When the card first appeared, for the minimum-time check (Rule 2.8). */
  const shownAt = useRef(0);
  const headingId = useId();
  /** Latched once the visitor scrolls far enough, or opens it from the strip. */
  const [triggered, setTriggered] = useState(false);
  /** Opened from the strip: focus says so, the live region need not. */
  const [reopened, setReopened] = useState(false);
  /** The path on which another form is on screen, if any. */
  const [formInViewOn, setFormInViewOn] = useState<string | null>(null);
  /** The path on which the footer is on screen, if any. */
  const [footerInViewOn, setFooterInViewOn] = useState<string | null>(null);
  const [focusInside, setFocusInside] = useState(false);
  const signup = useGuideSignup(guide, () => shownAt.current);
  const { status } = signup;

  const offPage = isOffPage(pathname);
  const pending = mark === GUIDE_OFFER_PENDING || visit === GUIDE_OFFER_PENDING;
  const signedUp = isGuideSignedUp(mark);
  const closedThisVisit = visit === "closed";
  /* The card is in play until it is closed on this visit or the visitor
     has signed up (its own sign-up keeps the thank-you until closed). */
  const cardInPlay = !pending && !closedThisVisit && (!signedUp || status === "success");
  /* The strip is in play once the card is closed on this visit, until a
     sign-up anywhere. */
  const stripInPlay = !pending && closedThisVisit && !signedUp;
  const formInView = formInViewOn === pathname;
  const footerInView = footerInViewOn === pathname;
  const visible =
    cardInPlay &&
    triggered &&
    !offPage &&
    !formOpen &&
    (!formInView || focusInside || status !== "idle");
  const stripVisible = stripInPlay && !offPage && !formOpen && !formInView && !footerInView;
  /* Mounted (hidden) before it is due, so the cover is already loaded when
     it slides in; kept mounted while it steps aside, so nothing typed is
     lost. Never on a page it doesn't show on unless it already showed. */
  const mounted = cardInPlay && (triggered || !offPage);
  const watching = mounted || stripInPlay;

  /* #76's permanent "closed" mark is retired (#96): clear it once. */
  useEffect(() => {
    forgetOldClose();
  }, []);

  /* The trigger: half a viewport down a page it shows on. */
  useEffect(() => {
    if (triggered || offPage || !cardInPlay) return;
    const check = () => {
      if (window.scrollY >= window.innerHeight * SCROLL_TRIGGER) setTriggered(true);
    };
    const frame = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
    };
  }, [triggered, offPage, cardInPlay]);

  /* Step aside while another form, or (the strip) the footer, is on
     screen. */
  useEffect(() => {
    if (!watching) return;
    const forms = new Set<Element>();
    const footers = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const set = entry.target.tagName === "FOOTER" ? footers : forms;
        if (entry.isIntersecting && entry.target.isConnected) set.add(entry.target);
        else set.delete(entry.target);
      }
      setFormInViewOn(forms.size > 0 ? pathname : null);
      setFooterInViewOn(footers.size > 0 ? pathname : null);
    });
    for (const element of document.querySelectorAll("form, footer")) {
      if (!cardRef.current?.contains(element)) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [watching, pathname]);

  /* Start the minimum-time clock the first time it shows. */
  useEffect(() => {
    if (visible && shownAt.current === 0) shownAt.current = Date.now();
  }, [visible]);

  /* Move focus once the card or the strip it was meant for is drawn. */
  useEffect(() => {
    if (focusNext.current === "card" && visible) {
      cardRef.current?.focus();
      focusNext.current = null;
    } else if (focusNext.current === "strip" && stripVisible) {
      stripRef.current?.focus();
      focusNext.current = null;
    }
  });

  /** Close the card to the strip; if focus was in it, the strip takes it. */
  const close = () => {
    const active = document.activeElement;
    if (active instanceof Node && cardRef.current?.contains(active)) focusNext.current = "strip";
    closeGuideOffer();
  };

  /** Open the card again from the strip, with focus in it. */
  const reopen = () => {
    focusNext.current = "card";
    setReopened(true);
    setTriggered(true);
    reopenGuideOffer();
  };

  /* Esc closes it, when focus is in the card or nowhere at all, so the
     key never closes it on its way to the nav menu or another control. */
  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const active = document.activeElement;
      const inCard = active instanceof Node && cardRef.current?.contains(active);
      if (inCard || active === null || active === document.body) close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible]);

  /* The thank-you takes focus and the visitor is marked signed up once
     it has rendered: both happen in the shared form and submit path. */

  return (
    <>
      {mounted && (
        <aside
          ref={cardRef}
          data-guide-offer=""
          aria-labelledby={headingId}
          hidden={!visible}
          tabIndex={-1}
          onFocus={() => setFocusInside(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocusInside(false);
            }
          }}
          className={[
            // A toast: the bottom edge on a phone (12px gutters), the
            // bottom-right corner from sm, 480px wide there (it was 400px
            // and read cramped, Nate 2026-11-12). Below the nav bar (z-40)
            // and its menu (z-50), and never taller than the space under
            // the bar.
            "fixed inset-x-3 bottom-3 z-30 max-h-[calc(100dvh-6rem)] overflow-y-auto",
            "sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[30rem]",
            "rounded-xl bg-guide text-guide-foreground shadow-guide outline-none",
            // The two tokens the shared caption and focus outline read,
            // re-pointed for this indigo surface (see the doc block).
            "[--muted-foreground:var(--guide-foreground)] [--ring:var(--guide-foreground)]",
            // Slides up and grows upward a little, motion-safe only.
            "origin-bottom motion-safe:animate-guide-in",
          ].join(" ")}
        >
          {/* The phone layout stays tight (every pixel covers the page);
              from sm the card has room, so it breathes: wider padding,
              a larger cover and heading, a step up in body size and more
              space between the rows. */}
          <div className="p-4 sm:p-6">
            <div className="flex items-start gap-3.5 pr-10 sm:gap-5">
              {/* The cover, cropped to the book by its frame (the file is
                  a book on black). Decorative: the heading beside it says
                  what it is. */}
              <div className="relative aspect-[5/7] w-14 shrink-0 overflow-hidden rounded-md sm:w-20">
                <Image
                  src={guide.cover}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 640px) 112px, 79px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 sm:pt-1">
                <p className={CAPTION_CLASS}>{GUIDE_OFFER.eyebrow}</p>
                <h2
                  id={headingId}
                  className="mt-1.5 font-serif text-lg leading-tight font-bold tracking-tight text-balance sm:mt-2 sm:text-2xl"
                >
                  {guide.title}
                </h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-snug sm:mt-5 sm:text-base sm:leading-relaxed">
              {guideOfferBody(guide)}
            </p>
            <button
              type="button"
              aria-label={GUIDE_OFFER.close}
              onClick={close}
              className="absolute top-2 right-2 sm:top-3 sm:right-3 inline-flex size-11 items-center justify-center rounded-md transition-colors duration-150 hover:bg-guide-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <CloseIcon />
            </button>

            {/* The shared form at the pop-up's tone (#93): the indigo
                card's layout, the dark `secondary` button that reads on
                indigo (4.94:1) where the stone advance would not
                (2.06:1), and an underlined failure link (coral on indigo
                is 1.07:1). */}
            <GuideSignupForm signup={signup} subject={guide.title} tone="guide" />
          </div>
        </aside>
      )}
      {stripVisible && (
        /* The strip (#96, builder DRAFT): the closed card, small, in its
           corner. Its words are the card's label; its name adds the
           guide's title. A 44px target, the card's indigo and shadow,
           the cover as a thumbnail and an up-chevron that says it opens.
           Hover nudges the chevron (motion-safe); the colour stays, so
           the dark words keep their 5.71:1. */
        <button
          ref={stripRef}
          type="button"
          data-guide-strip=""
          aria-label={`${GUIDE_OFFER.eyebrow}: ${guide.title}`}
          aria-expanded={false}
          onClick={reopen}
          className="group/strip fixed right-3 bottom-3 z-30 inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-guide py-1.5 pr-3 pl-1.5 text-sm font-medium text-guide-foreground shadow-guide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:animate-rise-in sm:right-6 sm:bottom-6"
        >
          <span className="relative aspect-[5/7] w-6 shrink-0 overflow-hidden rounded-sm">
            <Image src={guide.cover} alt="" fill sizes="24px" className="object-cover" />
          </span>
          <span>{GUIDE_OFFER.eyebrow}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 transition-[translate] duration-150 motion-safe:group-hover/strip:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>
      )}
      {/* Announces the card when it appears by itself, without moving
          focus. Opened from the strip, focus does the announcing. */}
      <p aria-live="polite" className="sr-only">
        {visible && !reopened ? `${GUIDE_OFFER.eyebrow}. ${guide.title}` : ""}
      </p>
    </>
  );
}
