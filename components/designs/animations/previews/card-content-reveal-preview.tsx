import { useId } from "react";
import { CardContentReveal } from "../card-content-reveal";
import { PreviewFrame } from "./preview-parts";
export function CardContentRevealPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame>
      <CardContentReveal
        title="チームの情報を、ひとつに。"
        description="必要な情報を整理し、次のアクションまで迷わず進めます。"
        href={`#${instanceId}-animation-service-detail`}
      >
        料金・導入時期など、担当者がお客様の状況に合わせてご案内します。
      </CardContentReveal>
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
