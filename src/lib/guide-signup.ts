"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { ComposedAnswer } from "@/components/qualification-modal";
import { GUIDE_OFFER } from "@/content/guide";
import { markGuideOffer } from "@/lib/guide-offer";
import { submitQualification } from "@/lib/qualify";
import { leadPayloadSchema } from "@/lib/schema";

export type GuideSignupStatus = "idle" | "submitting" | "success" | "failure";

/** The guide a sign-up is for: its slug (sent with the lead, #93) and its file. */
type GuideFile = {
  readonly slug: string;
  readonly pdf: string;
  readonly downloadName: string;
};

/** Save a guide under its clean name (the PDF is same-origin). */
export function downloadGuide(file: GuideFile): void {
  const link = document.createElement("a");
  link.href = file.pdf;
  link.download = file.downloadName;
  document.body.append(link);
  link.click();
  link.remove();
}

/**
 * **The guide sign-up, one path for every form that offers a guide**:
 * the pop-up (#76) and, since decision-log #93 (V4 unit 09), the Guides
 * page's big card. It was the pop-up's own state and submit handler,
 * moved here unchanged so the two cannot drift (the sprint's "reuse the
 * pop-up's form, capture and download path, don't fork them").
 *
 * **One capture path.** It submits through the modal's seam
 * (`submitQualification` → `POST /api/qualify`) as `kind: "guide"`,
 * naming the guide by its slug (#93, amended: there are three guides),
 * so
 * the lead is re-validated server-side, written to the Sheet that gates
 * success (one person, one lead, #83: a repeat email updates that row
 * and gets no second guide email), tasked and alerted to Nate under
 * `[Guide lead]`, and the guide email goes out. Same anti-bot guards
 * (Rule 2.8): the shared honeypot, and the minimum time measured from
 * `startedAt()` (when the pop-up appeared; when the card mounted).
 *
 * **The download only follows a save.** `ok` is the server's verdict,
 * true only once the Sheet row is written; then the PDF downloads and
 * the status turns `success`. Anything else keeps what they typed and
 * turns `failure`, nothing downloaded (Rule 2.7).
 *
 * **A success marks the visitor signed up** (`downloaded`, the browser
 * mark in `src/lib/guide-offer.ts`), after the form has rendered its
 * thank-you, so the pop-up is done for them and the Guides page asks
 * them no more.
 *
 * **`download: false`** (a guide page's box, #95): the save, the email
 * and the mark are the same, but nothing downloads, since the guide
 * opens on the page instead and its PDF sits at its end.
 */
export function useGuideSignup(
  file: GuideFile,
  startedAt: () => number,
  { download = true }: { download?: boolean } = {},
) {
  const [status, setStatus] = useState<GuideSignupStatus>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");

  useEffect(() => {
    if (status === "success") markGuideOffer("downloaded");
  }, [status]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    /* Re-validated client-side first, exactly as the modal does: a
       tripped honeypot or a sub-3s submit parse-fails here and shows the
       failure line with nothing sent. */
    const parsed = leadPayloadSchema.safeParse({
      kind: "guide",
      // Which guide (#93), so the email names and links this one.
      guide: file.slug,
      name,
      email,
      _hp: hp,
      _t: Date.now() - startedAt(),
    });
    if (!parsed.success) {
      setStatus("failure");
      return;
    }
    setStatus("submitting");
    try {
      const result = await submitQualification(parsed.data);
      if (result.ok) {
        if (download) downloadGuide(file);
        setStatus("success");
      } else {
        setStatus("failure");
      }
    } catch {
      setStatus("failure");
    }
  };

  /** What the escape hatch carries in its body (Rule 2.7). */
  const composed: ComposedAnswer[] = [
    { label: GUIDE_OFFER.fields.name.label, value: name },
    { label: GUIDE_OFFER.fields.email.label, value: email },
  ];

  return { status, name, setName, email, setEmail, hp, setHp, submit, composed };
}

export type GuideSignup = ReturnType<typeof useGuideSignup>;
