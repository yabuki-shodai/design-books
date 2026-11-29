import { useId } from "react";
import { CardImageExpand } from "../card-image-expand";
import { PreviewFrame, sampleImages } from "./preview-parts";
export function CardImageExpandPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame>
      <CardImageExpand
        title="チームの情報を、ひとつに。"
        description="必要な情報を整理し、次のアクションまで迷わず進めます。"
        href={`#${instanceId}-animation-service-detail`}
        src={sampleImages[0]}
        alt="サービスのワークスペース"
      ></CardImageExpand>
      <section
        id={`${instanceId}-animation-service-detail`}
        className="mt-16 border-t border-slate-200 pt-7"
      >
        <h2 className="text-lg font-semibold">チームで使える情報基盤</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          情報共有から進捗確認まで、ひとつの場所でつながります。
        </p>
      </section>
    </PreviewFrame>
  );
}
