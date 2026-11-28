import { AnimatedText, type AnimatedTextProps } from "./animated-text";
export function WaveText(props: AnimatedTextProps) {
  return <AnimatedText duration={2000} repeat={true} {...props} variant="wave" />;
}
