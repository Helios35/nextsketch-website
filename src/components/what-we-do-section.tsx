"use client";

import { useState, type JSX } from "react";
import {
  DocumentEntryDiagram,
  MarketingAutomationDiagram,
  QuotesProposalsDiagram,
} from "@/components/agentic-diagrams";
import { ArrowLink } from "@/components/arrow-link";
import { IntakeTriageDiagram } from "@/components/intake-triage-diagram";
import { ProductSupportDiagram } from "@/components/product-support-diagram";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { StepMark } from "@/components/step-mark";
import { WeeklyReportingDiagram } from "@/components/weekly-reporting-diagram";
import { stepCaption } from "@/content/steps";
import {
  seeStepLabel,
  seeStepName,
  WHAT_WE_DO,
  type WhatWeDoId,
} from "@/content/what-we-do";
import { STEP_ROUTES, type StepNumber } from "@/lib/types";

/**
 * Which diagram draws which job (#91). Total over the six ids, so a job
 * cannot ship without its drawing.
 */
const VISUAL: Record<WhatWeDoId, () => JSX.Element> = {
  "intake-triage": IntakeTriageDiagram,
  "marketing-automation": MarketingAutomationDiagram,
  "weekly-reporting": WeeklyReportingDiagram,
  "quotes-and-proposals": QuotesProposalsDiagram,
  "document-and-data-entry": DocumentEntryDiagram,
  "product-support": ProductSupportDiagram,
};

/**
 * The step that does the job: its caption behind its colour mark
 * (`StepMark`, #80), and "See Step N" to its page. The mark sits beside
 * the caption, so colour never names the step alone; the link's
 * accessible name adds the step's name ("See Step 1: AI Strategy &
 * Setup"), as the board's does.
 */
function StepLine({ step }: { step: StepNumber }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4">
      <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
        <StepMark step={step} />
        {stepCaption(step)}
      </p>
      <ArrowLink href={STEP_ROUTES[step]} label={seeStepName(step)}>
        {seeStepLabel(step)}
      </ArrowLink>
    </div>
  );
}

/** The heading's coral payoff, matched against the string verbatim. */
const ACCENT_START = WHAT_WE_DO.headline.indexOf(WHAT_WE_DO.accentPhrase);

/**
 * (01) What we do (`#what-we-do`): decision-log **#91** (V4 unit 07).
 * Six jobs NextSketch takes off a team's plate, each tied to the step
 * that does it and drawn as its diagram, as the V4 Home board shows them.
 * The step pages' "See them working" links land here (#88).
 *
 * **The interaction is the board's.** A list of six, one open at a time
 * (the first on arrival). Each row is a button (`aria-expanded`,
 * `aria-controls`) over a region that opens to the job's line; picking a
 * row opens it and closes the one that was open, and picking the open
 * row leaves it open, so a job is always showing. From `lg:` the list
 * and a panel sit side by side: the panel shows the open job's step and
 * its diagram, the list scrolls inside the panel's height if it must,
 * and from `xl:` the diagram's frame holds at least 29rem, its drawing
 * centred, so the panel keeps its height from job to job (the board's
 * rule). Below `lg:` the step and the diagram open under the job, in
 * its region.
 *
 * **States, as the board draws them:** a row's hairline shows on hover;
 * the open row is a `card` with its hairline; the open row's number
 * turns to a linen disc with dark figures, and its name to linen. The
 * closed rows' number sits on `secondary` (the board's `muted` measured
 * 4.18:1 for the figures, under the 4.5:1 floor; `secondary` is 4.63:1).
 * Each row ends in its step's colour mark (#80). Opening a row runs the
 * region from closed to open over 200ms (fin's ceiling, #47; the board's
 * 350ms was capped by #98) and the panel's content enters
 * on the site's `rise-in`; reduced motion swaps both at once.
 *
 * **Assistive tech** hears a list named "What we do" of six buttons,
 * each saying whether it is expanded; the open region holds the job's
 * line and, from `lg:` where the step shows in the panel, the step's
 * caption as visually hidden text, so "hear its step" holds at every
 * width. Each diagram is one `role="img"` with its sentence. With no
 * JavaScript the first job shows and the others' buttons do nothing.
 *
 * **No law or real estate colour marks** (call O8): the diagrams speak
 * for the two industries in words; `law` and `real-estate` stay unused.
 */
