import { hubSpotContextOf, sendLeadToHubSpot } from "@/lib/lead-hubspot";
import { leadPayloadSchema } from "@/lib/schema";

/**
 * POST /api/qualify — the site's only server-side surface
 * (docs/07-technical-spec.md §API; no database, no auth, no backend
 * beyond this route: decision-log #8). Receives a call request from the
 * call form (#82: which step, name, work email, company, an optional
 * note), a waitlist email from the Home band (#58) or a name and email
 * from a guide sign-up (#76, #93, #95), re-validates it with the shared
 * `leadPayloadSchema`, and submits it to its HubSpot form.
 *
 * Server-side re-validation is the security boundary: the discriminated
 * union enforces the right shape per `kind`, and every kind requires an
 * empty honeypot and `_t >= 3000`, so honeypot and sub-3s submissions
 * are rejected here even on a direct POST that bypasses the client
 * (Business Rules 2.8 — exactly what the schema's own comment promises).
 * A rejected entry never reaches HubSpot.
 *
 * **HubSpot is the only destination and alone decides success**
 * (decision-log #101, superseding the Sheet as the record, #7 and #8).
 * The response waits for HubSpot's answer (bounded, `lead-hubspot.ts`)
 * and reports `{ ok }` honestly: `ok: true` only once HubSpot accepted
 * the submission. A refusal, an error or a timeout answers 503, the
 * form runs its Rule 2.7 preserve-and-fallback, and no fake success is
 * ever shown. The site writes no Sheet row, makes no Asana task and
 * sends no email: every follow-up is HubSpot's (#101).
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

  try {
    // HubSpot's answer is the visitor's answer (#101). It never
    // rejects: a refusal, failure or timeout resolves false, already
    // logged without the lead's values.
    const accepted = await sendLeadToHubSpot(
      payload,
      hubSpotContextOf(request, payload.page),
    );
    // No fake success: 503 when HubSpot did not accept the entry, so
    // the client treats it as not-ok (Rule 2.7).
    return accepted
      ? Response.json({ ok: true })
      : Response.json({ ok: false }, { status: 503 });
  } catch (error) {
    // Structured failure, no stack trace to the client; logged for
    // Vercel by name and message only, never the lead's values
    // (docs/07-technical-spec.md §Error handling).
    console.error(
      "qualify: lead submission failed",
      error instanceof Error ? `${error.name}: ${error.message}` : "unknown error",
    );
    return Response.json({ ok: false }, { status: 500 });
  }
}
