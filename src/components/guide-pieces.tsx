import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { INLINE_LINK_CLASS } from "@/components/arrow-link";
import { GuideDiagramView } from "@/components/guide-diagrams";
import { RichText } from "@/components/rich-text";
import { GUIDE_PAGE } from "@/content/guide-pages/copy";
import type { GuideBlock } from "@/content/guide-pages";

/**
 * **The guide pages' pieces** (decision-log #95, V4 unit 10): each kind
 * of PDF piece as a web piece in the site's own language, one renderer
 * per block kind (`GuideBlockView`). The guide's look is not copied: its
 * cream cards, coral fills and serif notes become the site's dark cards,
 * coral marks and type (sprint rule: colours are marks, never fills).
 *
 * - Section labels and page titles → the mono eyebrow and a Playfair
 *   `<h2>`, as the V4 guide page board sets the guide's headings.
 * - Paragraphs and lists → the board's body type and coral diamonds.
 * - Cards (the risks, the guardrails, "Inside this guide") → the site's
 *   `card` surface: side by side from `sm:`, stacked on a phone; rows of
 *   four or five break out of the text column on a computer
 *   (`WIDE`), where the column is too narrow for them.
 * - "FIX" lines → a coral "Fix" label inside their card, under a rule.
 * - Big italic quotes → the site's coral Playfair-italic aside, behind a
 *   thin coral bar (the PDF's own bar).
 * - Quick math → three small boxes joined by arrows; the last, the
 *   point, is coral-bordered where the PDF fills it.
 * - Numbered markers stay numbered: a ring with the number, coral where
 *   the PDF's is coral.
 *
 * No reveal-on-scroll inside the article: the guide is read, not
 * browsed, and the board shows no motion there.
 */

/** The board's body type. */
const BODY = "text-base leading-relaxed text-foreground md:text-lg";
/** The site's mono micro-label (the board's eyebrows and table heads). */
export const GUIDE_CAPTION =
  "font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground";
/** A card title: Playfair, a step below the section headings. */
const CARD_TITLE =
  "font-serif text-lg leading-[1.15] font-bold tracking-tight text-foreground md:text-xl";
/** A figure (a number with its unit), set as every figure on the site is. */
const FIGURE =
  "font-sans text-2xl leading-[1.05] font-medium tracking-tight tabular-nums md:text-3xl";
/** The site's card surface, without the tiles' hover (nothing here is a link). */
const CARD = "rounded-xl border border-border bg-card";
/**
 * Where a piece breaks out of the 42rem text column: from `lg:` it may
 * run to 56rem, still starting at the column's left edge.
 */
export const WIDE = "lg:w-[56rem] lg:max-w-[calc(100vw-8rem)]";

/** The space above each kind of block (none above the first). */
function gap(block: GuideBlock): string {
  switch (block.type) {
    case "section":
      return "mt-12 md:mt-16";
    case "subheading":
      return "mt-10";
    case "p":
    case "list":
    case "caption":
      return "mt-4";
    default:
      return "mt-8";
  }
}

