import { Resend } from "resend";

import { SITE } from "@/content/copy";
import {
  LEAD_ALERT,
  LEAD_CALL_EMAIL,
  LEAD_GUIDE_ALERT,
  LEAD_GUIDE_EMAIL,
} from "@/content/email";
import { GUIDE_OFFER, guideBySlug, UNNAMED_GUIDE } from "@/content/guide";
import { stepChoiceLabel } from "@/content/modal";
import type { Delivery } from "@/lib/lead-delivery";
import {
  type AskKind,
  askedBefore,
  callLines,
  firstName,
  guideOf,
  leadSignal,
} from "@/lib/lead-format";
import type {
  CallPayload,
  GuidePayload,
  LeadPayload,
  WaitlistPayload,
} from "@/lib/schema";

/**
 * Lead notification (Sprint 02 Unit 03, notify). Fires up to two
 * emails via Resend (already installed; Decision 3) on every successful
 * capture:
 *
 *   • An email to the visitor: the call email for a call request
 *     (decision-log #82), the guide email for a guide sign-up (#76).
 *     **Once per person per kind (#83):** the Sheet's upsert reports
 *     what this person had asked for before, and a repeat of the same
 *     thing gets no second email. Reply-to is the brand inbox so a reply
 *     reaches Nate.
 *   • Alert to Nate, **every time**: the signal in the subject (tagged
 *     "(again)" on a repeat) and the contact details and answer in the
 *     body, plus a line when the person was already in the Sheet.
 *     Reply-to is the lead's address so one reply reaches them directly.
 *
 * A waitlist entry (decision-log #58) gets the alert only: no
 * auto-reply, because the band's on-page confirmation is the whole
 * acknowledgement.
 *
 * A free guide lead (decision-log #76) gets the guide email: one email
 * with a link to the guide, never an attachment. Nate gets his usual
 * alert under `[Guide lead]`. The link is built from the origin the
 * visitor submitted from, which the route passes in, so it points at
 * the host that served them.
 *
 * The email-first form's auto-reply and step 2 follow-up alert (#65)
 * retired with #82; their copy is dormant in `src/content/email.ts`.
 *
 * Best-effort by contract (brief Outcome 4): this is invoked from the
 * route via `after()`, so it runs *after* the response is sent and
 * *only* once the lead is durably recorded (Unit 02). An email failure
 * can therefore never block or reverse a capture — the lead is already
 * safe. Failures are logged, never thrown back into the request.
 *
 * Resilient to a missing branded domain (Decision 3): if
 * `LEAD_FROM_EMAIL` (the verified sender) isn't set yet, sending falls
 * back to Resend's interim onboarding sender so email works on launch
 * day with no hard DNS dependency.
 *
 * Server-only: reads `RESEND_API_KEY` / `NOTIFY_EMAIL` / `LEAD_FROM_EMAIL`
 * (no `NEXT_PUBLIC_` prefix) — must never reach the client.
 */

/**
 * Resend's shared onboarding sender — works the moment an API key
 * exists, before any domain is verified (Decision 3 interim path).
 * Note: while sending from this shared domain, Resend may restrict
 * delivery of the lead auto-reply to the account's own verified
 * address; Nate's alert (to `NOTIFY_EMAIL`) is unaffected. Full
 * arbitrary-recipient delivery follows domain verification — owner-owned.
 */
const INTERIM_SENDER = "NextSketch <onboarding@resend.dev>";

/** Escape user-supplied text before it lands in the HTML email body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Safe text for a Resend send error: the typed code, status, and
 * message only — never a raw object whose chain could carry sensitive
 * detail into the Vercel logs (secrets rule, mirrors lead-delivery).
 */
function describeSendError(error: {
  name: string;
  statusCode: number | null;
  message: string;
}): string {
  return `${error.name} (${error.statusCode ?? "—"}): ${error.message}`;
}

/** Pick the verified branded sender if set, else the interim sender. */
function resolveSender(): { from: string; branded: boolean } {
  const branded = process.env.LEAD_FROM_EMAIL?.trim();
  if (branded) return { from: branded, branded: true };
  return { from: INTERIM_SENDER, branded: false };
}

/**
 * A Resend client and sender, or `null` (logged) when no API key is set:
 * every send is best-effort, so a missing key skips email and never
 * touches a capture that already succeeded.
 */
