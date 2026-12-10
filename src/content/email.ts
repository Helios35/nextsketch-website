/**
 * Lead-notification email copy (Sprint 02 Unit 03 — notify). Two
 * messages fire on every successful capture (after the lead is durably
 * recorded, Unit 02): an email to the visitor and an alert to Nate.
 * Since decision-log #83 the visitor's email goes only the first time
 * that person asks for that thing (a call or the guide); Nate's alert
 * goes every time.
 *
 * Copy lives here, not in the sender module, so it sits on the same
 * `src/content/*` surface the banned-terms gate scans (project-setup
 * "copy is code") and edits stay one place. Brand voice per Brand
 * Philosophy §8; the call email says nothing the form's success screen
 * contradicts (`MODAL_SUCCESS`, #82), so the email can't contradict the
 * screen the visitor just saw.
 *
 * DRAFT — new copy is a spec change (no canonical email copy exists in
 * Messaging Kit §05). Pending owner approval and flagged for the Sprint
 * 03 doc audit (see briefs/build-notes/11-notify.md). The signal prefix
 * is composed at send time, not stored here.
 *
 * Since decision-log #82 (V4) the modal is one short call form: the
 * call email goes out once per person, and the email-first form's
 * auto-reply (#65) is replaced by it. Its follow-up alert is dormant.
 */

/**
 * The call email (decision-log #82, V4): the one email a visitor gets
 * the first time they ask for a call, sent once the request is in the
 * Sheet. It replaces the email-first form's auto-reply, which promised
 * a reply "within two business days". A repeat request from the same
 * email gets none (one person, one lead, #83). Calls are booked by
 * email until the calendar sprint (#84), so the body asks for a few
 * times that work, and Nate sets the call by reply. The body line is
 * owner copy (#84); the subject, greeting, openings and sign-off are
 * builder DRAFT pending owner approval. No em dashes (#19).
 */
export const LEAD_CALL_EMAIL = {
  subject: "Your 20-minute call with NextSketch",
  /** Greeting; the first word of the name the form asks, resolved at send time. */
  greeting: (firstName: string): string => `Hi ${firstName},`,
  /** The opening line, naming the step the visitor picked. */
  opening: (stepLabel: string): string =>
    `Thanks for asking for a 20-minute call. We'll start the call with ${stepLabel}.`,
  /** The opening when they picked "Not sure yet". */
  openingNotSure: "Thanks for asking for a 20-minute call. We'll help you pick the right step on the call.",
  body: [
    "Reply to this email with a few times that work and we'll set it up.",
  ],
  signoff: "Nate, NextSketch",
} as const;

/**
 * Real-time alert to Nate, on every call request and guide sign-up (#82,
 * #83: Nate is alerted every time someone asks for a call, repeats
 * included). The subject carries the signal label (composed at send time
 * via `leadSignal`); the body carries the contact details and the answer
 * so Nate can respond without digging. Reply-to is set to the lead's
 * address at send time, so one reply reaches them directly. The labels
 * and the repeat lines are builder DRAFT.
 */
export const LEAD_ALERT = {
  intro: "New lead from the NextSketch site.",
  replyHint: "Reply to this email to reach the lead directly.",
  /** Section heading above the qualification answers (dormant since #82). */
  answersHeading: "Answers",
  /** Label for the capture timestamp line. */
  capturedLabel: "Captured",
  /** Label for the ID the Sheet row carries (dormant since #82: no step 2 attaches to a lead). */
  leadIdLabel: "Lead ID",
  /** The call request's lines (#82). */
  nameLabel: "Name",
  emailLabel: "Email",
  companyLabel: "Company",
  stepLabel: "Step",
  noteLabel: "Note",
  /** Subject tag when this person asked for the same thing before (#83). */
  repeatTag: "(again)",
  /**
   * The line that says the person was already in the Sheet (#83), naming
   * what they had asked for: "a call", "the guide" or both.
   */
  repeatLine: (asked: string): string =>
    `Already in the Sheet (asked for ${asked} before). Their row was updated, not added.`,
  askedCall: "a call",
  askedGuide: "the guide",
} as const;

/**
 * DORMANT since #82 (the call form has no step 2).
 * Nate's follow-up alert when step 2 adds answers to a lead (#65): one
 * short email pointing at the lead step 1 already alerted, by its name,
 * email and lead ID. The subject is the recomputed signal, the name and
 * `subjectTag`. Builder DRAFT pending owner approval.
 */
export const LEAD_FOLLOWUP_ALERT = {
  intro: "More from a lead already in the Sheet. Same Lead ID, same row.",
  subjectTag: "(follow-up)",
} as const;

/**
 * The guide email (decision-log #76): the one email a free guide lead
 * gets, in place of the auto-reply, sent once the lead is in the Sheet.
 * A link to the guide, never an attachment. Owner copy (the free guide
 * brief, Part B), word for word but for the sign-off. Reply-to is the
 * brand inbox, so "just reply to this email" reaches Nate.
 */
export const LEAD_GUIDE_EMAIL = {
  /**
   * Since #93 every guide has one email, written around the guide asked
   * for: the subject and opening name it (for The Small Business Guide to
   * AI they read exactly as Part B wrote them), the link is its PDF, and
   * the line after the link is the guide's own `emailPointer`
   * (`src/content/guide.ts`). The closing line below is the same for all.
   */
  subject: (guideTitle: string): string => `Your copy of ${guideTitle}`,
  /**
   * The paragraph the link closes. Greets the first word of the name the
   * visitor typed (the card asks one Name, the auto-reply greets a first
   * name), and the link label follows the colon.
   */
  opening: (firstName: string, guideTitle: string): string =>
    `Hi ${firstName}, here's your copy of ${guideTitle}:`,
  linkLabel: "Download the guide",
  /** After the guide's pointer line. */
  body: ["Want help with the rest? Just reply to this email."],
  /**
   * DRAFT: Part B signs "Nate, Next Sketch". The brand is one word in all
   * copy (Rule 3.3, Taxonomy §8; "Next Sketch" is the legal line only).
   */
  signoff: "Nate, NextSketch",
} as const;

/**
 * Nate's alert for a guide lead (#76): the usual lead alert, plus one
 * line naming what the visitor asked for. Builder DRAFT.
 */
export const LEAD_GUIDE_ALERT = {
  guideLabel: "Guide",
} as const;
