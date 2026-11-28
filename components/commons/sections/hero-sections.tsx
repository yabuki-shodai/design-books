import { TextMarker } from "@/components/designs/texts";

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="pt-20">
      <div className="mx-auto max-w-2xl px-6 py-16 md:px-12 md:py-20">
        <h1
          id="hero-heading"
          className="text-2xl font-medium leading-snug text-neutral-900 md:text-[1.65rem]"
        >
          <TextMarker>UIサンプル集</TextMarker>
        </h1>

        <p className="mt-5 text-[15px] leading-[1.75] ">
          よくあるデザインをまとめたサイトです。ボタンやラベルなど、小さなパーツを試しながら並べているだけなので、
          <TextMarker>完成度 はバラバラです。</TextMarker>
          誰かの参考になれば嬉しいです。
        </p>

        <p className="mt-4 text-[15px]">
          {" "}
          <TextMarker>不定期で更新しています。</TextMarker>
        </p>
      </div>
    </section>
  );
}