function resolveMailer(): { resend: Resend; from: string } | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "lead-notify: RESEND_API_KEY not set — skipping the lead auto-reply and Nate's alert (best-effort; the lead is already durably captured). Set it in Vercel env (sprint plan owner setup checklist).",
    );
    return null;
  }
  const { from, branded } = resolveSender();
  if (!branded) {
    console.warn(
      "lead-notify: LEAD_FROM_EMAIL not set — sending from Resend's interim onboarding sender (Decision 3). Set LEAD_FROM_EMAIL to the verified branded sender once DNS is verified.",
    );
  }
  return { resend: new Resend(apiKey), from };
}

export async function notifyLead(
  payload: LeadPayload,
  /** What the Sheet reported: a new row, and what the person asked for before (#83). */
  delivery: Delivery,
  /** The origin the visitor submitted from; the guide email links there. */
  origin: string,
): Promise<void> {
  const mailer = resolveMailer();
  if (mailer === null) return;
  const { resend, from } = mailer;

  const capturedAt = new Date().toISOString();
  // A repeat of the same thing gets no second visitor email (#83); for a
  // guide, the same guide (#94), so a new guide still gets its email.
  const askedAlready =
    payload.kind !== "waitlist" && askedBefore(payload, delivery.askedBefore);

  // Send both concurrently; `allSettled` so one failing can never stop
  // the other (mirrors lead-delivery). Both are best-effort. The
  // waitlist band sends no visitor email (decision-log #58): its on-page
  // confirmation is the whole acknowledgement. A repeat request sends
  // none either. Either slot resolves as nothing to send rather than as
  // a failure. Nate's alert always fires.
  const [visitorEmail, alert] = await Promise.allSettled([
    payload.kind === "waitlist" || askedAlready
      ? Promise.resolve(true)
      : payload.kind === "guide"
        ? sendGuideEmail(resend, from, payload, origin)
        : sendCallEmail(resend, from, payload),
    payload.kind === "waitlist"
      ? sendWaitlistAlert(resend, from, payload, capturedAt)
      : payload.kind === "guide"
        ? sendGuideAlert(resend, from, payload, capturedAt, delivery, askedAlready)
        : sendCallAlert(resend, from, payload, capturedAt, delivery, askedAlready),
  ]);

  if (visitorEmail.status === "rejected") {
    console.error("lead-notify: visitor email threw:", String(visitorEmail.reason));
  } else if (!visitorEmail.value) {
    console.error("lead-notify: visitor email (call email or guide email) NOT sent (see error above).");
  }
  if (alert.status === "rejected") {
    console.error("lead-notify: Nate alert threw —", String(alert.reason));
  } else if (!alert.value) {
    console.error("lead-notify: Nate alert NOT sent (see error above).");
  }
}

/**
 * The call email (#82): sent the first time a person asks for a call.
 * Names the step they picked, and asks for a few times that work:
 * calls are booked by email until the calendar sprint (#84). Reply-to
 * is the brand inbox (`SITE.email`) so the reply reaches Nate. Greets
 * the first word of the name the form asks.
 */
async function sendCallEmail(
  resend: Resend,
  from: string,
  payload: CallPayload,
): Promise<boolean> {
  const copy = LEAD_CALL_EMAIL;
  const greeting = copy.greeting(firstName(payload.name));
  const opening =
    payload.step === "not_sure"
      ? copy.openingNotSure
      : copy.opening(stepChoiceLabel(payload.step));

  const text = [greeting, "", opening, "", ...copy.body, "", copy.signoff].join("\n");

  const html = wrapHtml(
    [
      `<p>${escapeHtml(greeting)}</p>`,
      `<p>${escapeHtml(opening)}</p>`,
      ...copy.body.map((line) => `<p>${escapeHtml(line)}</p>`),
      `<p>${escapeHtml(copy.signoff)}</p>`,
    ].join("\n"),
  );

  const { error } = await resend.emails.send({
    from,
    to: payload.email,
    replyTo: SITE.email,
    subject: copy.subject,
    text,
    html,
  });

  if (error) {
    console.error("lead-notify: call email send error:", describeSendError(error));
    return false;
  }
  return true;
}

/**
 * What a person asked for before, for Nate's repeat line: "a call", and
 * since #94 each guide by its title ("a call and The Small Business Guide
 * to AI"). A plain "guide" is The Small Business Guide to AI (#94); a
 * slug no guide has any more reads as "the guide". Each is named once: a
 * row from before #94 can list that guide both ways ("guide,
 * guide:small-business-guide-to-ai").
 */
