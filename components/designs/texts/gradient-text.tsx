import { textStyle, type TextProps } from "./text-props";
export function GradientText({
  children,
  className = "",
  colors = ["#1d4ed8", "#7e22ce", "#be185d"],
  ...props
}: TextProps & { colors?: [string, string, ...string[]] }) {
  return (
    <span
      className={`bg-clip-text text-4xl font-extrabold leading-snug text-transparent [-webkit-background-clip:text] ${className}`}
      style={{
        backgroundImage: `linear-gradient(110deg, ${colors.join(", ")})`,
        ...textStyle(props),
      }}
    >
      {children}
    </span>
  );
}
