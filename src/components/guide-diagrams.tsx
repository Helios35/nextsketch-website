import { Fragment, type CSSProperties, type ReactNode } from "react";
import { DiagramFrame } from "@/components/diagram";
import type {
  FlowBox,
  FlowBranch,
  FlowDiagram,
  FlowRow,
  GuideDiagram,
  KeysDiagram,
  SystemDiagram,
} from "@/content/guide-pages/types";

/**
 * **The guides' flowcharts, rebuilt** (decision-log #95, V4 unit 10;
 * Nate's call, Dec 10). Each PDF draws its flowcharts by hand, with
 * their words inside the picture; here they are real text, in the site's
 * diagram language (#60): the bracket frame on the dot-grid canvas, mono
 * kickers, lines in `muted-foreground` at 80%, and coral for the one
 * thing each diagram is about (the person who steps in, the booked
 * job). Lines are never coral (§Accent rules), so where the PDF draws a
 * coral line, its label and the box it leads to carry the coral. Their
 * words live with the guide's text (`src/content/guide-pages/`).
 *
 * Three shapes cover the nine drawings:
 *
 * - **`flow`**: boxes and yes-or-no questions down a spine. A question
 *   or a box may branch to its right (a side box, the branch's label
 *   over its arrow), the spine may split into two boxes side by side
 *   (`fork`) that meet again or end, and an arrow may run from a lower
 *   box back up to an earlier one (`loop`, its label beside it). On a
 *   phone a side branch drops under its box, on a short line of its
 *   own, and a loop meets its boxes near their tops.
 * - **`keys`**: agents above your tools, a line for each key an agent
 *   holds, every tool leading down to the one place a person steps in.
 * - **`system`**: the AI guide's "Where everything lives": who works
 *   with the agent system above it, what it runs on below it, and the
 *   labelled arrows between.
 *
 * **Readable, not decorative.** The words are the guide's, so they sit
 * at reading size (14 to 15px from `sm:`), larger than the site's
 * illustrative diagrams' 10 to 11px, and the DOM reads in the flow's
 * order: a screen reader hears each box, question and branch label
 * where it falls. Lines and arrowheads are hidden from it. No ambient
 * motion: these are read, like the rest of the guide.
 */

const KICKER =
  "font-mono text-[0.625rem] leading-tight tracking-[0.12em] uppercase sm:text-[0.6875rem]";
const TEXT = "text-sm leading-snug font-medium text-foreground sm:text-[0.9375rem]";
const TEXT_COMPACT = "text-xs leading-snug text-foreground sm:text-sm";
const SUB = "mt-0.5 text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]";
/** A label set on the canvas, on the canvas's own fill so no dot sits under it. */
const LABEL = "bg-card px-0.5 text-xs leading-snug";
/** A label's colour: coral where its branch is the diagram's point, else muted. */
const tone = (brand?: boolean) => (brand ? "text-brand" : "text-muted-foreground");
const LINE = "stroke-muted-foreground/80";
/** A question's diamond is this wide (the side line starts at its tip). */
const DIAMOND = "w-[10rem] sm:w-[12.5rem]";

