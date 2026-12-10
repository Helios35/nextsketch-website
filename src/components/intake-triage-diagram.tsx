import {
  AgentHub,
  D_FIGURE,
  D_LABEL,
  D_TEXT,
  DiagramFrame,
  DiagramSvg,
  diagramGrid,
  DoneTitle,
  Packet,
  Place,
  type Rect,
} from "@/components/diagram";
import { DiagramStage } from "@/components/diagram-stage";
import { ScrollReveal } from "@/components/scroll-reveal";
import { INTAKE_TRIAGE } from "@/content/diagrams";

/**
 * Intake triage at a law firm (decision-log #91, V4 unit 07): What we
 * do's item 01, the V4 Home board's close-up, drawn in the diagram
 * language of #60. It reworks the agentic page's email triage (#57),
 * which drew one crowded inbox, into the board's two columns.
 *
 * **Left, "Coming in · Overnight":** the four ways a message arrives
 * (calls, texts, web forms, email), each with a sample and the agent at
 * its edge, its ring pulsing (#62). **Right, "Every morning · Sorted":**
 * the four lanes they land in, each with its count, the channels its
 * sample came by, and "Draft" where the replies are drafted. Between
 * them every channel runs straight across, and a dashed spine carries
 * the dots that change lanes.
 *
 * **Coral, once** (docs/04-ux-spec.md §Accent rules): the urgent lane,
 * its edge, its diamond and the two dots that end there (the missed
 * call and the hearing email). "Sorted" is a done state, in the done
 * colour behind its dot (#80).
 *
 * **Geometry, from the board:** a 300 by 400 drawing below 24rem of
 * width and a 400 by 300 one from it (`diagramGrid("sm")`), each part
 * placed in those units. Dots leave one lane for another along the
 * spine, so they are placed with `Packet` rather than `Flow`. Reduced
 * motion shows the drawing complete and still: no dot, a solid spine, a
 * ring at rest.
 *
 * **The narrow drawing makes room (builder call, #91).** The board only
 * shows the wide drawing; at a phone's width each column is about 100px,
 * so below 24rem the header keeps its kicker and drops its title, the
 * lanes drop their channel icons, and a channel's row keeps only the
 * agent's own half-width at its edge, so the samples read further
 * before they truncate. Every word is still in the accessible name.
 *
 * `role="img"` named by `INTAKE_TRIAGE.label`; the drawing is hidden
 * from assistive tech, which hears that one sentence. Server component.
 */

const GRID = diagramGrid("sm", { w: 300, h: 400 }, { w: 400, h: 300 });

/** Row tops and height in each drawing: four rows under a header. */
const TALL_ROW = { y: [34, 123, 212, 301], h: 89 };
const WIDE_ROW = { y: [32, 96.5, 161, 225.5], h: 64.5 };

const rowAt = (side: "in" | "out", i: number) =>
  GRID.place(
    [side === "in" ? 8 : 182, TALL_ROW.y[i], 110, TALL_ROW.h] as Rect,
    [side === "in" ? 12 : 250, WIDE_ROW.y[i], 138, WIDE_ROW.h] as Rect,
  );

const AT = {
  panelIn: GRID.place([8, 10, 110, 380], [12, 10, 138, 280]),
  panelOut: GRID.place([182, 10, 110, 380], [250, 10, 138, 280]),
  headIn: GRID.place([8, 10, 110, 24], [12, 10, 138, 22]),
  headOut: GRID.place([182, 10, 110, 24], [250, 10, 138, 22]),
};

/** Each row's centre line, and the spine between the columns. */
const TALL_Y = TALL_ROW.y.map((y) => y + TALL_ROW.h / 2);
const WIDE_Y = WIDE_ROW.y.map((y) => y + WIDE_ROW.h / 2);

/**
 * A dot from channel `from` to lane `to`: straight across, or down (or
 * up) the spine with rounded corners. The board's six: calls and email
 * to urgent (coral), texts to clients, web forms to new cases, and
 * email to clients and to archived.
 */
const ROUTES = [
  { from: 0, to: 0, tone: "brand", duration: 4.6, delay: 0 },
  { from: 1, to: 2, tone: "foreground", duration: 5, delay: 0.8 },
  { from: 2, to: 1, tone: "foreground", duration: 5, delay: 1.7 },
  { from: 3, to: 0, tone: "brand", duration: 5.6, delay: 2.6 },
  { from: 3, to: 2, tone: "foreground", duration: 5, delay: 3.5 },
  { from: 3, to: 3, tone: "foreground", duration: 4.6, delay: 4.2 },
] as const;

function routePath(
  from: number,
  to: number,
  ys: readonly number[],
  x0: number,
  spine: number,
  x1: number,
): string {
  const a = ys[from];
  const b = ys[to];
  if (a === b) return `M${x0},${a} H${x1}`;
  const s = b > a ? 1 : -1;
  return `M${x0},${a} H${spine - 8} Q${spine},${a} ${spine},${a + 8 * s} V${b - 8 * s} Q${spine},${b} ${spine + 8},${b} H${x1}`;
}

