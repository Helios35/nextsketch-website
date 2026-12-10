import type { ReactNode } from "react";
import {
  AgentHub,
  D_LABEL,
  DiagramSvg,
  DoneTitle,
  Packet,
  Place,
  ROW_GRID,
  RowDiagram,
} from "@/components/diagram";
import { PRODUCT_SUPPORT } from "@/content/diagrams";

/**
 * Product support for a law firm's client portal (decision-log #91, V4
 * unit 07): What we do's item 06, the V4 Home board's close-up, drawn
 * in the diagram language of #60. It reworks AI Product Development's
 * ongoing support chart (#53, #60, #75; `product-team-diagram.tsx` until
 * #91), whose twelve weeks of users and scrubbable reading retire with
 * it.
 *
 * **The portal's load time, watched live:** a line that runs rough at
 * about 2.4s, one spike where uploads went slow (the diagram's one
 * coral emphasis: its diamond, its label, and the day's bar under the
 * chart), a dashed mark where it was fixed, and a lower, steadier line
 * since, at 0.8s now, with the agent at its end and a dot travelling
 * the whole line (#62). "Live" and "Fixed" are done states in the done
 * colour (call O8), each beside its word. Under the chart, three tiles:
 * uptime with one bar per day, errors today, updates this month.
 *
 * **Below 28rem of width** (a phone), "Fixed" starts just right of its
 * dashed line instead of centring on it, so it clears "Slow uploads"
 * (the labels keep their size while the drawing shrinks). From 28rem it
 * centres on the line, as the board draws it. A builder call (#91).
 *
 * **Geometry, from the board:** one 400 by 300 drawing at every width
 * (`ROW_GRID`), each part placed in those units. Reduced motion shows
 * it complete and still: no dot, the ring at rest.
 *
 * `role="img"` named by `PRODUCT_SUPPORT.label`; the drawing is hidden
 * from assistive tech, which hears that one sentence. Server component.
 */

const G = ROW_GRID;

const AT = {
  panel: G.place([12, 10, 376, 190]),
  head: G.place([12, 10, 376, 24]),
  loadTime: G.place([24, 62, 116, 12]),
  spike: G.place([100, 48, 100, 12]),
  fixed: G.place([210, 48, 60, 12]),
  now: G.place([250, 126, 76, 12]),
  /** The line's end, where the agent sits. */
  agent: G.place([356, 159, 0, 0]),
  tiles: [
    G.place([12, 210, 120, 80]),
    G.place([140, 210, 120, 80]),
    G.place([268, 210, 120, 80]),
  ],
};

/** Before the fix: rough, with the spike at (150, 72). */
const BEFORE =
  "M24,106 L42,100 L60,108 L78,98 L96,105 L114,96 L130,103 L142,84 L150,72 L158,86 L168,104 L184,99 L200,106 L216,100 L240,103";
/** Since the fix at x 240: lower and steadier. */
const AFTER = "M240,103 L250,136 L260,156 L276,160 L294,157 L312,161 L330,158 L356,159";
/** The whole line, for the travelling dot. */
const WHOLE = `${BEFORE} ${AFTER.replace("M240,103 ", "")}`;

/** The agent at the line's end, centred on its point. */
const AGENT = {
  className: "absolute top-0 left-0 z-[1] size-6 -translate-x-1/2 -translate-y-1/2",
  style: {},
};

/** A tile's figure: the body step inside a drawing, stepping up with it. */
const VALUE = "truncate text-xs leading-none font-medium tabular-nums text-foreground @md:text-sm";

function Tile({ label, value, children }: { label: string; value: string; children?: ReactNode }) {
  return (
    <div className="flex size-full min-w-0 flex-col justify-center gap-1.5 rounded-md border border-border bg-card px-2 @md:px-2.5">
      <span className={`${D_LABEL} truncate text-muted-foreground`}>{label}</span>
      <span className={VALUE}>{value}</span>
      {children}
    </div>
  );
}

export function ProductSupportDiagram() {
  const c = PRODUCT_SUPPORT;
  return (
    <RowDiagram label={c.label}>
      <Place at={AT.panel} className="rounded-md border border-border bg-card" />
      <Place
        at={AT.head}
        className="flex items-center justify-between gap-2 border-b border-border px-2 @md:px-2.5"
      >
        <span className={`${D_LABEL} text-muted-foreground`}>{c.title}</span>
        <DoneTitle>{c.live}</DoneTitle>
      </Place>

      <DiagramSvg grid={G}>
        <g>
          <path
            d="M24,186 H372"
            fill="none"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            className="stroke-border"
          />
          <path
            d="M240,62 V186"
            fill="none"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            className="stroke-muted-foreground/80 [stroke-dasharray:3_4]"
          />
          <path
            d={BEFORE}
            fill="none"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-muted-foreground/80"
          />
          <path
            d={AFTER}
            fill="none"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-foreground"
          />
          <rect
            x={147}
            y={69}
            width={6}
            height={6}
            transform="rotate(45 150 72)"
            className="fill-brand"
          />
        </g>
        <Packet d={WHOLE} duration={6.5} delay={0} />
      </DiagramSvg>

      <Place at={AT.loadTime}>
        <span className={`${D_LABEL} flex size-full items-center gap-1.5`}>
          <span className="text-muted-foreground">{c.loadTime.label}</span>
          <span className="text-foreground">{c.loadTime.value}</span>
        </span>
      </Place>
      <Place at={AT.spike}>
        <span className={`${D_LABEL} flex size-full items-center justify-center text-brand`}>
          {c.spike}
        </span>
      </Place>
      <Place at={AT.fixed}>
        <span
          className={`${D_LABEL} flex size-full items-center justify-start gap-1 pl-[57%] text-done @md:justify-center @md:pl-0`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-2.5 shrink-0 text-done"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          >
            <path d="M2.5 6.2 5 8.5l4.5-5" />
          </svg>
          {c.fixed}
        </span>
      </Place>
      <Place at={AT.now}>
        <span className={`${D_LABEL} flex size-full items-center justify-end gap-1.5`}>
          <span className="text-muted-foreground">{c.now.label}</span>
          <span className="text-foreground">{c.now.value}</span>
        </span>
      </Place>
      <Place at={AT.agent}>
        <AgentHub at={AGENT} />
      </Place>

      <Place at={AT.tiles[0]}>
        <Tile label={c.uptime.label} value={c.uptime.value}>
          {/* One bar per day; the slow day takes the spike's coral. */}
          <span aria-hidden="true" className="flex h-1.5 gap-px">
            {Array.from({ length: c.days }, (_, i) => (
              <span
                key={i}
                className={`flex-1 rounded-[1px] ${i === c.slowDay ? "bg-brand" : "bg-muted-foreground opacity-50"}`}
              />
            ))}
          </span>
        </Tile>
      </Place>
      {c.tiles.map((tile, i) => (
        <Place key={tile.label} at={AT.tiles[i + 1]}>
          <Tile label={tile.label} value={tile.value} />
        </Place>
      ))}
    </RowDiagram>
  );
}
