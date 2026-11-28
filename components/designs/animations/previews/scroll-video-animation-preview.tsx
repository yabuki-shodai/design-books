import { ScrollVideoAnimation } from "../scroll-video-animation";
import { RevealIntro, RevealTail } from "./preview-parts";
export function ScrollVideoAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollVideoAnimation src="/video/ambient-video.mp4" poster="/images/backgrounds/images.jpeg">
        動きを減らす設定では、自動シークを停止します。
      </ScrollVideoAnimation>
      <RevealTail />
    </>
  );
}
