"use client";

import Image from "next/image";
import { Layers, ArrowUpRight, ChartNoAxesCombined, Check, ShieldCheck } from "lucide-react";

/**
 * content.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

const sampleImages = [
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/images/backgrounds/images.jpeg",
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/animations/studio.svg",
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/animations/teamspace.svg",
];

function Photo({
  src = sampleImages[0],
  alt = "自然と働く場を表現したブランドビジュアル",
  className = "",
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes="(max-width: 768px) 100vw, 70vw"
      className={`h-full w-full object-cover ${className}`}
      unoptimized
    />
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

function ProductScreen({ tab = 0, compact = false }: { tab?: number; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs">
        <span className="font-semibold tracking-widest">SAMPLE WORKS</span>
        <span className="text-slate-500">デモ画面</span>
      </div>
      <div className="flex">
        <div className="hidden w-32 shrink-0 space-y-5 border-r border-slate-100 p-4 text-xs text-slate-500 sm:block">
          <p className="font-semibold text-teal-800">概要</p>
          <p>プロジェクト</p>
          <p>レポート</p>
          <p>設定</p>
        </div>
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold">
              {["チームの状況", "プロジェクト管理", "分析レポート"][tab % 3]}
            </h3>
            <ChartNoAxesCombined aria-hidden="true" size={20} className="text-teal-700" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["進行中", "完了", "達成率"].map((label, i) => (
              <div key={label} className="rounded-lg bg-slate-50 p-3">
                <p className="text-[10px] text-slate-500">{label}</p>
                <p className="mt-2 font-semibold tabular-nums">
                  {[12 + tab * 3, 38 + tab * 6, 86 + tab * 4][i]}
                  {i === 2 ? "%" : ""}
                </p>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="mt-5 space-y-3">
              {["企画内容の確認", "デザインの共有", "次回の打ち合わせ"].map((t, i) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded border border-slate-100 p-3 text-xs"
                >
                  <Check aria-hidden="true" size={15} className="text-teal-700" />
                  {t}
                  <span className="ml-auto text-slate-400">0{i + 1}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PartnerLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center justify-around gap-10 px-5 py-5 text-lg font-semibold tracking-wider text-slate-600"
    >
      {["SORA", "mori.", "NORTH", "つむぐ", "KAZE"].map((x) => (
        <span key={x} className="whitespace-nowrap">
          {x}
        </span>
      ))}
    </div>
  );
}

function TrustNote() {
  return (
    <p className="mb-6 flex items-center gap-2 text-xs text-slate-500">
      <ShieldCheck aria-hidden="true" size={15} />
      架空の企業・実績によるサンプル
    </p>
  );
}

export { Photo };
export { CompanyCopy };
export { ServiceContent };
export { ProductScreen };
export { PartnerLogos };
export { TrustNote };
export { sampleImages };
