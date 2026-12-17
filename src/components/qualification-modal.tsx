"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { CloseIcon } from "@/components/close-icon";
import { StepMark } from "@/components/step-mark";
import {
  MODAL_CALL,
  MODAL_ESCAPE_HATCH,
  MODAL_FAILURE,
  MODAL_FAILURE_SUBJECT,
  MODAL_NAV,
  MODAL_SUCCESS,
  stepChoiceLabel,
  stepChoiceOf,
} from "@/content/modal";
import { markGuideOffer } from "@/lib/guide-offer";
import { submitQualification } from "@/lib/qualify";
import { leadPayloadSchema, type StepChoice } from "@/lib/schema";
import type { StepNumber } from "@/lib/types";

/**
 * Screens (decision-log #82): the one call form, then success or the
 * failure fallback (Rule 2.7). The email-first form's step 1, its step 2
 * questions and the off-ramp (#65) retired with #82.
 */
type Screen = "form" | "success" | "failure";

interface CallFields {
  /** The step answer; required, and "Not sure yet" counts (D10). */
  step: StepChoice | null;
  name: string;
  email: string;
  company: string;
  note: string;
  /** Honeypot (Rule 2.8) — anything non-empty rejects at the schema. */
  hp: string;
}

/** An optional text field as the payload carries it: blank is absent. */
function optional(value: string): string | undefined {
  return value.trim() === "" ? undefined : value;
}

/**
 * One label/value pair of a visitor's answers. Exported with
 * `ComposedAnswers` and `fallbackMailto` so the waitlist band's and the
 * guide card's failure fallbacks run on these mechanics rather than
 * copies of them; their words are their own (decision-log #58, #76,
 * Rule 2.7).
 */
export interface ComposedAnswer {
  label: string;
  value: string;
}

/**
 * The visitor's answers as label/value pairs, rendered on the failure
 * screen and carried in the fallback mailto body so nothing is lost
 * (Rule 2.7). Labels are the form's own copy, in form order.
 */
function composeAnswers(fields: CallFields): ComposedAnswer[] {
  const { fields: f } = MODAL_CALL;
  const composed: ComposedAnswer[] = [];
  if (fields.step !== null) {
    composed.push({ label: MODAL_CALL.stepQuestion, value: stepChoiceLabel(fields.step) });
  }
  composed.push(
    { label: f.name.label, value: fields.name },
    { label: f.email.label, value: fields.email },
    { label: f.company.label, value: fields.company },
  );
  if (optional(fields.note) !== undefined) {
    composed.push({ label: f.note.label, value: fields.note });
  }
  return composed;
}

/* Visual language per the fin Zen Linen system (decision-log #47, #48):
 * fin's radius steps, `border` hairlines, the `card` glass, Playfair
 * display headings, JetBrains Mono micro-labels, and the flat coral
 * `brand` accent (no glows). Every focus indicator is `ring`. */

/* Panel heading at display scale: Playfair Display 700 (fin §1).
 * Exported for the waitlist band's failure fallback (#58). */
export const HEADING_CLASS =
  "font-serif text-2xl leading-[1.08] font-bold tracking-tight text-balance text-foreground outline-none md:text-3xl";

/**
 * Uppercase mono caption, the marquee label treatment, in
 * `muted-foreground`. Exported with `INPUT_CLASS` so the waitlist band's
 * and the guide card's fields are this field, not a copy of it
 * (decision-log #58, #76).
 */
export const CAPTION_CLASS =
  "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground";

export const INPUT_CLASS =
  "mt-2.5 w-full rounded-md border border-input bg-secondary px-4 py-3 text-base text-foreground " +
  "transition-colors duration-150 placeholder:text-muted-foreground " +
  "focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/* One step answer, as the V4 Qualifier board draws it: a `secondary` row
 * with fin's `rounded-lg` and a hairline that lifts on hover and turns
 * coral when picked, a round radio mark, then the step's colour mark,
 * caption and line. The radio itself is visually hidden; the row shows
 * its focus. */
const STEP_OPTION_CLASS =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border bg-secondary px-4 py-3 " +
  "transition-colors duration-150 " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring";

/* Forward action: the divided-arrow button (label segment + bordered
 * arrow box), hand-rolled from button.tsx's primary at the modal's own
 * arrow scale (a `px-3.5` box and an 18px arrow against Button's `px-4`
 * and 20px; build-note 34 records the copy). `primary` fill,
 * `primary-foreground` mark, fin `rounded-md`. State is shown by colour,
 * not scale (fin); only the arrow nudges. */
const ADVANCE_CLASS =
  "group/adv inline-flex min-h-11 items-stretch rounded-md bg-primary text-base font-medium text-primary-foreground " +
  "transition-colors duration-150 hover:bg-primary/90 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

