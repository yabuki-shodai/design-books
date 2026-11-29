"use client";

import { useState, type ReactNode } from "react";

/**
 * 移動するナビ下線
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function NavigationUnderlineAnimation({
  items,
  onSelect,
}: {
  items: string[];
  onSelect?: (index: number) => void;
}) {
  const [selected, setSelected] = useState(0);
  return (
    <nav
      aria-label="セクションナビゲーション"
      className="relative grid border-b border-slate-200"
      style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0,1fr))` }}
    >
      {items.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-current={selected === i ? "true" : undefined}
          onClick={() => {
            setSelected(i);
            onSelect?.(i);
          }}
          className="rounded px-2 py-4 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {label}
        </button>
      ))}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-teal-700 transition-transform duration-300 motion-reduce:transition-none"
        style={{
          width: `${100 / Math.max(1, items.length)}%`,
          transform: `translateX(${selected * 100}%)`,
        }}
      />
    </nav>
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

function NavigationUnderlineAnimationPreview() {
  return (
    <PreviewFrame>
      <NavigationUnderlineAnimation items={["会社紹介", "サービス", "採用情報"]} />
      <div className="mt-10">
        <CompanyCopy compact />
      </div>
    </PreviewFrame>
  );
}

export { NavigationUnderlineAnimation };
export { NavigationUnderlineAnimationPreview as Example };
