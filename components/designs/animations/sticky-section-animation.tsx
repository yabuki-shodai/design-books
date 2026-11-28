import { ScrollScene, type ScrollSceneProps } from "./scroll-scene";
export function StickySectionAnimation(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="sticky" />;
}
