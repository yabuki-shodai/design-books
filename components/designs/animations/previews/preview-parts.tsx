import type { ReactNode } from "react";
import { CompanyCopy, Photo, ProductScreen, ServiceContent, sampleImages } from "../content";
export { CompanyCopy, Photo, ProductScreen, ServiceContent, sampleImages };
export function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
    </div>
  );
}
export function RevealIntro() {
  return (
    <section className="flex min-h-[80svh] items-center px-6 py-14 sm:px-10">
      <CompanyCopy />
    </section>
  );
}
export function RevealTail() {
  return <div className="h-[35svh]" aria-hidden="true" />;
}
export function SampleHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <span className="text-sm font-semibold tracking-widest">SAMPLE STUDIO</span>
      <span className="text-xs text-slate-500">架空の企業</span>
    </div>
  );
}
export function StoryPanel({ index = 0, photo = false }: { index?: number; photo?: boolean }) {
  const titles = ["現状を、ひもとく。", "仕組みを、つなぐ。", "チームで、育てる。"];
  return (
    <section
      className="animation-scroll-panel grid items-center gap-8 py-8 md:grid-cols-2"
      data-scroll-panel
    >
      <div>
        <p className="mb-5 text-xs font-semibold tracking-widest text-teal-800">
          0{index + 1} / OUR APPROACH
        </p>
        <h2 className="text-3xl font-semibold leading-normal">{titles[index]}</h2>
        <p className="mt-5 text-sm leading-7 text-slate-600">
          {
            [
              "一人ひとりの働き方を知り、業務の流れをていねいに整理します。",
              "必要な情報をひとつにまとめ、チームが自然につながる環境をつくります。",
              "日々の気づきを共有し、少しずつ改善を重ねていきます。",
            ][index]
          }
        </p>
      </div>
      <div className="min-w-0">
        {photo ? (
          <div className="aspect-[4/3] overflow-hidden rounded-xl">
            <Photo src={sampleImages[index]} />
          </div>
        ) : (
          <ProductScreen tab={index} />
        )}
      </div>
    </section>
  );
}
export function Pages() {
  return <CompanyCopy />;
}
