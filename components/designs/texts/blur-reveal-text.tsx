import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function BlurRevealText(props: AnimatedTextProps) {
  return <AnimatedText duration={1800} repeat={false} {...props} variant="blur" />;
}
