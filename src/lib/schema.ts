import { z } from "zod";
import { guideBySlug } from "@/content/guide";

/**
 * Lead payloads — the de-facto data contract (docs/07-technical-spec.md
 * §Data model). Shared client/server.
 *
 * A payload is a discriminated union on `kind`:
 *   • "call": the call form (decision-log #82, V4): which step,
 *     name, work email and company, all required, and an optional note.
 *     This is the lead: it is saved first, Nate is alerted every time,
 *     and the visitor gets one email the first time they ask for a call
 *     (one person, one lead, #83).
 *   • "waitlist" — the Services waitlist band (decision-log #58): an
 *     email and nothing else. Not a lead; it rides the same seam so it
 *     gets the same durable record, guards and failure fallback.
 *   • "guide" — the free guide card (decision-log #76): a name and an
 *     email for the guide. A lead, recorded and alerted like a call
 *     request, with the guide email in place of the call email.
 *
 * The server re-validating with these schemas (POST /api/qualify) is what
 * keeps the guards un-bypassable by a direct POST: the honeypot (`_hp`)
 * and minimum-time (`_t`) anti-bot guards (Business Rules 2.8) sit on
 * every kind.
 *
 * **Retired by #82:** the email-first form's two kinds, `quick` (step 1:
 * first and last name, email, the two offerings) and `followup` (step 2:
 * the four qualifier answers on the same lead, #65). The values below
 * that they stored stay exported, because rows in the Sheet still hold
 * their labels and the dormant step 2 copy in `src/content/modal.ts` is
 * typed by them.
 */

/**
 * Canonical project_type values (docs/06-taxonomy.md §3). Stored by the
 * retired form (#65) and still typing its dormant copy.
 */
export const PROJECT_TYPE_VALUES = [
  "new_product",
  "rescue",
  "agentic",
  "partnership",
] as const;

/** The canonical project type as a type (dormant since #82). */
export type ProjectType = (typeof PROJECT_TYPE_VALUES)[number];

/** Q1 and Q2's off-ramp answer (Rule 2.1), stored on a step 2 lead (#65). */
export const EXPLORING = "exploring";

/** Q2 to Q4 answer values (docs/06-taxonomy.md §3), dormant since #82. */
export const READINESS_VALUES = ["now", "soon"] as const;
export const AUTHORITY_VALUES = ["full", "shared", "none"] as const;
export const VALIDATION_VALUES = ["validated", "willing", "build_first"] as const;

/**
 * The call form's answer to "Which step are you looking at?" (#82):
 * one of the three steps or "Not sure yet". Required: "Not sure yet"
 * counts as an answer (sprint decision D10). The Sheet stores the label
 * the visitor saw ("Step 1 · AI Strategy & Setup"), never this value.
 */
export const STEP_CHOICES = ["step_1", "step_2", "step_3", "not_sure"] as const;

export type StepChoice = (typeof STEP_CHOICES)[number];

/** Anti-bot guards every entry carries (Business Rules 2.8). */
const botGuards = {
  /** Honeypot (Business Rules 2.8): absent or empty, anything else rejects. */
  _hp: z.literal("").optional(),
  /**
   * Milliseconds since the form was shown — the modal opening, or the
   * waitlist band mounting (Business Rules 2.8): sub-3s completions
   * reject.
   */
  _t: z.number().int().min(3000),
};

/**
 * The page the form was sent from (decision-log #100): its address and
 * its title, which HubSpot records as where the lead came from. The
 * browser adds it at the submit seam (`submitQualification`); the
 * visitor never sees it, and neither the Sheet nor Asana reads it.
 * **Lenient on purpose:** a missing or malformed value is dropped
 * (`catch`), never a reason to refuse a lead.
 */
const pageContext = {
  page: z
    .object({
      url: z.string().max(2048),
      title: z.string().max(512),
    })
    .optional()
    .catch(undefined),
};

/**
 * The call form (#82): which step, name, work email and company, all
 * required, and an optional note about what the team does by hand.
 */
export const callPayloadSchema = z.object({
  kind: z.literal("call"),
  step: z.enum(STEP_CHOICES),
  name: z.string().trim().min(1).max(100),
  email: z.email(),
  company: z.string().trim().min(1).max(100),
  details: z.string().trim().min(1).max(1000).optional(),
  ...botGuards,
  ...pageContext,
});

/**
 * The waitlist band (decision-log #58): an email for the installable
 * product, and the same anti-bot guards as every door. No name, no
 * answers, no message.
 */
export const waitlistPayloadSchema = z.object({
  kind: z.literal("waitlist"),
  email: z.email(),
  ...botGuards,
  ...pageContext,
});

/**
 * The free guide card (decision-log #76): a name and an email, both
 * required, for "The Small Business Guide to AI", and the same anti-bot
 * guards as every door, timed from when the card appeared. A lead in
 * its own right, recorded and alerted like a call request, under its
 * own label (`[Guide lead]`). Since #83 a sign-up from an email already
 * in the Sheet updates that person's row.
 */
export const guidePayloadSchema = z.object({
  kind: z.literal("guide"),
  /**
   * Which guide (#93): a slug in `GUIDES`, so the guide email names and
   * links the guide asked for, and Nate's alert and the Asana task say
   * which. Optional so a page cached from before #93 still saves; a
   * sign-up that names none is for The Small Business Guide to AI
   * (`UNNAMED_GUIDE`).
   * An unknown slug fails validation, like any other bad field.
   */
  guide: z
    .string()
    .refine((slug) => guideBySlug(slug) !== undefined, "Unknown guide")
    .optional(),
  name: z.string().trim().min(1).max(100),
  email: z.email(),
  ...botGuards,
  ...pageContext,
});

/**
 * Every entry — the contract the endpoint and the delivery seam validate
 * against. Discriminated on `kind` so the right shape is enforced and a
 * direct POST can't smuggle one kind's fields past another's guards.
 */
export const leadPayloadSchema = z.discriminatedUnion("kind", [
  callPayloadSchema,
  waitlistPayloadSchema,
  guidePayloadSchema,
]);

export type CallPayload = z.infer<typeof callPayloadSchema>;
export type WaitlistPayload = z.infer<typeof waitlistPayloadSchema>;
export type GuidePayload = z.infer<typeof guidePayloadSchema>;
export type LeadPayload = z.infer<typeof leadPayloadSchema>;
/** The kinds that are one person's lead, kept to one Sheet row each (#83). */
export type PersonPayload = CallPayload | GuidePayload;
