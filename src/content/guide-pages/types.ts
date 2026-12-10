/**
 * The guide pages' content model (decision-log #95, V4 unit 10).
 *
 * Each guide's page is its PDF's words, word for word (Nate, Dec 10),
 * stored as an ordered list of blocks: one block per heading, paragraph,
 * list, card row, table, quote, picture or diagram, in the PDF's order.
 * The page renders them in that order (`guide-article.tsx`), so the
 * words live here and only here, like the rest of the site's copy.
 *
 * **Inline marks.** A `Rich` string may carry `**bold**` (the PDF's bold
 * lead-ins and emphasis) and `[text](href)` (a link). Nothing else is
 * parsed; quotes and apostrophes are plain straight characters, as on
 * the Guides page.
 *
 * **What is left out** is only what exists for print (the brief): the
 * cover page, each page's running footer and page number, and a table's
 * header row repeated on a continuation page. A section label that the
 * PDF repeats on a continuation page is kept, since it is on the page.
 *
 * No imports, so a content file is plain data.
 */

/** Text with optional `**bold**` and `[text](href)` marks. */
export type Rich = string;

/** A picture from the guide (Asha's art), with its own alt text (DRAFT). */
export type GuidePicture = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  /** Builder DRAFT: the pictures carry no alt text of their own. */
  readonly alt: string;
};

/* ------------------------------------------------------------------ *
 * Diagrams: the PDFs' hand-drawn flowcharts, rebuilt as real text in   *
 * the site's diagram language (#60). Their words are read off the      *
 * pictures (they are not in the PDFs' text layer), so every string in  *
 * a diagram is listed in build note 56 for Nate to check.              *
 * ------------------------------------------------------------------ */

/** One box in a diagram: a mono kicker over its words. */
export type FlowBox = {
  /** The small capitals line, e.g. "Start · New job". */
  readonly kicker?: string;
  readonly text: string;
  /** A second, smaller line under the text. */
  readonly sub?: string;
  /** The diagram's one coral emphasis (the person, the checkpoint). */
  readonly brand?: boolean;
  /** Drawn with a dashed border (an optional part). */
  readonly dashed?: boolean;
};

/** A branch off a box or a decision: its label, then where it goes. */
export type FlowBranch = {
  readonly label?: string;
  /** The label in coral, with the box it leads to. */
  readonly brand?: boolean;
  readonly box: FlowBox;
};

export type FlowRow =
  /** A box on the spine, with an optional branch to its right. */
  | { readonly kind: "box"; readonly box: FlowBox; readonly side?: FlowBranch }
  /** A yes or no question on the spine, with an optional branch to its right. */
  | {
      readonly kind: "decision";
      readonly text: string;
      /** A small capitals line beside it, e.g. "Check · Its rulebook". */
      readonly kicker?: string;
      readonly side?: FlowBranch;
    }
  /**
   * The spine splits into two boxes side by side (left, right), which
   * either end the diagram or meet again in the next row (`merge`).
   */
  | {
      readonly kind: "fork";
      readonly branches: readonly [FlowBranch, FlowBranch];
      readonly merge?: boolean;
    };

/** The arrow into a row from the one above it. */
export type FlowLink = {
  readonly label?: string;
  readonly brand?: boolean;
};

/** A vertical flowchart: boxes and questions down a spine. */
export type FlowDiagram = {
  readonly kind: "flow";
  readonly title: string;
  readonly rows: readonly FlowRow[];
  /** `links[i]` is the arrow into `rows[i + 1]`. */
  readonly links?: readonly (FlowLink | undefined)[];
  /** An arrow from a lower row back up to an earlier one. */
  readonly loop?: {
    readonly side: "left" | "right";
    readonly from: number;
    readonly to: number;
    readonly label: string;
  };
};

/**
 * "Where everything lives" in the two newer guides: agents over your
 * tools, a line for each key an agent holds, and every tool leading to
 * the one place a person steps in.
 */
export type KeysDiagram = {
  readonly kind: "keys";
  readonly title: string;
  readonly agentKicker: string;
  readonly agents: readonly [string, string, string];
  readonly toolKicker: string;
  readonly tools: readonly [string, string, string];
  /** [agent index, tool index] for each line. */
  readonly keys: readonly (readonly [number, number])[];
  readonly person: FlowBox;
  readonly note: string;
};

/** "Where everything lives" in The Small Business Guide to AI. */
export type SystemDiagram = {
  readonly kind: "system";
  readonly title: string;
  /** The three boxes above the system, each with its arrow's label. */
  readonly above: readonly { readonly box: FlowBox; readonly link: string }[];
  readonly system: {
    readonly kicker: string;
    readonly text: string;
    readonly parts: readonly { readonly title: string; readonly text: string }[];
  };
  /** The boxes below it, each with its arrow's label. */
  readonly below: readonly { readonly box: FlowBox; readonly link: string }[];
};

export type GuideDiagram = FlowDiagram | KeysDiagram | SystemDiagram;

/* ------------------------------------------------------------------ *
 * The blocks.                                                         *
 * ------------------------------------------------------------------ */

