import { ScrollProgressBar } from "../scroll-progress-bar";
import { RevealIntro, RevealTail, CompanyCopy } from "./preview-parts";
export function ScrollProgressBarPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollProgressBar>
        <CompanyCopy />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {["課題を知る", "ともにつくる", "未来へつなぐ"].map((t) => (
            <div
              key={t}
              className="border-t border-slate-200 pt-4 text-sm leading-7 text-slate-600"
            >
              {t}
              <p className="mt-3">チームの可能性を広げるために、小さな改善を積み重ねています。</p>
            </div>
          ))}
        </div>
      </ScrollProgressBar>
      <RevealTail />
    </>
  );
}
