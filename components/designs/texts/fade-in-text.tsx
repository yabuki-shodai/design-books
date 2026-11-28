import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function FadeInText(props: AnimatedTextProps) {
  return <AnimatedText duration={1400} repeat={false} {...props} variant="fade" />;
}
