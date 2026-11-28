import { HorizontalScrollSection } from "../horizontal-scroll-section";
import { RevealIntro, RevealTail, Photo, sampleImages } from "./preview-parts";
export function HorizontalScrollSectionPreview() {
  return (
    <>
      <RevealIntro />
      <HorizontalScrollSection>
        {[0, 1, 2].map((index) => (
          <div key={index} className="min-w-0 rounded-xl bg-stone-50 p-6">
            <div className="mb-5 aspect-[4/3] overflow-hidden rounded-lg">
              <Photo src={sampleImages[index]} />
            </div>
            <h2 className="text-xl font-semibold">{["向き合う", "つなぐ", "育てる"][index]}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              一人ひとりの気づきが、チームの次の一歩をつくります。
            </p>
          </div>
        ))}
      </HorizontalScrollSection>
      <RevealTail />
    </>
  );
}
