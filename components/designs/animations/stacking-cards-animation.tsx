import { ScrollScene, type ScrollSceneProps } from "./scroll-scene";
export function StackingCardsAnimation(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="stack" />;
}
