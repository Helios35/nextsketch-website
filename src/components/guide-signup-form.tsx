"use client";

import { useEffect, useRef } from "react";
import { INLINE_LINK_CLASS } from "@/components/arrow-link";
import { Button } from "@/components/button";
import {
  CAPTION_CLASS,
  fallbackMailto,
  HoneypotField,
  INPUT_CLASS,
} from "@/components/qualification-modal";
import { GUIDE_OFFER } from "@/content/guide";
import { MODAL_ESCAPE_HATCH } from "@/content/modal";
import type { GuideSignup } from "@/lib/guide-signup";

/**
 * Where the form sits, which sets only its look:
 *
 * - `guide`: the pop-up's indigo card (#76). Its classes are the ones
 *   the pop-up shipped with, so its markup is unchanged: a tight phone
 *   layout that opens out from `sm:`, the dark `secondary` button full
 *   width (it reads on indigo where the stone advance would not), and
 *   an underlined failure link (coral on indigo is 1.07:1).
 * - `card`: the Guides page's big card (#93), the V4 Guides board's
 *   markup: the fields side by side from `md:`, the stone `primary`
 *   button at its own width, the small print in `muted-foreground`, and
 *   the coral inline link in the failure line.
 * - `gate`: a guide page's name and email box (#95), the V4 guide page
 *   board's markup: the `card` tone with the fields closer to the copy
 *   above them (`mt-6`, as the board sets them).
 */
type Tone = "guide" | "card" | "gate";

const TONES: Record<
  Tone,
  {
    success: string;
    form: string;
    grid: string;
    failure: string;
    failureLink: string;
    button: string;
    buttonVariant: "primary" | "secondary";
    buttonWrap: string | null;
    smallPrint: string;
  }
> = {
  guide: {
    success: "mt-4 text-base leading-snug font-medium outline-none sm:mt-5 sm:text-lg",
    form: "mt-4 sm:mt-6",
    grid: "grid grid-cols-2 gap-2.5 sm:gap-4",
    failure: "mt-3 text-sm leading-snug font-medium sm:mt-4 sm:text-base",
    failureLink:
      "underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    button: "mt-3.5 w-full sm:mt-5",
    buttonVariant: "secondary",
    buttonWrap: null,
    smallPrint: "mt-2 text-xs leading-snug sm:mt-3 sm:text-sm",
  },
  card: {
    success: "mt-8 text-base leading-relaxed font-medium text-foreground outline-none md:text-lg",
    form: "mt-8",
    grid: "grid gap-4 md:grid-cols-2",
    failure: "mt-4 text-base leading-relaxed text-foreground",
    failureLink: INLINE_LINK_CLASS,
    button: "",
    buttonVariant: "primary",
    buttonWrap: "mt-6",
    smallPrint: "mt-3 text-sm leading-relaxed text-muted-foreground",
  },
  gate: {
    success: "mt-6 text-base leading-relaxed font-medium text-foreground outline-none md:text-lg",
    form: "mt-6",
    grid: "grid gap-4 md:grid-cols-2",
    failure: "mt-4 text-base leading-relaxed text-foreground",
    failureLink: INLINE_LINK_CLASS,
    button: "",
    buttonVariant: "primary",
    buttonWrap: "mt-6",
    smallPrint: "mt-3 text-sm leading-relaxed text-muted-foreground",
  },
};

/**
 * **The guide sign-up form**, shared by the pop-up (#76) and the Guides
 * page's big card (#93), over the shared submit path (`useGuideSignup`,
 * `src/lib/guide-signup.ts`). The labels, button and small print are the
 * pop-up's (`GUIDE_OFFER`), which the V4 Guides board repeats word for
 * word. The field, caption, honeypot and mailto builder are the modal's
 * exports, not copies.
 *
 * Once the save succeeds the form gives way to the thank-you, which
 * takes focus. A failure keeps what was typed in the fields and shows
 * the failure line with the escape hatch, which carries it (Rule 2.7).
 *
 * **Without JavaScript** (`noJsMailto`, the card only: the pop-up never
 * renders without it) the form's action is the escape-hatch mailto, as
 * the waitlist band's is, so a submit reaches a person rather than
 * putting a name and an email in a URL. With JS the submit is
 * intercepted.
 */
export function GuideSignupForm({
  signup,
  subject,
  tone,
  noJsMailto = false,
  submitLabel = GUIDE_OFFER.submit,
  smallPrint = GUIDE_OFFER.smallPrint,
}: {
  signup: GuideSignup;
  /** The escape hatch's subject: the guide's title. */
  subject: string;
  tone: Tone;
  noJsMailto?: boolean;
  /** The button's words; the pop-up's ("Download the guide") unless set. */
  submitLabel?: string;
  /** The line under the button; the pop-up's unless set. */
  smallPrint?: string;
}) {
  const t = TONES[tone];
  const successRef = useRef<HTMLParagraphElement>(null);

  /* The visitor asked for this one: the thank-you takes focus. */
  useEffect(() => {
    if (signup.status === "success") successRef.current?.focus();
  }, [signup.status]);

  if (signup.status === "success") {
    return (
      <p ref={successRef} tabIndex={-1} role="status" className={t.success}>
        {GUIDE_OFFER.success}
      </p>
    );
  }

  const button = (
    <Button
      type="submit"
      variant={t.buttonVariant}
      disabled={signup.status === "submitting"}
      className={t.button || undefined}
    >
      {submitLabel}
    </Button>
  );

  return (
    <form
      {...(noJsMailto
        ? {
            action: `mailto:${MODAL_ESCAPE_HATCH.email}`,
            method: "post",
            encType: "text/plain",
          }
        : {})}
      onSubmit={signup.submit}
      // HubSpot gets this sign-up from the server (#100); its tracking
      // code's form collection must not capture it a second time.
      data-hs-do-not-collect="true"
      className={t.form}
    >
      <div className={t.grid}>
        <label className="block min-w-0">
          <span className={CAPTION_CLASS}>{GUIDE_OFFER.fields.name.label}</span>
          <input
            type="text"
            name="name"
            required
            maxLength={GUIDE_OFFER.fields.name.maxLength}
            autoComplete="name"
            value={signup.name}
            onChange={(e) => signup.setName(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
        <label className="block min-w-0">
          <span className={CAPTION_CLASS}>{GUIDE_OFFER.fields.email.label}</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            value={signup.email}
            onChange={(e) => signup.setEmail(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
      </div>
      <HoneypotField value={signup.hp} onChange={signup.setHp} />
      {signup.status === "failure" && (
        /* Rule 2.7: what they typed stays in the fields, and the escape
           hatch carries it in the mailto body. */
        <p role="alert" className={t.failure}>
          {GUIDE_OFFER.failure.lead}{" "}
          <a href={fallbackMailto(signup.composed, subject)} className={t.failureLink}>
            {MODAL_ESCAPE_HATCH.email}
          </a>{" "}
          {GUIDE_OFFER.failure.tail}
        </p>
      )}
      {t.buttonWrap === null ? button : <div className={t.buttonWrap}>{button}</div>}
      <p className={t.smallPrint}>{smallPrint}</p>
    </form>
  );
}
