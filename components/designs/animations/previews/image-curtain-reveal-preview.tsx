import { ImageCurtainReveal } from "../image-curtain-reveal";
import { PreviewFrame, sampleImages } from "./preview-parts";
export function ImageCurtainRevealPreview() {
  return (
    <PreviewFrame wide>
      <figure>
        <ImageCurtainReveal src={sampleImages[1]} alt="自然光が差し込むオフィスを描いたイラスト" />
        <figcaption className="mt-6 text-sm text-slate-600">
          人とアイデアが集まる、心地よい場所を。私たちが考えるワークスペースのイメージです。
        </figcaption>
      </figure>
    </PreviewFrame>
  );
}
