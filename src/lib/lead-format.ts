import { LEAD_ALERT, LEAD_GUIDE_ALERT } from "@/content/email";
import { guideBySlug, UNNAMED_GUIDE, type Guide } from "@/content/guide";
import { stepChoiceLabel } from "@/content/modal";
import type { CallPayload, GuidePayload, LeadPayload, PersonPayload } from "@/lib/schema";

/**
 * The guide a sign-up asked for (#93): the one its `guide` slug names,
 * or, when it names none (a page cached from before #93),
 * `UNNAMED_GUIDE`, The Small Business Guide to AI (#96 split it from the
 * pop-up's guide, which is now the newest). The schema already refused
 * an unknown slug.
 */
export function guideOf(payload: GuidePayload): Guide {
  return (payload.guide !== undefined && guideBySlug(payload.guide)) || UNNAMED_GUIDE;
}

/**
 * Lead formatting (Sprint 02 Unit 02; extended Unit 04; one short call
 * form and one person, one lead since decision-log #82 and #83) turns
 * a validated payload into the human-readable shapes the durable
 * destinations record: one Google Sheet row (or the upsert that keeps
 * one row per person) and one Asana task. Pure: no I/O, no env, no
 * secrets, so it stays easy to reason about and the notify module
 * reuses `leadSignal` and the labels without forking the destination
 * code.
 *
 * Three kinds:
 *   • a call request (`call`, #82): the step the visitor picked, as the
 *     label they saw, in "Project / Needs"; their company in "Company";
 *     their note in "Details". Sent as an upsert (#83): a repeat email
 *     updates that person's row instead of adding one.
 *   • a guide sign-up (`guide`, #76): a name and an email, `lead_type:
 *     guide` and `[Guide lead]`. An upsert too, since #83.
 *   • a waitlist entry (#58): not a lead, appended as before under
 *     `[Waitlist]`, and never an Asana task (owner direction,
 *     2026-10-15).
 *
 * The step label is read from the form's own copy (`stepChoiceLabel`),
 * so the Sheet says exactly what the visitor saw. The email-first form's
 * kinds (`quick`, `followup`) and their labels retired with #82; rows
 * they wrote keep their values.
 */

export type LeadType = "call" | "waitlist" | "guide";

export interface LeadSignal {
  /** Taxonomy §4 lead type. */
  readonly type: LeadType;
  /** The label that leads the Sheet's Signal cell, the task and the alert subject. */
  readonly label: string;
}

/**
 * The waitlist band's signal label (decision-log #58). Deliberately not
 * a lead label: a waitlist entry is interest in a product that does not
 * exist yet, and the brief asks that Nate can tell it from a lead at a
 * glance in the Sheet and the alert subject.
 */
export const WAITLIST_SIGNAL = "[Waitlist]";

/**
 * The free guide card's signal label (decision-log #76): a lead, so the
 * label says so, and a guide lead, so Nate can tell it from a call
 * request in the Sheet, the Asana task and the alert subject.
 */
export const GUIDE_SIGNAL = "[Guide lead]";

/**
 * A call request's signal label (decision-log #82). Builder DRAFT. No
 * em dash (#19), unlike the email-first form's `[Lead — …]` family.
 */
export const CALL_SIGNAL = "[Call request]";

/** The lead type and label for each kind (Taxonomy §4). */
export function leadSignal(payload: LeadPayload): LeadSignal {
  switch (payload.kind) {
    case "call":
      return { type: "call", label: CALL_SIGNAL };
    case "guide":
      return { type: "guide", label: GUIDE_SIGNAL };
    case "waitlist":
      return { type: "waitlist", label: WAITLIST_SIGNAL };
  }
}

/**
 * What an upsert says this person asked for (#83): "call" or "guide";
 * since #94 a guide by its slug, "guide:<slug>" (a plain "guide" is a row
 * from before, meaning The Small Business Guide to AI).
 */
export type AskKind = "call" | "guide" | `guide:${string}`;

