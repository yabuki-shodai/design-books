import { useId } from "react";
import { FullscreenMenuAnimation } from "../fullscreen-menu-animation";
import { PreviewFrame, SampleHeader, CompanyCopy } from "./preview-parts";
export function FullscreenMenuAnimationPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame wide>
      <div className="mb-14 flex flex-wrap items-center justify-between gap-6">
        <SampleHeader />
        <FullscreenMenuAnimation
          items={[
            { label: "私たちについて", href: `#${instanceId}-animation-about` },
            { label: "サービス", href: `#${instanceId}-animation-services` },
            { label: "お問い合わせ", href: `#${instanceId}-animation-contact` },
          ]}
        />
      </div>
      <CompanyCopy />
      <div className="mt-20 space-y-12">
        {["about", "services", "contact"].map((id, i) => (
          <section key={id} id={`${instanceId}-animation-${id}`}>
            <h2 className="text-xl font-semibold">
              {["私たちについて", "サービス", "お問い合わせ"][i]}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              チームの可能性を広げる仕組みを、私たちと一緒につくりませんか。
            </p>
          </section>
        ))}
      </div>
    </PreviewFrame>
  );
}