/* Secondary action: button.tsx's secondary/ghost recipe (`secondary`
 * fill, `border` hairline, `accent` on hover, fin `rounded-md`). */
const GHOST_CLASS =
  "inline-flex min-h-11 items-center rounded-md border border-border bg-secondary px-6 py-3 " +
  "text-base font-medium text-foreground transition-colors duration-150 " +
  "hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Label segment + (optional) divided arrow box, for the advance button. */
function AdvanceInner({ label, arrow = true }: { label: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="flex items-center px-6 py-3">{label}</span>
      {arrow && (
        <span className="flex items-center border-l border-primary-foreground/20 px-3.5 py-3">
          <span className="transition-[translate] duration-150 motion-safe:group-hover/adv:translate-x-0.5">
            <ArrowIcon className="size-[18px]" />
          </span>
        </span>
      )}
    </>
  );
}

/** The heading with its coral payoff phrase (UX spec §Typography). */
function AccentHeading({ text, accent }: { text: string; accent: string }) {
  const at = text.indexOf(accent);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-brand">{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

/**
 * Honeypot (Rule 2.8): visually and AT-hidden; bots fill it, the schema
 * rejects anything non-empty. Shared by the call form, the waitlist band
 * (#58) and the guide card (#76), so each send carries the same guard.
 */
export function HoneypotField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="text"
      name="_hp"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="absolute -left-[9999px] h-px w-px opacity-0"
    />
  );
}

const MAILTO = `mailto:${MODAL_ESCAPE_HATCH.email}`;

/**
 * The Rule 2.7 escape hatch with the visitor's answers in the body, so a
 * failed submit is one click from recovery. Each caller names its own
 * subject: the modal's `MODAL_FAILURE_SUBJECT`, the waitlist band's
 * `SERVICES_WAITLIST.failure.subject` (decision-log #58).
 */
export function fallbackMailto(
  composed: readonly ComposedAnswer[],
  subject: string,
): string {
  return `${MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    composed.map(({ label, value }) => `${label}\n${value}`).join("\n\n"),
  )}`;
}

