import { after } from "next/server";

import { deliverLead } from "@/lib/lead-delivery";
import { hubSpotContextOf, sendLeadToHubSpot } from "@/lib/lead-hubspot";
import { notifyLead } from "@/lib/lead-notify";
import { leadPayloadSchema } from "@/lib/schema";

/**
 * POST /api/qualify — the site's only server-side surface
 * (docs/07-technical-spec.md §API; no database, no auth — owner
 * decision). Receives a call request from the call form (decision-log
 * #82: which step, name, work email, company, an optional note), a
 * waitlist email from the Services band (#58) or a name and email from
 * the free guide card (#76), re-validates it with the shared
 * `leadPayloadSchema`, and hands it to the durable delivery seam. Still
 * the only server-side surface (#8).
 *
 * Server-side re-validation is the security boundary: the discriminated
 * union enforces the right shape per `kind`, and every kind requires an
 * empty honeypot and `_t >= 3000`, so honeypot and sub-3s submissions
 * are rejected here even on a direct POST that bypasses the client
 * (Business Rules 2.8 — exactly what the schema's own comment promises).
 *
 * HubSpot (#100): a valid call request or guide sign-up is also sent to
 * its HubSpot form, best-effort, after the response, whatever the Sheet
 * says (`src/lib/lead-hubspot.ts`). Still no other server surface.
 *
 * One person, one lead (#83): a call request or guide sign-up from an
 * email already in the Sheet updates that person's row, and the
 * delivery seam reports what they had asked for before, so the visitor
 * gets each email once while Nate is alerted every time.
 *
 * Reports `{ ok }` honestly: success only once `deliverLead` durably
 * records the lead in the Google Sheet (Unit 02 wired the Sheet +
 * Asana destinations). If the durable record is unreachable — or not
 * yet configured, it resolves not-ok, the form runs its Rule 2.7
 * preserve-and-fallback, and no fake success is ever shown.
 */
export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    // Malformed or absent JSON — treat as a rejected submission.
    return Response.json({ ok: false }, { status: 400 });
  }

  const parsed = leadPayloadSchema.safeParse(body);
  if (!parsed.success) {
    // An unknown or retired `kind` (`quick`, `followup`, #82), a tripped
    // honeypot, a sub-threshold completion time, or any malformed field
    // reject here. Generic body on purpose: never tell a probe which
    // guard tripped.
    return Response.json({ ok: false }, { status: 400 });
  }

  const payload = parsed.data;
  // The guide email links to the guide on the host the visitor is on.
  const origin = new URL(request.url).origin;

  // HubSpot (decision-log #100): a call request or a guide sign-up also
  // goes to its HubSpot form, started now so it runs beside the Sheet
  // write, and handed to `after()` so the response never waits on it.
  // Best-effort and independent of the Sheet's verdict: it never
  // rejects, a failure is only logged, and nothing about the visitor's
  // result changes.
  after(sendLeadToHubSpot(payload, hubSpotContextOf(request, payload.page)));

  try {
    const delivery = await deliverLead(payload);
    if (delivery !== null) {
      // Notify only once the lead is durably recorded (Unit 03): the
      // visitor's email and Nate's alert run via `after()`, after the
      // response is sent. Best-effort by construction: an email
      // failure can never block or reverse a capture that already
      // succeeded; we never acknowledge a lead that wasn't stored.
      after(() => notifyLead(payload, delivery, origin));
    }
    // No fake success: ok:true only once the lead is durably recorded.
    // 503 when it isn't (destination unreachable or not yet
    // configured) so the client treats it as not-ok (Rule 2.7).
    return delivery !== null
      ? Response.json({ ok: true })
      : Response.json({ ok: false }, { status: 503 });
  } catch (error) {
    // Structured failure, no stack trace to the client; logged for
    // Vercel (docs/07-technical-spec.md §Error handling).
    console.error("qualify: lead delivery failed", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
