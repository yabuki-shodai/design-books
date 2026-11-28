import { ImageCrossfade } from "../image-crossfade";
import { PreviewFrame, sampleImages } from "./preview-parts";
export function ImageCrossfadePreview() {
  return (
    <PreviewFrame wide>
      <ImageCrossfade
        images={sampleImages.map((src, i) => ({ src, alt: `ワークスペースのイメージ ${i + 1}` }))}
      />
      <p className="mt-5 text-sm text-slate-600">
        集中と対話が自然につながる、働く環境をつくります。
      </p>
    </PreviewFrame>
  );
}