/** The failure fallback's summary of what the visitor entered (Rule 2.7). */
export function ComposedAnswers({
  composed,
}: {
  composed: readonly ComposedAnswer[];
}) {
  return (
    <dl className="mt-6 space-y-4 rounded-lg border border-border bg-secondary p-5">
      {composed.map(({ label, value }) => (
        <div key={label}>
          <dt className={CAPTION_CLASS}>{label}</dt>
          <dd className="mt-1 font-medium whitespace-pre-wrap text-foreground">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

interface QualificationModalProps {
  /** Fired after the native dialog closes; the provider unmounts us. */
  onClose: () => void;
  /**
   * Picks a step when the form opens: a step button carries its step in
   * here (#82). Omitted (a general "Book a 20-minute call" button), no
   * step is picked (D10). Seeds initial state only: the visitor can pick
   * another answer.
   */
  initialStep?: StepNumber;
}

/**
 * The call form (decision-log #82, V4): one short form, as the V4
 * Qualifier board draws it. Which step (required; "Not sure yet" counts,
 * D10), name, work email and company, all required, and an optional note.
 * "Book a 20-minute call" saves the lead first (#65's save-first rule),
 * then the success screen says we'll email to set a time (calls are
 * booked by email until the calendar sprint, #84; HubSpot sends that
 * email since #101). One person is one lead (#83): HubSpot keeps one
 * contact per email.
 *
 * Mounted fresh on every open (E2: no cooldown, always fresh) on a
 * native <dialog> via showModal() — focus trap, Esc-to-close, and
 * top-layer rendering are the platform's. Escape hatch on every screen
 * (Rule 2.6). The anti-bot guards (Rule 2.8) and the preserve-and-
 * fallback (Rule 2.7) are unchanged: no success is ever shown for a send
 * that was not durably recorded (see @/lib/qualify). Styling follows the
 * fin Zen Linen system (decision-log #47, #48).
 */
export function QualificationModal({
  onClose,
  initialStep,
}: QualificationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstStepRef = useRef<HTMLInputElement>(null);
  /** Modal-open timestamp for the minimum-time check (Rule 2.8); set on mount. */
  const openedAt = useRef(0);
  const headingId = useId();
  const stepErrorId = useId();
  const [screen, setScreen] = useState<Screen>("form");
  /* Lazy initial state, not an effect: the picked step is there on first
     paint, so the row never flashes unpicked. Mounting fresh per open
     (E2) is what keeps this a seed rather than a lock. */
  const [fields, setFields] = useState<CallFields>(() => ({
    step: initialStep === undefined ? null : stepChoiceOf(initialStep),
    name: "",
    email: "",
    company: "",
    note: "",
    hp: "",
  }));
  const [submitting, setSubmitting] = useState(false);
  /** Sent with no step picked: show the message until one is. */
  const [stepError, setStepError] = useState(false);

  /*
   * Layout effect so the dialog opens before first paint — the
   * author display class would otherwise flash the closed dialog
   * inline for a frame.
   */
  useLayoutEffect(() => {
    openedAt.current = Date.now();
    dialogRef.current?.showModal();
  }, []);

  /* Scroll lock behind the modal (UX spec; SiteNav overlay pattern). */
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  /*
   * Move focus to the screen's heading on every screen so keyboard and
   * screen-reader users land on it, not a stale control.
   */
  useEffect(() => {
    headingRef.current?.focus();
  }, [screen]);

  const close = () => dialogRef.current?.close();

  const set = (patch: Partial<CallFields>) =>
    setFields((current) => ({ ...current, ...patch }));

  const pickStep = (step: StepChoice) => {
    setStepError(false);
    set({ step });
  };

  /**
   * The step question is checked first, in form order: a click on the
   * submit button (and Enter in a field, which clicks it) runs before the
   * browser's own validation of the name, email and company. With no
   * step picked it holds back here, with the message under the steps and
   * focus on the first one.
   */
  const checkStep = (event: MouseEvent<HTMLButtonElement>) => {
    if (fields.step !== null) return;
    event.preventDefault();
    setStepError(true);
    firstStepRef.current?.focus();
  };

  /**
   * Save first (Rule 2.7): the payload is re-validated client-side
   * against `leadPayloadSchema`, so a tripped honeypot or sub-3s timing
   * (Rule 2.8) parse-fails here. Any failure goes to the fallback with
   * the answers kept: the lead is never silently dropped.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (fields.step === null) {
      setStepError(true);
      firstStepRef.current?.focus();
      return;
    }
    const parsed = leadPayloadSchema.safeParse({
      kind: "call",
      step: fields.step,
      name: fields.name,
      email: fields.email,
      company: fields.company,
      details: optional(fields.note),
      _hp: fields.hp,
      _t: Date.now() - openedAt.current,
    });
    if (!parsed.success) {
      setScreen("failure");
      return;
    }
    setSubmitting(true);
    try {
      const result = await submitQualification(parsed.data);
      if (result.ok) {
        // A saved lead has already left a way to reach them, so the free
        // guide card (#76) is done for this visitor.
        markGuideOffer("form");
        setScreen("success");
      } else {
        setScreen("failure");
      }
    } catch {
      // Rule 2.7: preserve the composed answers, show the escape hatch.
      setScreen("failure");
    } finally {
      setSubmitting(false);
    }
  };

  const composed = composeAnswers(fields);
  const failureMailto = fallbackMailto(composed, MODAL_FAILURE_SUBJECT);
  const { fields: f } = MODAL_CALL;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={headingId}
      className={[
        // Full-screen solid `card` on mobile; from md a centred glass
        // card (`card`/95 + blur, `border` hairline, fin `rounded-xl`,
        // decision-log #47, #48).
        "flex h-dvh max-h-none w-full max-w-none flex-col rounded-none bg-card p-0 text-foreground",
        "md:m-auto md:h-auto md:max-h-[85dvh] md:w-full md:max-w-[560px] md:rounded-xl md:border md:border-border md:bg-card/95 md:backdrop-blur-xl md:shadow-2xl",
        // backdrop color lives in globals.css (::backdrop var-inheritance quirk)
        "motion-safe:animate-modal-in",
      ].join(" ")}
    >
      <header className="flex items-center justify-between gap-3 px-6 pt-5 md:px-10 md:pt-7">
        <p className={CAPTION_CLASS}>{MODAL_CALL.eyebrow}</p>
        <button
          type="button"
          aria-label={MODAL_NAV.close}
          onClick={close}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <CloseIcon />
        </button>
      </header>

      <div
        key={screen}
        className="min-h-0 grow overflow-y-auto px-6 pt-2 pb-6 md:px-10 md:pb-8 motion-safe:animate-step-in"
      >
        {screen === "form" && (
          <>
            <h2 id={headingId} ref={headingRef} tabIndex={-1} className={HEADING_CLASS}>
              <AccentHeading text={MODAL_CALL.heading} accent={MODAL_CALL.accent} />
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              {MODAL_CALL.body}
              {/* Only when a step's button opened the form (#98). */}
              {initialStep !== undefined && ` ${MODAL_CALL.bodyStepPicked}`}
            </p>
            <form
              onSubmit={handleSubmit}
              // HubSpot gets this request from the server (#100); its
              // tracking code's form collection must not capture it twice.
              data-hs-do-not-collect="true"
              className="mt-8 space-y-6"
            >
              <fieldset aria-describedby={stepError ? stepErrorId : undefined}>
                <legend className={CAPTION_CLASS}>{MODAL_CALL.stepQuestion}</legend>
                <div className="mt-2.5 space-y-3">
                  {MODAL_CALL.steps.map((option, i) => {
                    const picked = fields.step === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`${STEP_OPTION_CLASS} ${
                          picked
                            ? "border-brand"
                            : "border-border hover:border-muted-foreground/50"
                        }`}
                      >
                        <input
                          ref={i === 0 ? firstStepRef : undefined}
                          type="radio"
                          name="step"
                          value={option.value}
                          checked={picked}
                          onChange={() => pickStep(option.value)}
                          className="sr-only"
                        />
                        {/* The radio mark: `muted-foreground` ring at rest
                            (about 4.6:1 on `secondary`), coral ring and dot
                            when picked. */}
                        <span
                          aria-hidden="true"
                          className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                            picked ? "border-brand" : "border-muted-foreground"
                          }`}
                        >
                          {picked && <span className="size-2 rounded-full bg-brand" />}
                        </span>
                        <span className="flex grow flex-col">
                          <span className="flex items-center gap-2 text-base font-medium text-foreground">
                            {option.step !== null && <StepMark step={option.step} />}
                            {option.label}
                          </span>
                          <span className="text-sm leading-relaxed text-muted-foreground">
                            {option.line}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {/* `destructive` on `card` is about 4.5:1. */}
                {stepError && (
                  <p
                    id={stepErrorId}
                    role="alert"
                    className="mt-2.5 text-sm font-medium text-destructive"
                  >
                    {MODAL_CALL.stepRequired}
                  </p>
                )}
              </fieldset>
              <label className="block">
                <span className={CAPTION_CLASS}>{f.name.label}</span>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={f.name.maxLength}
                  autoComplete="name"
                  value={fields.name}
                  onChange={(e) => set({ name: e.target.value })}
                  className={INPUT_CLASS}
                />
              </label>
              <label className="block">
                <span className={CAPTION_CLASS}>{f.email.label}</span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => set({ email: e.target.value })}
                  className={INPUT_CLASS}
                />
              </label>
              <label className="block">
                <span className={CAPTION_CLASS}>{f.company.label}</span>
                <input
                  type="text"
                  name="company"
                  required
                  maxLength={f.company.maxLength}
                  autoComplete="organization"
                  value={fields.company}
                  onChange={(e) => set({ company: e.target.value })}
                  className={INPUT_CLASS}
                />
              </label>
              <label className="block">
                <span className={CAPTION_CLASS}>
                  {f.note.label}{" "}
                  <span className="normal-case tracking-normal">{f.note.optional}</span>
                </span>
                <textarea
                  name="note"
                  rows={3}
                  maxLength={f.note.maxLength}
                  value={fields.note}
                  onChange={(e) => set({ note: e.target.value })}
                  className={INPUT_CLASS}
                />
              </label>
              <HoneypotField value={fields.hp} onChange={(hp) => set({ hp })} />
              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  onClick={checkStep}
                  disabled={submitting}
                  className={`${ADVANCE_CLASS} w-full justify-center`}
                >
                  <AdvanceInner label={MODAL_CALL.submit} />
                </button>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {MODAL_CALL.next}
                </p>
              </div>
            </form>
          </>
        )}

        {screen === "success" && (
          <>
            <h2 id={headingId} ref={headingRef} tabIndex={-1} className={HEADING_CLASS}>
              {MODAL_SUCCESS.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              {MODAL_SUCCESS.body}
            </p>
            <div className="mt-8">
              <button type="button" onClick={close} className={ADVANCE_CLASS}>
                <AdvanceInner label={MODAL_NAV.close} arrow={false} />
              </button>
            </div>
          </>
        )}

        {screen === "failure" && (
          <>
            <h2 id={headingId} ref={headingRef} tabIndex={-1} className={HEADING_CLASS}>
              {MODAL_FAILURE.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              {MODAL_FAILURE.body}
            </p>
            <ComposedAnswers composed={composed} />
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setScreen("form")} className={GHOST_CLASS}>
                {MODAL_NAV.back}
              </button>
              <a href={failureMailto} className={ADVANCE_CLASS}>
                <AdvanceInner label={MODAL_ESCAPE_HATCH.email} />
              </a>
            </div>
          </>
        )}
      </div>

      {/* Escape hatch, persistent at every step (Rule 2.6). */}
      <footer className="flex items-center gap-2 border-t border-border px-6 py-4 md:px-10">
        <span className={CAPTION_CLASS}>{MODAL_ESCAPE_HATCH.prompt}</span>
        <a
          href={MAILTO}
          className="text-sm font-medium text-brand underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {MODAL_ESCAPE_HATCH.email}
        </a>
      </footer>
    </dialog>
  );
}
