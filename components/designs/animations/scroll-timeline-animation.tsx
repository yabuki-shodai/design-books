import { ScrollScene, type ScrollSceneProps } from "./scroll-scene";
export function ScrollTimelineAnimation(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="timeline" />;
}
