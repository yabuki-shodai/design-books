import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function AnimatedGradientText(props: AnimatedTextProps) {
  return <AnimatedText duration={5000} repeat={true} {...props} variant="gradient" />;
}
