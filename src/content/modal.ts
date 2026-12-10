import { stepCaption } from "@/content/steps";
import type {
  AUTHORITY_VALUES,
  EXPLORING,
  ProjectType,
  READINESS_VALUES,
  StepChoice,
  VALIDATION_VALUES,
} from "@/lib/schema";
import type { StepNumber } from "@/lib/types";

/**
 * Qualification modal copy and answer options.
 *
 * **Since decision-log #82 (V4) the modal is one short call form**,
 * `MODAL_CALL` below: which step, name, work email, company and an
 * optional note, saved first; then we email the visitor to set a time
 * (#84: booked by email until the calendar sprint).
 * The email-first form's step 1 (`MODAL_QUICK`), its step 2 questions
 * (`MODAL_QUESTIONS`, `MODAL_STEP2`, `MODAL_CONTACT`,
 * `MODAL_CONTACT_HEADING`, `MODAL_PROGRESS`) and the off-ramp
 * (`MODAL_OFF_RAMP`) are DORMANT: on disk, unused, kept because the
 * Sheet's older rows hold their labels.
 *
 * Question text per docs/05-business-rules.md §1; label→payload
 * mapping per docs/06-taxonomy.md §3 — builders never invent
 * alternate values.
 */

/**
 * The call form (decision-log #82): the V4 Qualifier board's copy, word
 * for word (sprint decision D4), except `submit` and `next`, which are
 * Nate's own words until the calendar sprint (#84), and `stepRequired`, which the board
 * has no line for (builder DRAFT). The three steps' captions come from
 * `STEPS` (`stepCaption`), so the form names a step exactly as every
 * other surface does; the line under each is the board's own for the
 * form (Step 3's says "in your tools", unlike Home's card).
 */
export const MODAL_CALL = {
  eyebrow: "Book a 20-minute call",
  heading: "Tell us a little, then pick a time.",
  /** The heading's coral payoff phrase, matched verbatim. */
  accent: "pick a time",
  body: "Four quick questions so the call starts in the right place.",
  /**
   * The board's second sentence, shown only when a step's button opened
   * the form (decision-log #98, V4 unit 13): from a "Book a 20-minute
   * call" button no step is picked, so the sentence would not be true.
   * The board's words, unchanged.
   */
  bodyStepPicked: "The step you clicked is already picked.",
  stepQuestion: "Which step are you looking at?",
  steps: [
    { value: "step_1", step: 1, label: stepCaption(1), line: "Where AI fits, and your team using it" },
    { value: "step_2", step: 2, label: stepCaption(2), line: "Software you own, built around how you work" },
    { value: "step_3", step: 3, label: stepCaption(3), line: "AI agents doing real work in your tools" },
    { value: "not_sure", step: null, label: "Not sure yet", line: "We will help you pick on the call" },
  ] as const satisfies readonly {
    value: StepChoice;
    step: StepNumber | null;
    label: string;
    line: string;
  }[],
  /** Shown under the steps when the form is sent with none picked. Builder DRAFT. */
  stepRequired: "Pick a step, or Not sure yet.",
  fields: {
    name: { label: "Your name", maxLength: 100 },
    email: { label: "Work email" },
    company: { label: "Company", maxLength: 100 },
    note: {
      label: "What does your team do by hand that you would like off their plate?",
      optional: "(optional)",
      maxLength: 1000,
    },
  },
  /**
   * The form action and the line under it, booked by email until the
   * calendar sprint (decision-log #84, owner copy, Nate, Dec 9). The
   * board's "Pick a time" and "Next you pick a time on our calendar. No
   * pitch, no pressure." come back with the calendar, once HubSpot is set
   * up. "Book a 20-minute call" is a Rule 3.1 button (#81).
   */
  submit: "Book a 20-minute call",
  next: "Next we email you to set a time. No pitch, no pressure.",
} as const;

/** The form value a step button picks: Step 1 is `step_1`. */
export function stepChoiceOf(step: StepNumber): StepChoice {
  return `step_${step}`;
}

/** A step answer as the visitor saw it: "Step 1 · AI Strategy & Setup" or "Not sure yet". */
export function stepChoiceLabel(choice: StepChoice): string {
  return MODAL_CALL.steps.find((option) => option.value === choice)?.label ?? choice;
}

export interface ModalOption<V extends string> {
  readonly value: V;
  readonly label: string;
}

