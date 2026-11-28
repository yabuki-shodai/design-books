import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function TypingText(props: AnimatedTextProps) {
  return <AnimatedText duration={2400} repeat={false} {...props} variant="typing" />;
}
