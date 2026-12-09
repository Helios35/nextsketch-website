"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { QualificationModal } from "@/components/qualification-modal";
import type { StepNumber } from "@/lib/types";

interface QualificationModalContextValue {
  /**
   * Opens the call form (decision-log #82). `step` picks that step in
   * "Which step are you looking at?": how a step button carries its
   * step into the form. Omitted (a general "Book a 20-minute call"
   * button), nothing is picked (D10).
   */
  openModal: (step?: StepNumber) => void;
  /**
   * Whether the modal is open. Read by the free guide card (#76), which
   * never shows while the form is up.
   */
  isOpen: boolean;
}

const QualificationModalContext =
  createContext<QualificationModalContextValue | null>(null);

/** Open the call form from any CTA under the provider. */
export function useQualificationModal(): QualificationModalContextValue {
  const value = useContext(QualificationModalContext);
  if (value === null) {
    throw new Error(
      "useQualificationModal requires <QualificationModalProvider>",
    );
  }
  return value;
}

/**
 * Mounts the call form once at the layout level
 * (docs/07-technical-spec.md §Project structure) and exposes
 * openModal to every CTA. The modal mounts only while open, so each
 * open starts a fresh form (E2's "no cooldown, always fresh") by
 * construction — and the no-JS page carries no dialog markup at all
 * (CTAs degrade to mailto, E3).
 */
export function QualificationModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  /** The step to pick on the next open; cleared by the unmount on close. */
  const [step, setStep] = useState<StepNumber | undefined>(undefined);
  const value = useMemo(
    () => ({
      openModal: (step?: StepNumber) => {
        setStep(step);
        setOpen(true);
      },
      isOpen: open,
    }),
    [open],
  );

  return (
    <QualificationModalContext.Provider value={value}>
      {children}
      {open && (
        <QualificationModal
          initialStep={step}
          onClose={() => setOpen(false)}
        />
      )}
    </QualificationModalContext.Provider>
  );
}