type ProjectTypeValue = ProjectType | typeof EXPLORING;
type ReadinessValue = (typeof READINESS_VALUES)[number] | typeof EXPLORING;
type AuthorityValue = (typeof AUTHORITY_VALUES)[number];
type ValidationValue = (typeof VALIDATION_VALUES)[number];

/** DORMANT since #82: the email-first form's step 2 questions. */
export const MODAL_QUESTIONS = {
  project_type: {
    question: "What do you need built or improved?",
    /**
     * Two offerings, agentic first (decision-log #53). The stored
     * values are unchanged: `rescue` and `partnership` are now ways
     * into AI Product Development rather than offers of their own, and
     * the lead record keeps telling them apart. Labels are owner copy
     * (2026-10-15); "I'm still exploring" is unchanged.
     */
    options: [
      { value: "agentic", label: "AI agents for the work my business already does" },
      { value: "new_product", label: "A new product built from scratch" },
      { value: "rescue", label: "Finishing a product someone else started" },
      { value: "partnership", label: "Ongoing help with a live product" },
      { value: "exploring", label: "I'm still exploring" },
    ] as const satisfies readonly ModalOption<ProjectTypeValue>[],
  },
  readiness: {
    question: "When are you looking to start?",
    options: [
      { value: "now", label: "Ready now" },
      { value: "soon", label: "Within 1–3 months" },
      { value: "exploring", label: "Just exploring" },
    ] as const satisfies readonly ModalOption<ReadinessValue>[],
  },
  authority: {
    question: "Can you make the decision to move on this?",
    options: [
      { value: "full", label: "Yes, it's my call" },
      { value: "shared", label: "Shared decision" },
      { value: "none", label: "No — I'd need buy-in" },
    ] as const satisfies readonly ModalOption<AuthorityValue>[],
  },
  validation: {
    question: "Are you open to validating the idea before we build?",
    options: [
      { value: "validated", label: "Already validated" },
      { value: "willing", label: "Yes — that's why I'm here" },
      { value: "build_first", label: "I just want it built" },
    ] as const satisfies readonly ModalOption<ValidationValue>[],
  },
} as const;

/**
 * DORMANT since #82 (the call form's fields are `MODAL_CALL.fields`).
 * The visitor's fields and their labels. Step 1 asks `firstName`,
 * `lastName` and `email` (#65, amended 2026-10-21: all required); the
 * contact step (Business Rules 1.5), the last screen of step 2, asks
 * `company` and `details`, both optional. `name` labels the two names
 * joined, as the Sheet, Nate's alerts and the Asana task show them.
 * First and last name are builder DRAFT labels (2026-10-21).
 */
export const MODAL_CONTACT = {
  fields: {
    firstName: { label: "First name", required: true, maxLength: 50 },
    lastName: { label: "Last name", required: true, maxLength: 50 },
    name: { label: "Name" },
    email: { label: "Email", required: true },
    company: { label: "Company", required: false },
    details: { label: "Tell us about it", required: false, maxLength: 1000 },
  },
  submit: "Let's See if We're a Fit",
} as const;

/**
 * DORMANT since #82. Step 1, the quick door (Rule 1.7; email-first since decision-log #65,
 * amended 2026-10-21): first name, last name, email and at least one of
 * the two offerings, nothing else. Submitting it saves the lead;
 * everything else is step 2. Heading, label, options and submit are
 * unchanged. `body` was owner copy ("Your email and what you need"); it
 * now names the name too, a builder DRAFT pending owner approval.
 */
export const MODAL_QUICK = {
  heading: "Tell us what you need.",
  body: "The short version. Your name, your email and what you need. We'll take it from there.",
  /** Label for the needs selector: at least one box, both is fine (#65). */
  messageLabel: "What do you need?",
  /**
   * Multi-select options replacing the free-text line (Sprint 03 adhoc).
   * Stored as `project_types` and written to the Sheet's existing
   * `project_type` column as a delimited list. At least one is required
   * since #65.
   *
   * **The two offerings, agentic first (decision-log #53).** Owner copy
   * (2026-10-15). The stored values are unchanged, so no lead data
   * migrates: Agentic System Integration stores as `agentic` and AI
   * Product Development as `new_product`. Product Completion and Product
   * Support left the door with their offers; `rescue` and `partnership`
   * stay in the schema, where the qualifier still sends them. The two
   * combine freely, so the mutual-exclusion rule the old pair needed
   * (new product against completion) is gone with it.
   */
  needsOptions: [
    { value: "agentic", label: "Agentic system integration" },
    { value: "new_product", label: "AI product development" },
  ],
  /**
   * Shown under the boxes when step 1 is sent with none checked. Builder
   * DRAFT pending owner approval (#65; Part B has no line for it).
   */
  needsRequired: "Pick at least one.",
  /** Submit CTA (Rule 3.1 set). */
  submit: "Talk to Us",
} as const;

