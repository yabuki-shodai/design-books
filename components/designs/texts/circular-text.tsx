import { TextPath } from "./text-path";
import type { TextProps } from "./text-props";
export function CircularText({ text, ...props }: Omit<TextProps, "children"> & { text: string }) {
  return <TextPath {...props} text={text} circular />;
}