export function WhatWeDoSection() {
  const [open, setOpen] = useState(0);
  const item = WHAT_WE_DO.items[open];
  const Visual = VISUAL[item.id];
  const { headline, accentPhrase } = WHAT_WE_DO;

  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-headline"
      className="w-full px-6 py-24 sm:px-8 sm:py-28 lg:px-16 lg:py-36"
    >
      <ScrollReveal>
        <SectionHeading index={WHAT_WE_DO.index} eyebrow={WHAT_WE_DO.eyebrow} className="max-w-4xl">
          <span id="what-we-do-headline">
            {ACCENT_START === -1 ? (
              headline
            ) : (
              <>
                {headline.slice(0, ACCENT_START)}
                <span className="text-brand">{accentPhrase}</span>
                {headline.slice(ACCENT_START + accentPhrase.length)}
              </>
            )}
          </span>
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
          {WHAT_WE_DO.intro}
        </p>
      </ScrollReveal>

      <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-2 lg:gap-x-16">
        {/* The list. From `lg:` it fills the row the panel sets and
            scrolls inside it if it must. */}
        <ScrollReveal delay={120} className="lg:relative">
          <ul
            aria-label={WHAT_WE_DO.listLabel}
            className="flex flex-col lg:absolute lg:inset-0 lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:thin]"
          >
            {WHAT_WE_DO.items.map((job, i) => {
              const on = i === open;
              const Drawing = VISUAL[job.id];
              return (
                <li key={job.id}>
                  <div
                    className={`group/row rounded-lg border transition-colors duration-200 ease-out motion-reduce:transition-none ${on ? "border-border bg-card" : "border-transparent hover:border-border"}`}
                  >
                    <button
                      type="button"
                      id={`wwd-btn-${i + 1}`}
                      aria-expanded={on}
                      aria-controls={`wwd-words-${i + 1}`}
                      onClick={() => setOpen(i)}
                      className="flex min-h-[2.875rem] w-full cursor-pointer items-center gap-4 rounded-lg px-4 py-[0.6875rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <span
                        aria-hidden="true"
                        className={`flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-xs tabular-nums transition-colors duration-200 ease-out motion-reduce:transition-none ${on ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`grow font-sans text-base font-semibold tracking-tight transition-colors duration-200 ease-out motion-reduce:transition-none ${on ? "text-foreground" : "text-muted-foreground group-hover/row:text-foreground"}`}
                      >
                        {job.name}
                      </span>
                      <StepMark step={job.step} />
                    </button>
                    <div
                      id={`wwd-words-${i + 1}`}
                      role="region"
                      aria-labelledby={`wwd-btn-${i + 1}`}
                      className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-in-out motion-reduce:transition-none ${on ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pr-4 pb-3.5 pl-15 text-sm leading-relaxed text-foreground">
                          {job.words}
                        </p>
                        {/* From `lg:` the step shows in the panel; here
                            it is read with the job, for screen readers. */}
                        <p className="sr-only hidden lg:block">{stepCaption(job.step)}</p>
                        {on && (
                          <div className="px-4 pb-4 lg:hidden">
                            <StepLine step={job.step} />
                            <Drawing />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>

        {/* The panel, from `lg:`: the open job's step and its diagram,
            entering on `rise-in` each time the job changes. */}
        <ScrollReveal
          delay={200}
          className="hidden lg:block xl:[&_.bg-diagram-grid]:flex xl:[&_.bg-diagram-grid]:min-h-[29rem] xl:[&_.bg-diagram-grid]:flex-col xl:[&_.bg-diagram-grid]:justify-center"
        >
          <div key={item.id} className="motion-safe:animate-rise-in">
            <StepLine step={item.step} />
            <Visual />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
