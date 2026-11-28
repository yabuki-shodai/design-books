import { ScrollImageSwitch } from "../scroll-image-switch";
import { RevealIntro, RevealTail, StoryPanel } from "./preview-parts";
export function ScrollImageSwitchPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollImageSwitch>
        {[0, 1, 2].map((index) => (
          <StoryPanel key={index} index={index} photo={true} />
        ))}
      </ScrollImageSwitch>
      <RevealTail />
    </>
  );
}
