import { ScrollScene, type ScrollSceneProps } from "./scroll-scene";
export function HorizontalScrollSection(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="horizontal" />;
}