/**
 * DORMANT since #82. Step 2 (decision-log #65): shown once step 1 has saved the lead. The
 * heading and body sit above the first question; `skip` is on every
 * step 2 screen and lands on the success screen. Owner copy (#65).
 */
export const MODAL_STEP2 = {
  heading: "Got it. Want to tell us more?",
  body: "All optional. A few answers help us show up to the first call ready. Skip it and we'll still be in touch.",
  skip: "Skip for now",
} as const;

/**
 * DORMANT since #82: a CTA now picks a step (`StepNumber`) instead.
 * A quick-door "What do you need?" value: one of the options above.
 */
export type QuickNeed = (typeof MODAL_QUICK.needsOptions)[number]["value"];

/**
 * Escape hatch (Rule 2.6): visible at every step, always a plain
 * mailto — never a form.
 */
export const MODAL_ESCAPE_HATCH = {
  prompt: "Prefer email?",
  email: "hello@nextsketch.com",
} as const;

/**
 * DORMANT since #82: the call form has no off-ramp ("Not sure yet" is
 * an answer, D10).
 * Off-ramp (Rules 2.1–2.2): a success state for the business, not an
 * error state. Since #65 it is step 2's ending when a visitor answers
 * "I'm still exploring" or "Just exploring": the answer is already
 * recorded on the lead, so the off-ramp's own email capture ("Stay in
 * Touch") and its confirmation screen are retired. Opening line per Rule
 * 2.2; body and closing approved as canonical (decision-log #3).
 */
export const MODAL_OFF_RAMP = {
  headline: "You're not ready for this yet — and that's the right read.",
  body: "We work with people who have a real problem to solve and the authority to move on it. Still exploring is a fine place to be — it's just not where we add value. When you're ready to build, come back. We'll be here.",
  closing: "Until then, the door stays open:",
} as const;

/**
 * Success screen (UX spec §Qualification modal). Builder DRAFT since
 * #82: the call form saves the lead, then says how the time gets set.
 * Calls are booked by email until the calendar sprint (#84), so this
 * stays until the calendar takes its place, once HubSpot is set up. It
 * no longer promises a reply "within two business days" (#82).
 */
export const MODAL_SUCCESS = {
  headline: "Got it. Your request is in.",
  body: "We'll email you to set a time for the call.",
} as const;

/**
 * Failure fallback (Rule 2.7): submission failure shows the escape
 * hatch with composed answers preserved on screen. The em dashes came
 * out with #82 (#19; the V4 notes say none anywhere): builder DRAFT
 * punctuation, the words unchanged.
 */
export const MODAL_FAILURE = {
  headline: "That didn't go through. Your answers are safe.",
  body: "Something failed on our end, not yours. Your answers are below. Send them to us directly and we'll pick it up from there.",
} as const;

export const MODAL_NAV = {
  back: "Back",
  next: "Next",
  close: "Close",
} as const;

/**
 * DORMANT since #82.
 * Contact-step heading — Business Rules 1.5 names only the fields;
 * no canonical heading exists for the step. DRAFT in brand voice
 * pending owner approval, see
 * briefs/build-notes/06-qualification-modal.md.
 */
export const MODAL_CONTACT_HEADING = "Last step — where do we reach you?";

/**
 * DORMANT since #82 (one screen, no progress meter).
 * Screen-reader step announcement for the progress dots (sr-only;
 * the NAV.menu microcopy pattern). DRAFT pending owner approval.
 */
export const MODAL_PROGRESS = {
  step: (current: number, total: number): string =>
    `Step ${current} of ${total}`,
} as const;

/**
 * Subject line for the failure-fallback mailto (Rule 2.7): the link
 * carries the visitor's composed answers in the body so a failed
 * submit is one click from recovery. Builder DRAFT, reworded for the
 * call form by #82 (and no em dash).
 */
export const MODAL_FAILURE_SUBJECT = "Call request: my answers";