export function GuideBlockView({
  block,
  first = false,
  index,
}: {
  block: GuideBlock;
  /** The article's first block: no space above it, and its picture loads first. */
  first?: boolean;
  /** For the headings' ids. */
  index: number;
}) {
  const space = first ? "" : gap(block);
  switch (block.type) {
    case "section":
      return (
        <div className={space}>
          {block.label !== undefined && (
            <p className={`mb-4 ${GUIDE_CAPTION}`}>{block.label}</p>
          )}
          <h2
            id={`guide-part-${index}`}
            className="font-serif text-2xl leading-[1.08] font-bold tracking-tight text-balance text-foreground md:text-3xl"
          >
            {block.heading}
          </h2>
        </div>
      );
    case "subheading":
      return (
        <h3
          className={`${space} font-serif text-xl leading-[1.15] font-bold tracking-tight text-foreground md:text-2xl`}
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className={`${space} ${BODY}`}>
          <RichText text={block.text} />
        </p>
      );
    case "caption":
      return (
        <p className={`${space} text-sm leading-relaxed text-muted-foreground md:text-base`}>
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return <GuideList block={block} className={space} />;
    case "cards":
      return <GuideCards block={block} className={space} />;
    case "compare":
      return <GuideCompare block={block} className={space} />;
    case "quote":
      return (
        <blockquote className={`${space} md:mt-10`}>
          <span aria-hidden="true" className="block h-[3px] w-12 rounded-full bg-brand" />
          <p className="mt-5 font-serif text-xl leading-snug text-brand italic md:text-2xl">
            {block.text}
          </p>
        </blockquote>
      );
    case "math":
      return <GuideMath block={block} className={space} />;
    case "process":
      return <GuideProcess block={block} className={space} />;
    case "steps":
      return <GuideSteps block={block} className={space} />;
    case "table":
      return <GuideTable block={block} className={space} />;
    case "bars":
      return <GuideBars block={block} className={space} />;
    case "stat":
      return (
        <div
          className={`${space} ${CARD} flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-6 md:p-6`}
        >
          <p className={`${FIGURE} shrink-0 text-brand md:text-4xl`}>{block.figure}</p>
          <p className="text-base leading-relaxed text-foreground">{block.text}</p>
        </div>
      );
    case "worth":
      return <GuideWorth block={block} className={space} />;
    case "score":
      return (
        <div className={space}>
          <p className={GUIDE_CAPTION}>{block.label}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3 md:gap-4">
            {block.items.map((item, i) => {
              const point = i === block.items.length - 1;
              return (
                <li
                  key={item.figure}
                  className={`rounded-xl border bg-card p-5 ${point ? "border-brand" : "border-border"}`}
                >
                  <p className={`${FIGURE} ${point ? "text-brand" : "text-foreground"}`}>
                    {item.figure}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground md:text-base">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      );
    case "contact":
      return (
        <div className={`${space} ${CARD} p-6 md:p-8`}>
          <p className={GUIDE_CAPTION}>{block.label}</p>
          <p className="mt-3">
            <a
              href={`mailto:${block.email}`}
              className={`font-serif text-2xl leading-[1.15] font-bold tracking-tight break-words md:text-3xl ${INLINE_LINK_CLASS}`}
            >
              {block.email}
            </a>
          </p>
        </div>
      );
    case "sources":
      return (
        <div className={space}>
          <p className={GUIDE_CAPTION}>{block.label}</p>
          <ul className="mt-3 space-y-2">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-muted-foreground"
                />
                <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "picture":
      return (
        <figure className={space}>
          <Image
            src={block.picture.src}
            width={block.picture.width}
            height={block.picture.height}
            alt={block.picture.alt}
            sizes="(min-width: 768px) 42rem, calc(100vw - 3rem)"
            loading={first ? "eager" : "lazy"}
            fetchPriority={first ? "high" : undefined}
            className="h-auto w-full rounded-xl border border-border"
          />
        </figure>
      );
    case "diagram":
      return (
        <div className={`${space} ${block.diagram.kind === "system" ? WIDE : ""}`}>
          <GuideDiagramView diagram={block.diagram} />
        </div>
      );
    case "gate":
      return null;
  }
}

/* ------------------------------------------------------------------ */

/**
 * A numbered marker: the number in a ring, coral (`brand`) or quiet
 * (`plain`). The number is text, read with what it numbers.
 */
function NumberMark({ n, tone, size = "sm" }: { n: number; tone: "brand" | "plain"; size?: "sm" | "lg" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border font-mono tabular-nums ${
        size === "lg" ? "size-9 text-sm" : "size-7 text-xs"
      } ${tone === "brand" ? "border-brand text-brand" : "border-muted-foreground/70 text-muted-foreground"}`}
    >
      {n}
    </span>
  );
}

/** An arrow between two pieces: across from `sm:` (or `lg:`), down on a phone. */
function Between({ from = "sm" }: { from?: "sm" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className="flex items-center justify-center text-muted-foreground"
    >
      <ArrowIcon
        className={`size-5 rotate-90 ${from === "sm" ? "sm:rotate-0" : "lg:rotate-0"}`}
      />
    </span>
  );
}

function GuideList({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "list" }>;
  className: string;
}) {
  const Tag = block.style === "number" ? "ol" : "ul";
  return (
    <Tag role="list" className={`${className} ${block.boxed ? "space-y-2" : "space-y-3"}`}>
      {block.items.map((item, i) => (
        <li
          key={item}
          className={`flex gap-3 ${block.boxed ? `${CARD} items-center px-4 py-3.5 md:px-5` : ""}`}
        >
          {block.style === "bullet" && (
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand md:mt-3"
            />
          )}
          {block.style === "number" && (
            <span className={`${BODY} w-5 shrink-0 tabular-nums`}>{i + 1}.</span>
          )}
          {block.style === "check" && (
            <span
              aria-hidden="true"
              className={`size-4 shrink-0 rounded-[3px] border-[1.5px] border-muted-foreground ${block.boxed ? "" : "mt-1 md:mt-1.5"}`}
            />
          )}
          <span className={BODY}>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </Tag>
  );
}

const COLUMNS: Record<2 | 3 | 4 | 5, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: `sm:grid-cols-2 lg:grid-cols-4 ${WIDE}`,
  5: `sm:grid-cols-2 lg:grid-cols-5 ${WIDE}`,
};

function GuideCards({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "cards" }>;
  className: string;
}) {
  const start = block.start ?? 1;
  return (
    <div className={className}>
      {block.label !== undefined && <p className={`mb-4 ${GUIDE_CAPTION}`}>{block.label}</p>}
      <ul role="list" className={`grid gap-3 md:gap-4 ${COLUMNS[block.columns]}`}>
        {block.items.map((card, i) => (
          <li key={i} className={`${CARD} flex flex-col p-5 md:p-6`}>
            {card.title !== undefined ? (
              <div className="flex items-center gap-3">
                {block.numbered !== undefined && (
                  <NumberMark n={start + i} tone={block.numbered} />
                )}
                <h3 className={`${CARD_TITLE} min-w-0`}>{card.title}</h3>
              </div>
            ) : (
              block.numbered !== undefined && (
                <NumberMark n={start + i} tone={block.numbered} />
              )
            )}
            {card.body !== undefined && (
              <p
                className={`${card.title !== undefined || block.numbered !== undefined ? "mt-3" : ""} text-sm leading-relaxed text-foreground md:text-base`}
              >
                <RichText text={card.body} />
              </p>
            )}
            {card.fix !== undefined && (
              <p className="mt-4 flex gap-3 border-t border-border pt-4 text-sm leading-relaxed font-medium text-foreground md:text-base">
                <span className="shrink-0 pt-0.5 font-mono text-[0.7rem] tracking-[0.14em] text-brand uppercase md:pt-1">
                  {GUIDE_PAGE.fix}
                </span>
                <span>
                  <RichText text={card.fix} />
                </span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CompareCard({
  side,
  point,
}: {
  side: Extract<GuideBlock, { type: "compare" }>["before"];
  /** The after card: coral border, label and diamonds, as the PDF has it. */
  point: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-xl border bg-card p-5 md:p-6 ${point ? "border-brand" : "border-border"}`}
    >
      <p className={`${GUIDE_CAPTION} ${point ? "text-brand" : ""}`}>{side.label}</p>
      {side.items !== undefined && (
        <ul role="list" className="mt-4 space-y-2.5">
          {side.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className={
                  point
                    ? "mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
                    : "mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-muted-foreground"
                }
              />
              <span className="text-base leading-relaxed text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      )}
      {side.text !== undefined && (
        <p className="mt-4 text-base leading-relaxed text-foreground">{side.text}</p>
      )}
      {side.note !== undefined && (
        <p className="mt-auto pt-5 font-serif text-base text-brand italic md:text-lg">
          {side.note}
        </p>
      )}
    </div>
  );
}

function GuideCompare({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "compare" }>;
  className: string;
}) {
  return (
    <div
      className={`${className} grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4`}
    >
      <CompareCard side={block.before} point={false} />
      <Between />
      <CompareCard side={block.after} point />
    </div>
  );
}

function GuideMath({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "math" }>;
  className: string;
}) {
  const parts: ReactNode[] = [];
  block.figures.forEach((fig, i) => {
    const point = i === block.figures.length - 1;
    if (i > 0) parts.push(<Between key={`a${i}`} />);
    parts.push(
      <li
        key={fig.figure}
        className={`flex flex-col justify-center rounded-xl border bg-card px-4 py-5 text-center ${point ? "border-brand" : "border-border"}`}
      >
        <p className={`${FIGURE} ${point ? "text-brand" : "text-foreground"}`}>{fig.figure}</p>
        <p className="mt-2 text-sm leading-snug text-muted-foreground">{fig.text}</p>
      </li>,
    );
  });
  return (
    <div className={className}>
      <p className={GUIDE_CAPTION}>{block.label}</p>
      <ul
        role="list"
        className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]"
      >
        {parts}
      </ul>
      <p className={`mt-4 ${BODY}`}>{block.note}</p>
    </div>
  );
}

function GuideProcess({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "process" }>;
  className: string;
}) {
  return (
    <ol role="list" className={className}>
      {block.items.map((item, i) => {
        const last = i === block.items.length - 1;
        return (
          <li key={item.title} className="flex gap-4 md:gap-5">
            <div className="flex flex-col items-center">
              <NumberMark n={i + 1} tone="brand" size="lg" />
              {!last && (
                <span aria-hidden="true" className="flex flex-1 flex-col items-center py-1.5">
                  <span className="w-px flex-1 bg-muted-foreground/80" />
                  <svg viewBox="0 0 10 6" className="h-1.5 w-2.5 text-muted-foreground" fill="none">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </div>
            <div className={`min-w-0 pt-1 ${last ? "" : "pb-6"}`}>
              <h3 className="text-base leading-snug font-semibold text-foreground md:text-lg">
                {item.title}
              </h3>
              <p className="mt-1 text-base leading-relaxed text-foreground">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function GuideSteps({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "steps" }>;
  className: string;
}) {
  const parts: ReactNode[] = [];
  block.items.forEach((item, i) => {
    if (i > 0) parts.push(<Between key={`a${i}`} from="lg" />);
    parts.push(
      <li key={item.title} className={`${CARD} p-5`}>
        <NumberMark n={i + 1} tone="brand" />
        <h3 className="mt-3 text-base leading-snug font-semibold text-foreground">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground">{item.text}</p>
      </li>,
    );
  });
  return (
    <ol
      role="list"
      className={`${className} ${WIDE} grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]`}
    >
      {parts}
    </ol>
  );
}

const ROW_MARK = { done: "bg-done", muted: "bg-muted-foreground", brand: "bg-brand" } as const;

/**
 * A table, as a real table at every width (explicit roles keep its
 * semantics when a phone restyles it). On a phone each row becomes a
 * small card: its first cell as the title, the others under their
 * column's label (the label is hidden from assistive tech, which reads
 * the column header itself).
 */
function GuideTable({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "table" }>;
  className: string;
}) {
  const strong = new Set(block.strong ?? []);
  const cols = block.head.length;
  const grid = cols === 3 ? "sm:grid-cols-[1fr_1fr_1fr]" : "sm:grid-cols-[2fr_5fr]";
  return (
    <div className={`${className} ${CARD} overflow-hidden`}>
      <table role="table" className="block w-full text-left">
        <thead role="rowgroup" className="hidden sm:block">
          <tr role="row" className={`grid gap-4 border-b border-border px-5 py-3 ${grid}`}>
            {block.head.map((h, j) => (
              <th
                key={j}
                role="columnheader"
                scope="col"
                className={`${GUIDE_CAPTION} font-normal ${block.emphasis === j ? "text-brand" : ""} ${j === 0 && block.marks ? "pl-6" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block">
          {block.rows.map((row, i) => (
            <tr
              key={i}
              role="row"
              className={`grid gap-1.5 px-5 py-4 sm:gap-4 ${grid} ${i > 0 ? "border-t border-border" : ""}`}
            >
              {row.map((cell, j) => {
                const Cell = j === 0 ? "th" : "td";
                return (
                  <Cell
                    key={j}
                    role={j === 0 ? "rowheader" : "cell"}
                    {...(j === 0 ? { scope: "row" } : {})}
                    className={`flex gap-3 text-base leading-relaxed ${strong.has(j) ? "font-semibold" : "font-normal"} ${
                      block.emphasis === j ? "text-brand" : "text-foreground"
                    }`}
                  >
                    {j === 0 && block.marks && (
                      <span
                        aria-hidden="true"
                        className={`mt-2 size-2.5 shrink-0 rounded-full ${ROW_MARK[block.marks[i]]}`}
                      />
                    )}
                    <span className="min-w-0">
                      {j > 0 && block.head[j] !== "" && (
                        <span aria-hidden="true" className={`mb-0.5 block sm:hidden ${GUIDE_CAPTION} ${block.emphasis === j ? "text-brand" : ""}`}>
                          {block.head[j]}
                        </span>
                      )}
                      <RichText text={cell} />
                    </span>
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GuideBars({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "bars" }>;
  className: string;
}) {
  return (
    <div className={`${className} ${CARD} p-5 md:p-6`}>
      <ul role="list" className="space-y-5">
        {block.rows.map((row) => (
          <li key={row.label}>
            <div className="flex items-end justify-between gap-4">
              <span className="text-base leading-snug text-foreground">{row.label}</span>
              <span className={`${FIGURE} shrink-0 ${row.brand ? "text-brand" : "text-foreground"}`}>
                {row.figure}
              </span>
            </div>
            <span aria-hidden="true" className="mt-2.5 block h-2 rounded-full bg-muted">
              <span
                className={`block h-full rounded-full ${row.brand ? "bg-brand" : "bg-muted-foreground"}`}
                style={{ width: `${row.value}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{block.source}</p>
    </div>
  );
}

function GuideWorth({
  block,
  className,
}: {
  block: Extract<GuideBlock, { type: "worth" }>;
  className: string;
}) {
  return (
    <div className={className}>
      <p className={GUIDE_CAPTION}>{block.label}</p>
      <ul role="list" className="mt-2">
        {block.items.map((item) => (
          <li key={item.figure} className="border-t border-border py-4">
            <p className={`${FIGURE} text-foreground`}>{item.figure}</p>
            <p className="mt-2 text-base leading-relaxed text-foreground">{item.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-2 rounded-xl border border-brand bg-card p-5 md:p-6">
        <p className={`${FIGURE} text-brand md:text-4xl`}>{block.total.figure}</p>
        <p className="mt-2 text-base leading-relaxed text-foreground">{block.total.text}</p>
      </div>
    </div>
  );
}
