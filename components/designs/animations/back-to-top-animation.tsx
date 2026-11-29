"use client";

import { ArrowUp, Layers, ArrowUpRight } from "lucide-react";
import { useId, type ReactNode } from "react";

/**
 * ページ上部へ戻る
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function BackToTopAnimation({
  targetId,
  label = "ページ上部へ",
}: {
  targetId: string;
  label?: string;
}) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(event) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        target.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
    >
      <ArrowUp
        aria-hidden="true"
        className="size-4 transition-transform group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
      />
      {label}
    </a>
  );
}

function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
    </div>
  );
}

function CompanyCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-5">
      <p className="text-xs font-semibold tracking-[.18em] text-teal-800">
        SAMPLE STUDIO · 架空の企業
      </p>
      <h2
        className={`${compact ? "text-2xl" : "text-3xl sm:text-5xl"} font-semibold leading-[1.4] tracking-tight [text-wrap:balance]`}
      >
        働く時間に、
        <br />
        新しい余白を。
      </h2>
      <p className="max-w-lg text-sm leading-7 text-slate-600">
        日々の業務をひとつにつなぎ、チームの可能性を広げる。私たちは、心地よく働ける仕組みをつくります。
      </p>
    </div>
  );
}

function ServiceContent({
  title = "チームの情報を、ひとつに。",
  description = "必要な情報を整理し、次のアクションまで迷わず進めます。",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <>
      <Layers aria-hidden="true" className="mb-6 size-8 text-teal-800" />
      <h3 className="text-xl font-semibold leading-snug">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      <span className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-teal-800">
        サービスを見る
        <ArrowUpRight aria-hidden="true" size={17} />
      </span>
    </>
  );
}

function BackToTopAnimationPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame wide>
      <section
        id={`${instanceId}-animation-page-top`}
        tabIndex={-1}
        className="rounded focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <CompanyCopy />
      </section>
      <section className="flex min-h-[130svh] items-center">
        <ServiceContent title="チームの変化を、ともにつくる。" />
      </section>
      <div className="flex justify-end">
        <BackToTopAnimation targetId={`${instanceId}-animation-page-top`} />
      </div>
    </PreviewFrame>
  );
}

export { BackToTopAnimation };
export { BackToTopAnimationPreview as Example };
