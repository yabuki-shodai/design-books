import { textStyle, type TextProps } from "./text-props";
export function ImageFillText({
  children,
  className = "",
  image = "/images/backgrounds/images.jpeg",
  ...props
}: TextProps & { image?: string }) {
  return (
    <span
      className={`inline-block bg-slate-800 bg-cover bg-center bg-clip-text text-6xl font-black leading-tight text-transparent [-webkit-background-clip:text] ${className}`}
      style={{
        backgroundImage: `linear-gradient(#0f172a40, #0f172a40), url("${image}")`,
        ...textStyle(props),
      }}
    >
      {children}
    </span>
  );
}
