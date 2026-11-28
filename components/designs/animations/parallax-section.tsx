import { ScrollScene, type ScrollSceneProps } from "./scroll-scene";
export function ParallaxSection(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="parallax" />;
}
