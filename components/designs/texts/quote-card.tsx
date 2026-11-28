import { Quote } from "lucide-react";
import { BlockquoteText } from "./blockquote-text";
import { textStyle, type TextProps } from "./text-props";
export function QuoteCard({
  children,
  author,
  cite,
  className = "",
  ...props
}: TextProps & { author?: string; cite?: string }) {
  return (
    <figure
      className={`max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
      style={textStyle(props)}
    >
      <Quote aria-hidden="true" className="mb-4 size-7 text-teal-700" />
      <BlockquoteText cite={cite} className="border-0 pl-0">
        {children}
      </BlockquoteText>
      {author && <figcaption className="mt-5 text-sm text-slate-500">— {author}</figcaption>}
    </figure>
  );
}
