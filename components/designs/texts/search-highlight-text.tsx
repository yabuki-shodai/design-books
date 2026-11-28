import { HighlightText } from "./highlight-text";
import { textStyle, type TextProps } from "./text-props";
export function SearchHighlightText({
  text,
  query,
  className = "",
  decorationColor,
  ...props
}: Omit<TextProps, "children"> & { text: string; query: string }) {
  const needle = query.trim().toLocaleLowerCase();
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  const haystack = text.toLocaleLowerCase();
  // Literal matching deliberately avoids constructing a regular expression from input.
  if (needle) {
    let index = haystack.indexOf(needle);
    while (index !== -1) {
      parts.push(
        text.slice(cursor, index),
        <HighlightText key={index} decorationColor={decorationColor}>
          {text.slice(index, index + needle.length)}
        </HighlightText>,
      );
      cursor = index + needle.length;
      index = haystack.indexOf(needle, cursor);
    }
  }
  parts.push(text.slice(cursor));
  return (
    <p
      className={`text-base leading-8 text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={textStyle(props)}
    >
      {parts}
    </p>
  );
}
