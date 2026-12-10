import type { ReactNode } from "react";
import { INLINE_LINK_CLASS } from "@/components/arrow-link";

/**
 * **A guide's inline text** (decision-log #95, V4 unit 10): a content
 * string with two marks, `**bold**` (the guides' bold lead-ins and
 * emphasis, set `font-semibold` as the V4 guide page board sets them)
 * and `[text](href)` (a link, in the site's inline coral link). Nothing
 * else is parsed, so every other character renders as written. Bold may
 * hold a link (the AI guide's closing "Start a conversation at
 * hello@nextsketch.com." is both). Server-safe.
 */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }): ReactNode {
  return render(text, "r");
}

function render(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const match of text.matchAll(TOKEN)) {
    const at = match.index;
    if (at > last) out.push(text.slice(last, at));
    const id = `${key}-${n++}`;
    if (match[1] !== undefined) {
      out.push(
        <strong key={id} className="font-semibold">
          {render(match[1], id)}
        </strong>,
      );
    } else {
      out.push(
        <a key={id} href={match[3]} className={INLINE_LINK_CLASS}>
          {match[2]}
        </a>,
      );
    }
    last = at + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The words alone, marks removed: for alt text, labels and checks. */
export function plainText(text: string): string {
  return text.replace(TOKEN, (_, bold: string | undefined, link: string | undefined) =>
    bold !== undefined ? plainText(bold) : (link ?? ""),
  );
}
