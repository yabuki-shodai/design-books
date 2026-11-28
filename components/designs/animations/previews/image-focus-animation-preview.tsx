import { ImageFocusAnimation } from "../image-focus-animation";
import { PreviewFrame, sampleImages } from "./preview-parts";
export function ImageFocusAnimationPreview() {
  return (
    <PreviewFrame wide>
      <figure>
        <ImageFocusAnimation src={sampleImages[1]} alt="自然光が差し込むオフィスを描いたイラスト" />
        <figcaption className="mt-6 text-sm text-slate-600">
          人とアイデアが集まる、心地よい場所を。私たちが考えるワークスペースのイメージです。
        </figcaption>
      </figure>
    </PreviewFrame>
  );
}
