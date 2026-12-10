/**
 * A heading with its coral payoff phrase (docs/04-ux-spec.md
 * §Typography, decision-log #47), matched against the string verbatim:
 * an unmatched phrase renders the heading unaccented instead of
 * breaking it. It was `service-page.tsx`'s own helper until the Guides
 * page (#93) needed it too.
 */
export function Accented({ text, phrase }: { text: string; phrase: string }) {
  const start = text.indexOf(phrase);
  if (start === -1) return text;
  return (
    <>
      {text.slice(0, start)}
      <span className="text-brand">{phrase}</span>
      {text.slice(start + phrase.length)}
    </>
  );
}