function Lines({ mode }: { mode: "tall" | "wide" }) {
  const tall = mode === "tall";
  const ys = tall ? TALL_Y : WIDE_Y;
  const [x0, spine, x1] = tall ? [118, 150, 182] : [150, 200, 250];
  return (
    <DiagramSvg grid={GRID} mode={mode}>
      <g>
        {ys.map((y) => (
          <path
            key={y}
            d={`M${x0},${y} H${x1}`}
            fill="none"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            className="stroke-muted-foreground/80"
          />
        ))}
        <path
          d={`M${spine},${ys[0]} V${ys[ys.length - 1]}`}
          fill="none"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          className="stroke-muted-foreground/80 [stroke-dasharray:3_4] motion-safe:animate-diagram-dash"
        />
      </g>
      <g>
        {ROUTES.map((r) => (
          <Packet
            key={`${r.from}-${r.to}`}
            d={routePath(r.from, r.to, ys, x0, spine, x1)}
            duration={r.duration}
            delay={r.delay}
            tone={r.tone}
          />
        ))}
      </g>
    </DiagramSvg>
  );
}

type Glyph = "phone" | "text" | "form" | "mail";

/** A channel's glyph, inline SVG (§Interaction vocabulary). */
function ChannelIcon({ icon }: { icon: Glyph }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-3 shrink-0 text-muted-foreground"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon === "phone" && (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      )}
      {icon === "text" && (
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      )}
      {icon === "form" && (
        <>
          <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
          <path d="M14 2v4a2 2 0 0 0 2 2h4" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
        </>
      )}
      {icon === "mail" && (
        <>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </>
      )}
    </svg>
  );
}

/** A panel's header row: the kicker, then the title (or a done state). */
function Head({
  kicker,
  title,
  done = false,
}: {
  kicker: string;
  title: string;
  done?: boolean;
}) {
  return (
    <div className="flex size-full items-center justify-between gap-2 border-b border-border px-2 @md:px-2.5">
      <span className={`${D_LABEL} text-muted-foreground`}>{kicker}</span>
      <span className="hidden min-w-0 @sm:inline-flex">
        {done ? (
          <DoneTitle>{title}</DoneTitle>
        ) : (
          <span className={`${D_LABEL} truncate text-foreground`}>{title}</span>
        )}
      </span>
    </div>
  );
}

/** The agent at a channel's edge, centred on the panel's right border. */
const EDGE = {
  className: "absolute top-1/2 right-0 z-[1] size-6 translate-x-1/2 -translate-y-1/2",
  style: {},
};

export function IntakeTriageDiagram() {
  const c = INTAKE_TRIAGE;
  const last = c.channels.length - 1;
  return (
    <div role="img" aria-label={c.label} className="w-full">
      <div aria-hidden="true">
        <ScrollReveal>
          <DiagramFrame surface="card">
            <DiagramStage tall={GRID.tall} wide={GRID.wide} breakpoint="sm">
              <Lines mode="tall" />
              <Lines mode="wide" />

              <Place at={AT.panelIn}>
                <ScrollReveal delay={120} className="size-full">
                  <div className="size-full rounded-md border border-border bg-card" />
                </ScrollReveal>
              </Place>
              <Place at={AT.panelOut}>
                <ScrollReveal delay={200} className="size-full">
                  <div className="size-full rounded-md border border-border bg-card" />
                </ScrollReveal>
              </Place>
              <Place at={AT.headIn}>
                <Head kicker={c.in.kicker} title={c.in.title} />
              </Place>
              <Place at={AT.headOut}>
                <Head kicker={c.out.kicker} title={c.out.title} done />
              </Place>

              {c.channels.map((ch, i) => (
                <Place key={ch.name} at={rowAt("in", i)}>
                  <div
                    className={`relative flex size-full min-w-0 items-center pr-4 pl-2.5 @sm:pr-7 ${i < last ? "border-b border-border" : ""}`}
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex min-w-0 items-center gap-1.5">
                        <ChannelIcon icon={ch.icon} />
                        <span className={`${D_TEXT} truncate font-medium text-foreground`}>
                          {ch.name}
                        </span>
                      </span>
                      <span className={`${D_TEXT} block truncate text-muted-foreground`}>
                        {ch.sample}
                      </span>
                    </span>
                    <AgentHub at={EDGE} />
                  </div>
                </Place>
              ))}

              {c.lanes.map((lane, i) => (
                <Place key={lane.label} at={rowAt("out", i)}>
                  <div
                    className={`flex size-full min-w-0 flex-col justify-center gap-1 px-2 @md:px-2.5 ${i < last ? "border-b border-border" : ""} ${"urgent" in lane ? "border-l-2 border-l-brand pl-1.5 @md:pl-2" : ""}`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`${D_LABEL} flex items-center gap-1.5 ${"urgent" in lane ? "text-brand" : "text-muted-foreground"}`}
                      >
                        {"urgent" in lane && (
                          <span className="size-1.5 shrink-0 rotate-45 bg-brand" />
                        )}
                        {lane.label}
                      </span>
                      <span className={`${D_FIGURE} text-foreground`}>{lane.count}</span>
                    </span>
                    <span className="flex min-w-0 items-center gap-1">
                      <span className="hidden shrink-0 items-center gap-1 @sm:flex">
                        {lane.icons.map((icon) => (
                          <ChannelIcon key={icon} icon={icon} />
                        ))}
                      </span>
                      <span className={`${D_TEXT} min-w-0 flex-1 truncate text-muted-foreground`}>
                        {lane.sample}
                      </span>
                      {"draft" in lane && (
                        <span
                          className={`${D_LABEL} shrink-0 rounded-sm border border-muted-foreground/60 px-1 py-0.5 text-muted-foreground`}
                        >
                          {c.draftTag}
                        </span>
                      )}
                    </span>
                  </div>
                </Place>
              ))}
            </DiagramStage>
          </DiagramFrame>
        </ScrollReveal>
      </div>
    </div>
  );
}