/** A card in a row of cards. Every field but one is optional. */
export type GuideCard = {
  readonly title?: string;
  readonly body?: Rich;
  /** The "FIX" line, under a rule, behind a coral "Fix" label. */
  readonly fix?: Rich;
};

/** One figure of a "Quick math", "What that's worth" or "Your score". */
export type GuideFigure = { readonly figure: string; readonly text: string };

export type GuideBlock =
  /** A section's title (`<h2>`), behind its label where the PDF has one. */
  | { readonly type: "section"; readonly label?: string; readonly heading: string }
  /** A smaller heading inside a section (`<h3>`). */
  | { readonly type: "subheading"; readonly text: string }
  | { readonly type: "p"; readonly text: Rich }
  /** A short line under a picture or a diagram, as the PDF centres it. */
  | { readonly type: "caption"; readonly text: Rich }
  | {
      readonly type: "list";
      /** Coral diamonds, numbers, or empty check boxes (a checklist). */
      readonly style: "bullet" | "number" | "check";
      readonly items: readonly Rich[];
      /** Each item in its own card, as the newer guides set their checklists. */
      readonly boxed?: boolean;
    }
  /**
   * A row of cards: side by side on a computer, stacked on a phone.
   * `numbered` puts each card's number in a marker; `brand` makes the
   * markers coral, as the PDF's risk cards have them.
   */
  | {
      readonly type: "cards";
      readonly label?: string;
      readonly columns: 2 | 3 | 4 | 5;
      readonly numbered?: "brand" | "plain";
      /** The first card's number, when a row continues another. */
      readonly start?: number;
      readonly items: readonly GuideCard[];
    }
  /** Before and after, two cards with an arrow between them. */
  | {
      readonly type: "compare";
      readonly before: {
        readonly label: string;
        readonly items?: readonly string[];
        readonly text?: string;
        readonly note?: string;
      };
      readonly after: {
        readonly label: string;
        readonly items?: readonly string[];
        readonly text?: string;
        readonly note?: string;
      };
    }
  /** The PDF's big italic quote: the site's coral pull quote. */
  | { readonly type: "quote"; readonly text: string }
  /** "Quick math": three small boxes joined by arrows, then its line. */
  | {
      readonly type: "math";
      readonly label: string;
      readonly figures: readonly [GuideFigure, GuideFigure, GuideFigure];
      readonly note: string;
    }
  /** Numbered steps down the page, an arrow between each (a method). */
  | {
      readonly type: "process";
      readonly items: readonly { readonly title: string; readonly text: string }[];
    }
  /** Numbered steps across the page, an arrow between each (a cycle). */
  | {
      readonly type: "steps";
      readonly items: readonly { readonly title: string; readonly text: string }[];
    }
  | {
      readonly type: "table";
      /** The header row. An empty string leaves that cell blank. */
      readonly head: readonly string[];
      readonly rows: readonly (readonly Rich[])[];
      /** Columns set in the bold weight, as the PDF sets them. */
      readonly strong?: readonly number[];
      /** The column the PDF draws in coral: its header becomes the mark. */
      readonly emphasis?: number;
      /** A dot before each row, from safe (`done`) to risky (`brand`). */
      readonly marks?: readonly ("done" | "muted" | "brand")[];
    }
  /** Figures with a bar under each, and where they come from. */
  | {
      readonly type: "bars";
      readonly rows: readonly {
        readonly label: string;
        readonly figure: string;
        readonly value: number;
        readonly brand?: boolean;
      }[];
      readonly source: string;
    }
  /** One big figure beside the sentence it belongs to. */
  | { readonly type: "stat"; readonly figure: string; readonly text: string }
  /** "What that's worth": figures down the page, then their total. */
  | {
      readonly type: "worth";
      readonly label: string;
      readonly items: readonly GuideFigure[];
      readonly total: GuideFigure;
    }
  /** "Your score": the bands of a checklist's score. */
  | {
      readonly type: "score";
      readonly label: string;
      readonly items: readonly GuideFigure[];
    }
  /** "Start a conversation", and the address. */
  | { readonly type: "contact"; readonly label: string; readonly email: string }
  | {
      readonly type: "sources";
      readonly label: string;
      readonly items: readonly string[];
    }
  | { readonly type: "picture"; readonly picture: GuidePicture }
  | { readonly type: "diagram"; readonly diagram: GuideDiagram }
  /**
   * Where the open part ends (sprint decision D18): every block before
   * this one is open to everyone, every block after it sits behind the
   * name and email box until the visitor has signed up once.
   */
  | { readonly type: "gate" };

/** One guide's page text: the PDF's title block and every block after it. */
export type GuideText = {
  /** The PDF's own line under its title (the hero's line). */
  readonly subtitle: string;
  /** The title's coral payoff phrase, matched verbatim. */
  readonly accentPhrase: string;
  /** Builder DRAFT. */
  readonly searchTitle: string;
  /** Builder DRAFT. */
  readonly searchDescription: string;
  readonly blocks: readonly GuideBlock[];
};