/** A value the Sheet's Asked For may hold (#94): "call", "guide" or "guide:<slug>". */
export function isAskKind(value: unknown): value is AskKind {
  return (
    value === "call" ||
    value === "guide" ||
    (typeof value === "string" && /^guide:[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
  );
}

/** The first word of the name the visitor typed, for a greeting. */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

/**
 * The flat, human-scannable record for one "Inbound Leads" Sheet row.
 * Keys are stable so the owner's Apps Script maps them to columns;
 * labels (not raw enum values) are used so the row reads the way the
 * form did. `capturedAt` is an ISO timestamp stamped at delivery time
 * (kept out of this pure module). The same twelve keys for every kind,
 * so the script's mapping never branches; the qualifier columns
 * (readiness, authority, validation) and the lead ID stay empty since
 * #82, and rows the email-first form wrote keep theirs.
 */
export function toSheetRecord(
  payload: LeadPayload,
  capturedAt: string,
): Record<string, string> {
  const signal = leadSignal(payload);
  return {
    timestamp: capturedAt,
    lead_type: signal.type,
    signal: signal.label,
    name: payload.kind === "waitlist" ? "" : payload.name,
    email: payload.email,
    company: payload.kind === "call" ? payload.company : "",
    project_type: payload.kind === "call" ? stepChoiceLabel(payload.step) : "",
    readiness: "",
    authority: "",
    validation: "",
    // A call's note; since #94 a guide sign-up's guide ("Guide: The Small
    // Business Guide to AI"), which the script adds under the old Details
    // with its date on a repeat, so the row lists every guide taken.
    details:
      payload.kind === "call"
        ? (payload.details ?? "")
        : payload.kind === "guide"
          ? `${LEAD_GUIDE_ALERT.guideLabel}: ${guideOf(payload).title}`
          : "",
    lead_id: "",
  };
}

/**
 * The body a call request or a guide sign-up sends the Sheet (#83): the
 * row record plus `action: "upsert"` and what this person is asking for.
 * The script updates the row that already has this email, or appends
 * one, and answers what the person had asked for before, which is how
 * nobody gets the same email twice. A script older than #83 ignores the
 * action and appends the record as a row, so a lead is never lost.
 *
 * **A guide sign-up also names its guide (#94)**, `guide: <slug>`, so the
 * script records "guide:<slug>" in Asked For and the one-email rule
 * counts per guide. `asked_for` stays "guide", so a script older than
 * #94 ignores the extra key and records a plain "guide", as before:
 * nothing fails whichever is deployed first.
 */
export function toSheetUpsert(
  payload: PersonPayload,
  capturedAt: string,
): Record<string, string> {
  return {
    action: "upsert",
    asked_for: payload.kind,
    ...(payload.kind === "guide" ? { guide: guideOf(payload).slug } : {}),
    ...toSheetRecord(payload, capturedAt),
  };
}

/**
 * What this request is, as Asked For records it (#94): "call", or
 * "guide:<slug>" for the guide asked for.
 */
export function askedValue(payload: PersonPayload): AskKind {
  return payload.kind === "call" ? "call" : `guide:${guideOf(payload).slug}`;
}

/**
 * Has this person asked for this before? (#83, per guide since #94.) A
 * call: "call" is listed. A guide: "guide:<its slug>" is listed, or, for
 * The Small Business Guide to AI only, a plain "guide": every row
 * written before #94 (or by a script older than it) meant that guide,
 * the only one there was.
 */
export function askedBefore(payload: PersonPayload, before: readonly AskKind[]): boolean {
  const value = askedValue(payload);
  if (before.includes(value)) return true;
  return payload.kind === "guide" && guideOf(payload).slug === UNNAMED_GUIDE.slug && before.includes("guide");
}

/**
 * The Asana task for one call request or guide sign-up: a scannable
 * title carrying the signal and the name, and notes with the contact
 * details, what they asked for and the capture timestamp. A repeat gets
 * a task of its own: Asana is best-effort, and the Sheet is the one row
 * per person.
 */
export function toAsanaTask(
  payload: PersonPayload,
  capturedAt: string,
): { name: string; notes: string } {
  const signal = leadSignal(payload);
  if (payload.kind === "guide") {
    // A guide lead (#76): who, and what they asked for.
    const notes = [
      `Captured: ${capturedAt}`,
      "",
      `Name:    ${payload.name}`,
      `Email:   ${payload.email}`,
      "",
      `${LEAD_GUIDE_ALERT.guideLabel}: ${guideOf(payload).title}`,
    ].join("\n");
    return { name: `${signal.label} ${payload.name}`, notes };
  }
  const step = stepChoiceLabel(payload.step);
  const notes = [
    `Captured: ${capturedAt}`,
    "",
    `${LEAD_ALERT.nameLabel}:    ${payload.name}`,
    `${LEAD_ALERT.emailLabel}:   ${payload.email}`,
    `${LEAD_ALERT.companyLabel}: ${payload.company}`,
    `${LEAD_ALERT.stepLabel}:    ${step}`,
    ...(payload.details ? ["", `${LEAD_ALERT.noteLabel}: ${payload.details}`] : []),
  ].join("\n");
  return { name: `${signal.label} ${payload.name}, ${step}`, notes };
}

/** The call request's lines for an alert or a fallback, in form order. */
export function callLines(payload: CallPayload): { label: string; text: string }[] {
  return [
    { label: LEAD_ALERT.nameLabel, text: payload.name },
    { label: LEAD_ALERT.emailLabel, text: payload.email },
    { label: LEAD_ALERT.companyLabel, text: payload.company },
    { label: LEAD_ALERT.stepLabel, text: stepChoiceLabel(payload.step) },
    ...(payload.details ? [{ label: LEAD_ALERT.noteLabel, text: payload.details }] : []),
  ];
}
