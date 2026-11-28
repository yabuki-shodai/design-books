import { ScrollColorTransition } from "../scroll-color-transition";
import { RevealIntro, RevealTail, StoryPanel } from "./preview-parts";
export function ScrollColorTransitionPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollColorTransition>
        {[0, 1, 2].map((index) => (
          <StoryPanel key={index} index={index} photo={false} />
        ))}
      </ScrollColorTransition>
      <RevealTail />
    </>
  );
}
