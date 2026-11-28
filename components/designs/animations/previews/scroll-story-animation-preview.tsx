import { ScrollStoryAnimation } from "../scroll-story-animation";
import { RevealIntro, RevealTail, StoryPanel } from "./preview-parts";
export function ScrollStoryAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollStoryAnimation>
        {[0, 1, 2].map((index) => (
          <StoryPanel key={index} index={index} photo={false} />
        ))}
      </ScrollStoryAnimation>
      <RevealTail />
    </>
  );
}