/** The arrowhead, pointing down unless turned. */
function Head({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 6" className={className} fill="none">
      <path
        d="M1 1l4 4 4-4"
        className="stroke-muted-foreground"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A stretched drawing for connector lines: 100×100 units, lines keep their width. */
function Lines({ d, className }: { d: string; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible ${className}`}
    >
      <path d={d} fill="none" strokeWidth={1.25} vectorEffect="non-scaling-stroke" className={LINE} />
    </svg>
  );
}

function Box({
  box,
  compact = false,
  tight = false,
  className = "",
}: {
  box: FlowBox;
  /** Smaller words on a phone, set left, for long text in a narrow box. */
  compact?: boolean;
  /** Less side padding on a phone, for three short boxes side by side. */
  tight?: boolean;
  className?: string;
}) {
  const pad = tight ? "px-1.5 sm:px-4" : compact ? "px-2.5 sm:px-4" : "px-3 sm:px-4";
  return (
    <div
      className={`flex flex-col justify-center rounded-lg border bg-card py-2.5 sm:py-3 ${pad} ${
        box.brand ? "border-brand" : "border-muted-foreground/70"
      } ${box.dashed ? "border-dashed" : ""} ${compact ? "text-left" : "text-center"} ${className}`}
    >
      {box.kicker !== undefined && (
        <p className={`${KICKER} ${box.brand ? "text-brand" : "text-muted-foreground"}`}>
          {box.kicker}
        </p>
      )}
      <p className={`${box.kicker !== undefined ? "mt-1" : ""} ${compact ? TEXT_COMPACT : TEXT}`}>
        {box.text}
      </p>
      {box.sub !== undefined && <p className={SUB}>{box.sub}</p>}
    </div>
  );
}

/**
 * A yes-or-no question: its kicker (if any) over a diamond. `toSide`
 * draws the line from the diamond's right tip to its cell's edge, where
 * the side branch's arrow takes over.
 */
function Decision({ text, kicker, toSide }: { text: string; kicker?: string; toSide: boolean }) {
  return (
    <div className="flex flex-col items-center">
      {kicker !== undefined && (
        <p className={`${KICKER} mb-1.5 bg-card px-0.5 text-muted-foreground`}>{kicker}</p>
      )}
      <div className="relative flex w-full justify-center">
        <div
          className={`relative flex min-h-24 ${DIAMOND} max-w-full items-center justify-center px-9 py-6 text-center sm:px-12`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            <polygon
              points="50,1 99,50 50,99 1,50"
              strokeWidth={1.25}
              vectorEffect="non-scaling-stroke"
              className="fill-card stroke-muted-foreground/70"
            />
          </svg>
          <p className={`relative ${TEXT}`}>{text}</p>
        </div>
        {toSide && (
          <span
            aria-hidden="true"
            className="absolute top-1/2 right-0 left-[calc(50%+6.25rem)] hidden h-px bg-muted-foreground/80 sm:block"
          />
        )}
      </div>
    </div>
  );
}

/** The figure: the bracket frame, its title, the drawing. */
function Figure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure>
      <DiagramFrame surface="page">
        <div className="p-4 sm:p-6">
          <figcaption className="font-serif text-lg leading-[1.15] font-bold tracking-tight text-foreground md:text-xl">
            {title}
          </figcaption>
          <div className="mt-5 sm:mt-6">{children}</div>
        </div>
      </DiagramFrame>
    </figure>
  );
}

export function GuideDiagramView({ diagram }: { diagram: GuideDiagram }) {
  switch (diagram.kind) {
    case "flow":
      return (
        <Figure title={diagram.title}>
          <Flow d={diagram} />
        </Figure>
      );
    case "keys":
      return (
        <Figure title={diagram.title}>
          <Keys d={diagram} />
        </Figure>
      );
    case "system":
      return (
        <Figure title={diagram.title}>
          <System d={diagram} />
        </Figure>
      );
  }
}

/* ------------------------------------------------------------------ *
 * flow                                                                *
 * ------------------------------------------------------------------ */

/** The arrow down the spine into a row, with its label beside it. */
function Down({ label, brand = false }: { label?: string; brand?: boolean }) {
  return (
    <div className="relative flex h-8 justify-center">
      <span aria-hidden="true" className="flex flex-col items-center">
        <span className="w-px flex-1 bg-muted-foreground/80" />
        <Head className="-mt-px h-1.5 w-2.5" />
      </span>
      {label !== undefined && (
        <span
          className={`absolute top-1/2 left-1/2 ml-2 -translate-y-1/2 ${LABEL} ${tone(brand)}`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * A branch off the spine, one element at every width:
 *
 * - **From `sm:`** it fills the side column: an arrow (its label over
 *   it) to the side box. `offset` lowers it by a question's kicker, so
 *   it meets the diamond's middle rather than the row's.
 * - **On a phone** there is no room beside the spine, so it hangs off to
 *   the right, under its box: an elbow drops from the question's right
 *   tip (or the box's right side), its label beside it, to the side box
 *   in the right 45%. The spine carries on down the middle past it
 *   (`onward`), so the flow never seems to pass through the side box.
 */
function Branch({
  branch,
  fromDecision,
  onward,
  offset,
}: {
  branch: FlowBranch;
  fromDecision: boolean;
  onward: boolean;
  offset: boolean;
}) {
  /* The phone's elbow drops from the 10rem diamond's right tip, or from
     the right side of a box; its label ends just left of it. */
  const elbow = fromDecision ? "left-[calc(50%+4.75rem)]" : "left-[77.5%]";
  const labelEnd = fromDecision ? "right-[calc(50%-4.25rem)]" : "right-[24%]";
  return (
    <div
      className={`relative min-w-0 sm:flex sm:h-full sm:flex-row sm:items-center ${offset ? "sm:pt-5" : ""}`}
    >
      {onward && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px bg-muted-foreground/80 sm:hidden"
        />
      )}
      <div className="sm:relative sm:flex sm:w-20 sm:shrink-0 sm:items-center sm:self-stretch">
        <span
          aria-hidden="true"
          className={`absolute top-0 ${elbow} flex h-8 -translate-x-1/2 flex-col items-center sm:hidden`}
        >
          <span className="w-px flex-1 bg-muted-foreground/80" />
          <Head className="-mt-px h-1.5 w-2.5" />
        </span>
        <span aria-hidden="true" className="hidden w-full items-center sm:flex">
          <span className="h-px flex-1 bg-muted-foreground/80" />
          <Head className="-ml-0.5 h-1.5 w-2.5 -rotate-90" />
        </span>
        {branch.label !== undefined && (
          <span
            className={`absolute top-1.5 ${labelEnd} text-right sm:top-auto sm:right-auto sm:bottom-1/2 sm:left-1 sm:mb-1 sm:text-left ${LABEL} ${tone(branch.brand)}`}
          >
            {branch.label}
          </span>
        )}
      </div>
      <div className="ml-[55%] pt-8 sm:ml-0 sm:flex-1 sm:pt-0">
        <Box box={branch.box} />
      </div>
    </div>
  );
}

/**
 * The spine splits into two boxes: down from the question, out to both
 * sides, down to each box (each label beside its own branch). With
 * `merge` the two meet again below, where the next arrow carries on.
 */
function Fork({ row }: { row: Extract<FlowRow, { kind: "fork" }> }) {
  return (
    <div className="relative">
      <Lines d="M50 0 V40 M25 40 H75 M25 40 V100 M75 40 V100" className="inset-x-0 top-0 h-14 w-full" />
      <div className="grid grid-cols-2">
        {row.branches.map((branch, i) => (
          <div
            key={i}
            className={`relative flex flex-col pt-14 ${i === 0 ? "pr-1.5 sm:pr-3" : "pl-1.5 sm:pl-3"}`}
          >
            <Head className="absolute top-14 left-1/2 h-1.5 w-2.5 -translate-x-1/2 -translate-y-full" />
            {branch.label !== undefined && (
              <span
                className={`absolute top-0 ${i === 0 ? "right-[6%] text-right" : "left-[6%]"} ${LABEL} ${tone(branch.brand)}`}
              >
                {branch.label}
              </span>
            )}
            <Box box={branch.box} className="flex-1" />
          </div>
        ))}
      </div>
      {row.merge === true && (
        <div className="relative h-5">
          <Lines d="M25 0 V100 M75 0 V100 M25 100 H75" className="inset-0 size-full" />
        </div>
      )}
    </div>
  );
}

/**
 * The loop's line beside one grid row: which part of the run it is.
 * The vertical line sits at 80% of a left loop's column (20% of a right
 * one's), and meets a box at the row's middle from `sm:` (the boxes
 * stretch to their row), near the box's top on a phone.
 */
function LoopCell({
  part,
  side,
  style,
}: {
  part: "to" | "from" | "through" | "none";
  side: "left" | "right";
  style: CSSProperties;
}) {
  if (part === "none") return <div style={style} />;
  const lineX = side === "left" ? "left-[80%]" : "left-[20%]";
  const across = side === "left" ? "left-[80%] right-0" : "left-0 right-[80%]";
  const meet = "top-7 sm:top-1/2";
  return (
    <div className="relative flex items-center" style={style}>
      <span aria-hidden="true" className="contents">
        {part === "through" && <span className={`absolute inset-y-0 ${lineX} w-px bg-muted-foreground/80`} />}
        {part === "to" && (
          <span className={`absolute bottom-0 ${meet} ${lineX} w-px bg-muted-foreground/80`} />
        )}
        {part === "from" && (
          <span className={`absolute top-0 h-7 sm:h-1/2 ${lineX} w-px bg-muted-foreground/80`} />
        )}
        {(part === "to" || part === "from") && (
          <span className={`absolute ${meet} ${across} h-px bg-muted-foreground/80`} />
        )}
        {part === "to" && (
          <Head
            className={`absolute ${meet} h-1.5 w-2.5 -translate-y-1/2 ${side === "left" ? "-right-0.5 -rotate-90" : "-left-0.5 rotate-90"}`}
          />
        )}
      </span>
    </div>
  );
}

function Flow({ d }: { d: FlowDiagram }) {
  const hasSide = d.rows.some((r) => r.kind !== "fork" && r.side !== undefined);
  const loop = d.loop;
  /* The spine sits alone and centred when nothing branches to its right. */
  const template =
    loop?.side === "left"
      ? "grid-cols-[4.25rem_minmax(0,1fr)] sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)]"
      : loop?.side === "right"
        ? "mx-auto max-w-md grid-cols-[minmax(0,1fr)_5rem] sm:grid-cols-[minmax(0,1fr)_6rem]"
        : hasSide
          ? "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          : "mx-auto max-w-md grid-cols-1";

  /* No arrow into a fork (it draws its own split), nor out of one that
     ends the flow without meeting again. */
  const arrowInto = (i: number) => {
    const row = d.rows[i];
    const before = d.rows[i - 1];
    return i > 0 && row.kind !== "fork" && !(before.kind === "fork" && before.merge !== true);
  };
  /* Grid rows, numbered as CSS numbers them: an arrow row before each
     row that has one, then the row itself. The loop runs between two
     rows (`to` above, `from` below). */
  const rowLine: number[] = [];
  d.rows.reduce((line, _, i) => {
    const at = line + (arrowInto(i) ? 1 : 0) + 1;
    rowLine[i] = at;
    return at;
  }, 0);
  const nodeRow = (i: number) => rowLine[i];
  const to = loop ? nodeRow(Math.min(loop.to, loop.from)) : -1;
  const from = loop ? nodeRow(Math.max(loop.to, loop.from)) : -1;

  const loopPart = (gridRow: number): "to" | "from" | "through" | "none" => {
    if (!loop) return "none";
    if (gridRow === to) return "to";
    if (gridRow === from) return "from";
    return gridRow > to && gridRow < from ? "through" : "none";
  };

  /* One grid row, placed by its number (so the loop's label can span
     rows without pushing cells aside): the loop's cell (if any) beside a
     row element that
     holds the spine and, from `sm:`, the side column too (it spans both
     and splits them evenly), so a branch is one element at every
     width: beside its box from `sm:`, under it on a phone. */
  const cells = (gridRow: number, spine: ReactNode, branch: ReactNode) => {
    const loopCell = loop ? (
      <LoopCell
        key="loop"
        part={loopPart(gridRow)}
        side={loop.side}
        style={{ gridRow, gridColumn: loop.side === "left" ? 1 : 2 }}
      />
    ) : null;
    const row = (
      <div
        key="row"
        className={`flex min-w-0 flex-col ${hasSide ? "sm:col-span-2 sm:grid sm:grid-cols-2" : ""}`}
        style={{ gridRow }}
      >
        <div className="flex min-w-0 flex-col">{spine}</div>
        {branch}
      </div>
    );
    return loop?.side === "right" ? [row, loopCell] : [loopCell, row];
  };

  return (
    <div className={`grid ${template}`}>
      {d.rows.map((row, i) => {
        const arrow = arrowInto(i);
        const link = d.links?.[i - 1];
        const side = row.kind !== "fork" ? row.side : undefined;
        const offset = row.kind === "decision" && row.kicker !== undefined;
        const node =
          row.kind === "box" ? (
            <Box box={row.box} className="h-full" />
          ) : row.kind === "decision" ? (
            <Decision text={row.text} kicker={row.kicker} toSide={side !== undefined} />
          ) : (
            <Fork row={row} />
          );
        return (
          <Fragment key={i}>
            {arrow && cells(nodeRow(i) - 1, <Down label={link?.label} brand={link?.brand} />, null)}
            {cells(
              nodeRow(i),
              <div className="flex flex-1 flex-col justify-center">{node}</div>,
              side !== undefined ? (
                <Branch
                  branch={side}
                  fromDecision={row.kind === "decision"}
                  onward={i < d.rows.length - 1}
                  offset={offset}
                />
              ) : null,
            )}
          </Fragment>
        );
      })}
      {/* The loop's label, last in reading order (after the box the loop
          leaves from), but placed beside the middle of its run. */}
      {loop !== undefined && (
        <span
          className={`relative self-center py-2 ${LABEL} ${tone()} ${loop.side === "left" ? "mr-[26%] justify-self-end text-right" : "ml-[28%]"}`}
          style={{
            gridColumn: loop.side === "left" ? 1 : 2,
            gridRow: `${to + 1} / ${from}`,
          }}
        >
          {loop.label}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * keys                                                                *
 * ------------------------------------------------------------------ */

/** The centre of column `i` of three, in a 600-unit-wide drawing. */
const KEY_X = [100, 300, 500] as const;

function Keys({ d }: { d: KeysDiagram }) {
  /* A key straight down runs centre to centre; one to a neighbouring
     tool leaves its agent off-centre and lands off-centre, as drawn. */
  const lines = d.keys
    .map(([a, t]) => {
      const lean = a === t ? 0 : a > t ? 40 : -40;
      return `M${KEY_X[a] - lean} 0 L${KEY_X[t] + lean} 100`;
    })
    .join(" ");
  return (
    <div>
      <ul role="list" className="grid grid-cols-3 gap-2 sm:gap-4">
        {d.agents.map((name) => (
          <li key={name} className="flex">
            <Box box={{ kicker: d.agentKicker, text: name }} tight className="w-full" />
          </li>
        ))}
      </ul>
      <div className="relative h-14 sm:h-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <path d={lines} fill="none" strokeWidth={1.25} vectorEffect="non-scaling-stroke" className={LINE} />
        </svg>
      </div>
      <ul role="list" className="grid grid-cols-3 gap-2 sm:gap-4">
        {d.tools.map((name) => (
          <li key={name} className="flex">
            <Box box={{ kicker: d.toolKicker, text: name }} tight className="w-full" />
          </li>
        ))}
      </ul>
      <div className="relative h-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <path
            d="M100 0 V50 M300 0 V100 M500 0 V50 M100 50 H500"
            fill="none"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            className={LINE}
          />
        </svg>
        <Head className="absolute bottom-0 left-1/2 h-1.5 w-2.5 -translate-x-1/2 translate-y-0.5" />
      </div>
      <Box box={d.person} className="mx-auto max-w-xs" />
      <p className={`mx-auto mt-5 w-fit text-center ${LABEL} ${tone()}`}>{d.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * system                                                              *
 * ------------------------------------------------------------------ */

/** A two-way arrowhead pair on a line: up at the top, down at the bottom. */
function TwoWayLine({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex flex-col items-center ${className}`}>
      <Head className="-mb-px h-1.5 w-2.5 rotate-180" />
      <span className="w-px flex-1 bg-muted-foreground/80" />
      <Head className="-mt-px h-1.5 w-2.5" />
    </span>
  );
}

/**
 * A box's two-way link with the agent system, with its label. From
 * `sm:` it is the arrow itself, down the middle of the box's column, its
 * label to the right. On a phone, where the boxes stack, the label sits
 * on the box's edge behind a small two-way mark, and one shared arrow
 * (`StackLink`) joins the stack to the system.
 */
function TwoWay({ label, place }: { label: string; place: "under" | "over" }) {
  return (
    <div
      className={`flex items-center gap-1.5 px-1 sm:grid sm:min-h-14 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-1.5 sm:px-0 ${place === "under" ? "pt-1.5 sm:pt-0" : "pb-1.5 sm:pb-0"}`}
    >
      <span className="hidden sm:block" />
      <TwoWayLine className="h-4 shrink-0 sm:h-auto sm:self-stretch" />
      <span className="text-xs leading-snug sm:self-center sm:py-2">
        <span className={`${LABEL} ${tone()}`}>{label}</span>
      </span>
    </div>
  );
}

/** On a phone: the one arrow between a stack of boxes and the system. */
function StackLink() {
  return (
    <div aria-hidden="true" className="flex h-9 justify-center sm:hidden">
      <TwoWayLine />
    </div>
  );
}

function System({ d }: { d: SystemDiagram }) {
  return (
    <div>
      <ul role="list" className="grid gap-2 sm:grid-cols-3 sm:gap-4">
        {d.above.map(({ box, link }) => (
          <li key={box.text} className="flex flex-col">
            <Box box={box} compact className="flex-1" />
            <TwoWay label={link} place="under" />
          </li>
        ))}
      </ul>
      <StackLink />
      <div className="rounded-lg border border-brand bg-card p-3 sm:p-5">
        <p className={`${KICKER} text-brand`}>{d.system.kicker}</p>
        <p className="mt-1 font-serif text-lg leading-snug font-bold text-foreground sm:text-xl">
          {d.system.text}
        </p>
        <ul role="list" className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-3">
          {d.system.parts.map((part) => (
            <li
              key={part.title}
              className="rounded-md border border-muted-foreground/70 bg-card px-3 py-2.5"
            >
              <p className={TEXT}>{part.title}</p>
              <p className={SUB}>{part.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <StackLink />
      <ul role="list" className="grid gap-2 sm:grid-cols-2 sm:gap-4">
        {d.below.map(({ box, link }) => (
          <li key={box.text} className="flex flex-col">
            <TwoWay label={link} place="over" />
            <Box box={box} compact className="flex-1" />
          </li>
        ))}
      </ul>
    </div>
  );
}
