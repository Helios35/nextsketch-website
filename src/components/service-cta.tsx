"use client";

import type { MouseEvent } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { useQualificationModal } from "@/components/qualification-modal-provider";
import { MODAL_ESCAPE_HATCH } from "@/content/modal";
import type { StepNumber } from "@/lib/types";

/**
 * Per-service conversion CTA (owner direction 2026-08-04): opens the
 * call form with this card's step already picked (decision-log #82;
 * until V4 units 04 to 06 replace the old offerings' cards, they pick
 * Step 3).
 *
 * Shares ModalTrigger's seam — a real mailto anchor that the click
 * intercepts — so no-JS visitors still reach the escape hatch
 * (Business Rules E3). It is a separate component rather than a
 * ModalTrigger variant because the affordance is different: the coral
 * (`brand`) underlined text link of the §Color rule (decision-log #47),
 * not Button's block-button vocabulary (solid fill, divided-arrow box,
 * colour-on-hover).
 * Forcing it through Button would mean bending Button's padding and
 * hover for one caller.
 */

interface ServiceCtaProps {
  label: string;
  /** The step this card's CTA picks in the call form. */
  step: StepNumber;
  /**
   * Names the service in the accessible name, so four identical
   * "Build With Us" links don't read as four identical links out of
   * context (the card heading is not programmatically tied to them).
   */
  service: string;
}

export function ServiceCta({ label, step, service }: ServiceCtaProps) {
  const { openModal } = useQualificationModal();

  return (
    <a
      href={`mailto:${MODAL_ESCAPE_HATCH.email}`}
      aria-label={`${label}, ${service}`}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        openModal(step);
      }}
      className="group/cta inline-flex min-h-11 items-center gap-2 text-base font-medium text-brand underline underline-offset-4 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {label}
      <span className="transition-[translate] duration-150 motion-safe:group-hover/cta:translate-x-0.5">
        <ArrowIcon className="size-4" />
      </span>
    </a>
  );
}
