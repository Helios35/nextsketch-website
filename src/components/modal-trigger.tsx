"use client";

import type { MouseEvent, ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/button";
import { useQualificationModal } from "@/components/qualification-modal-provider";
import { MODAL_ESCAPE_HATCH } from "@/content/modal";
import type { StepNumber } from "@/lib/types";

interface ModalTriggerProps {
  children: ReactNode;
  variant?: ButtonProps["variant"];
  /** Divided-arrow advance treatment — see Button. */
  arrow?: ButtonProps["arrow"];
  /** Button scale — see Button (the home hero passes "large"). */
  size?: ButtonProps["size"];
  className?: string;
  /** Runs before the modal opens (e.g. close the menu). */
  onBeforeOpen?: () => void;
  /**
   * Picks this step in the call form's "Which step are you looking
   * at?" (decision-log #82): how a step button, or until V4 units 04
   * to 06 an old offering's button (Step 3), carries its step into the
   * form. Omitted, the form opens with no step picked, as a general
   * "Book a 20-minute call" button does (D10).
   */
  step?: StepNumber;
}

/**
 * The site-wide conversion CTA: opens the qualification modal. The
 * one seam every CTA shares — rendered as a real mailto anchor so
 * no-JS visitors degrade to the email escape hatch (Business Rules
 * E3); with JS the click is intercepted and the modal opens instead.
 *
 * `step` extends this with the preselection `ServiceCta` already
 * carries (decision-log #25; a step since #82). The two are
 * deliberately not merged: `ServiceCta` is the §Interaction-vocabulary
 * **coral (`brand`) underlined text link** and this is the
 * **`rounded-md` block button** (decision-log #47, #48), so they are
 * the same behaviour on two different affordances.
 */
export function ModalTrigger({
  children,
  variant,
  arrow,
  size,
  className,
  onBeforeOpen,
  step,
}: ModalTriggerProps) {
  const { openModal } = useQualificationModal();

  return (
    <Button
      variant={variant}
      arrow={arrow}
      size={size}
      className={className}
      href={`mailto:${MODAL_ESCAPE_HATCH.email}`}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onBeforeOpen?.();
        openModal(step);
      }}
    >
      {children}
    </Button>
  );
}
