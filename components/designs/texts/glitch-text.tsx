import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function GlitchText(props: AnimatedTextProps) {
  return <AnimatedText duration={4000} repeat={true} {...props} variant="glitch" />;
}
