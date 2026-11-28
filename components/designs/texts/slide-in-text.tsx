import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function SlideInText(props: AnimatedTextProps) {
  return <AnimatedText duration={1200} repeat={false} {...props} variant="slide" />;
}
