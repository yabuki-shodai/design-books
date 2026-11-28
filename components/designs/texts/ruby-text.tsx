import { textStyle, type TextProps } from "./text-props";
export function RubyText({
  children,
  reading,
  className = "",
  ...props
}: TextProps & { reading: string }) {
  return (
    <ruby className={`leading-[2.5] ${className}`} style={textStyle(props)}>
      {children}
      <rp>（</rp>
      <rt className="text-[0.5em] font-normal">{reading}</rt>
      <rp>）</rp>
    </ruby>
  );
}