function askedPhrase(kinds: readonly AskKind[]): string {
  const names = kinds.map((kind) => {
    if (kind === "call") return LEAD_ALERT.askedCall;
    if (kind === "guide") return UNNAMED_GUIDE.title;
    return guideBySlug(kind.slice("guide:".length))?.title ?? LEAD_ALERT.askedGuide;
  });
  return [...new Set(names)].join(" and ");
}

/**
 * The alert's subject and repeat line for a person already in the Sheet
 * (#83): the subject is tagged "(again)" when they asked for the same
 * thing before, and the body says the row was updated, not added.
 */
function repeatParts(
  delivery: Delivery,
  askedAlready: boolean,
): { tag: string; lines: AlertLine[] } {
  return {
    tag: askedAlready ? ` ${LEAD_ALERT.repeatTag}` : "",
    lines:
      !delivery.created && delivery.askedBefore.length > 0
        ? [{ text: LEAD_ALERT.repeatLine(askedPhrase(delivery.askedBefore)) }]
        : [],
  };
}

/**
 * The guide email (#76): the one email a guide lead gets, in place of
 * the auto-reply. One paragraph closing on the link to the guide, never
 * an attachment; the PDF is served under its clean download name
 * (`next.config.ts`). Greets the first word of the name typed into the
 * card's one Name field. Reply-to is the brand inbox (`SITE.email`), so
 * "just reply to this email" reaches Nate.
 */
async function sendGuideEmail(
  resend: Resend,
  from: string,
  payload: GuidePayload,
  origin: string,
): Promise<boolean> {
  const copy = LEAD_GUIDE_EMAIL;
  // The guide asked for (#93): its title, its PDF and its pointer line.
  const guide = guideOf(payload);
  const link = new URL(guide.pdf, origin).toString();
  const opening = copy.opening(firstName(payload.name), guide.title);
  const body = [guide.emailPointer, ...copy.body];

  const text = [
    `${opening} ${copy.linkLabel} (${link}).`,
    "",
    ...body.flatMap((line) => [line, ""]),
    copy.signoff,
  ].join("\n");

  const html = wrapHtml(
    [
      `<p>${escapeHtml(opening)} <a href="${escapeHtml(link)}">${escapeHtml(copy.linkLabel)}</a>.</p>`,
      ...body.map((line) => `<p>${escapeHtml(line)}</p>`),
      `<p>${escapeHtml(copy.signoff)}</p>`,
    ].join("\n"),
  );

  const { error } = await resend.emails.send({
    from,
    to: payload.email,
    replyTo: SITE.email,
    subject: copy.subject(guide.title),
    text,
    html,
  });

  if (error) {
    console.error("lead-notify: guide email send error —", describeSendError(error));
    return false;
  }
  return true;
}

/**
 * Nate's alert for a guide lead (#76) under `[Guide lead]`, with the
 * guide in place of a step, and the repeat line when the person was
 * already in the Sheet (#83). Reply-to is the visitor, so one reply
 * reaches them.
 */
async function sendGuideAlert(
  resend: Resend,
  from: string,
  payload: GuidePayload,
  capturedAt: string,
  delivery: Delivery,
  askedAlready: boolean,
): Promise<boolean> {
  const to = notifyAddress();
  if (to === null) return false;
  const repeat = repeatParts(delivery, askedAlready);

  return sendToNate(resend, from, {
    to,
    replyTo: payload.email,
    subject: `${leadSignal(payload).label} ${payload.name}${repeat.tag}`,
    lines: [
      { text: LEAD_ALERT.intro },
      ...repeat.lines,
      { label: GUIDE_OFFER.fields.name.label, text: payload.name },
      { label: GUIDE_OFFER.fields.email.label, text: payload.email },
      { label: LEAD_GUIDE_ALERT.guideLabel, text: guideOf(payload).title },
      { label: LEAD_ALERT.capturedLabel, text: capturedAt },
      { text: LEAD_ALERT.replyHint },
    ],
    what: "guide alert",
  });
}

/**
 * Real-time alert to Nate for a call request (#82), every time, repeats
 * included (#83). The subject carries the signal label, the name and
 * the step, tagged "(again)" on a repeat; the body carries the name,
 * email, company, step and note, and the repeat line when the person
 * was already in the Sheet. Reply-to is the lead's address so one reply
 * reaches them directly.
 */
