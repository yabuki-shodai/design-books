import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function MarqueeText(props: AnimatedTextProps) {
  return <AnimatedText duration={14000} repeat={true} {...props} variant="marquee" />;
}