async function sendCallAlert(
  resend: Resend,
  from: string,
  payload: CallPayload,
  capturedAt: string,
  delivery: Delivery,
  askedAlready: boolean,
): Promise<boolean> {
  const to = notifyAddress();
  if (to === null) return false;
  const repeat = repeatParts(delivery, askedAlready);

  return sendToNate(resend, from, {
    to,
    replyTo: payload.email,
    subject: `${leadSignal(payload).label} ${payload.name}, ${stepChoiceLabel(payload.step)}${repeat.tag}`,
    lines: [
      { text: LEAD_ALERT.intro },
      ...repeat.lines,
      ...callLines(payload),
      { label: LEAD_ALERT.capturedLabel, text: capturedAt },
      { text: LEAD_ALERT.replyHint },
    ],
    what: "alert",
  });
}

/** Nate's inbox, or `null` (logged) when `NOTIFY_EMAIL` is not set. */
function notifyAddress(): string | null {
  const to = process.env.NOTIFY_EMAIL;
  if (!to) {
    console.error(
      "lead-notify: NOTIFY_EMAIL not set — cannot send Nate's alert (best-effort; the lead is already durably captured). Set it in Vercel env (sprint plan owner setup checklist).",
    );
    return null;
  }
  return to;
}

/**
 * One block of an alert body: a plain line, a labelled value, or the
 * answers list. Rendered once as text and once as escaped HTML, so the
 * two never say different things.
 */
type AlertLine =
  | { text: string; label?: string }
  | { heading: string; items: { question: string; answer: string }[] };

/** A label as it leads its value: "Email:", but "What do you need?" as is. */
function labelled(label: string): string {
  return /[?:]$/.test(label) ? label : `${label}:`;
}

/** Send one alert to Nate; false (logged) on a Resend error. */
async function sendToNate(
  resend: Resend,
  from: string,
  message: {
    to: string;
    replyTo: string;
    subject: string;
    lines: AlertLine[];
    what: string;
  },
): Promise<boolean> {
  // Consecutive labelled values read as one block (the contact lines);
  // everything else is its own paragraph.
  const text = message.lines
    .map((line, i) => {
      const block =
        "heading" in line
          ? [
              line.heading,
              ...line.items.map(({ question, answer }) => `${question}\n  → ${answer}`),
            ].join("\n")
          : line.label === undefined
            ? line.text
            : `${labelled(line.label)} ${line.text}`;
      const previous = message.lines[i - 1];
      if (i === 0) return block;
      const sameBlock =
        !("heading" in line) &&
        line.label !== undefined &&
        previous !== undefined &&
        !("heading" in previous) &&
        previous.label !== undefined;
      return `${sameBlock ? "\n" : "\n\n"}${block}`;
    })
    .join("");
  const html = wrapHtml(
    message.lines
      .map((line) =>
        "heading" in line
          ? [
              `<p><strong>${escapeHtml(line.heading)}</strong></p>`,
              "<ul>",
              ...line.items.map(
                ({ question, answer }) =>
                  `<li>${escapeHtml(question)}<br><strong>${escapeHtml(answer)}</strong></li>`,
              ),
              "</ul>",
            ].join("\n")
          : line.label === undefined
            ? `<p>${escapeHtml(line.text)}</p>`
            : `<p>${escapeHtml(labelled(line.label))} ${escapeHtml(line.text)}</p>`,
      )
      .join("\n"),
  );

  const { error } = await resend.emails.send({
    from,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text,
    html,
  });
  if (error) {
    console.error(`lead-notify: ${message.what} send error —`, describeSendError(error));
    return false;
  }
  return true;
}

/**
 * Alert to Nate for a waitlist entry (decision-log #58): the address and
 * when it came in, under the `[Waitlist]` subject so it never reads as
 * a lead. The lead alert's intro and reply hint both say "lead", which a
 * waitlist entry is not, so neither is reused and nothing new is
 * written: the body is two labelled values.
 */
async function sendWaitlistAlert(
  resend: Resend,
  from: string,
  payload: WaitlistPayload,
  capturedAt: string,
): Promise<boolean> {
  const to = notifyAddress();
  if (to === null) return false;

  const lines = [
    `${LEAD_ALERT.emailLabel}: ${payload.email}`,
    `${LEAD_ALERT.capturedLabel}: ${capturedAt}`,
  ];
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: payload.email,
    subject: `${leadSignal(payload).label} ${payload.email}`,
    text: lines.join("\n"),
    html: wrapHtml(lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("\n")),
  });

  if (error) {
    console.error("lead-notify: waitlist alert send error:", describeSendError(error));
    return false;
  }
  return true;
}

/** Minimal, mail-client-safe HTML shell around the message body. */
function wrapHtml(inner: string): string {
  return `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#1a1a1a">\n${inner}\n</div>`;
}
