"use client";

import { type ReactNode, useState, useId } from "react";

/**
 * 操作で表示する文字
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function SpoilerText({
  children,
  label = "内容を表示",
  className = "",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const [shown, setShown] = useState(false);
  const id = useId();
  return (
    <span className={`inline-flex max-w-full flex-wrap items-center gap-3 ${className}`}>
      <span
        id={id}
        hidden={!shown}
        className="rounded bg-slate-100 px-2 py-1 leading-7 [overflow-wrap:anywhere]"
      >
        {children}
      </span>
      <button
        type="button"
        aria-expanded={shown}
        aria-controls={id}
        onClick={() => setShown(!shown)}
        className="rounded bg-slate-800 px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        {shown ? "内容を隠す" : label}
      </button>
    </span>
  );
}

function TextPreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 ${wide ? "max-w-5xl px-6 py-12 sm:px-10" : "max-w-2xl p-4 sm:p-6"}`}
    >
      <div className="min-w-0 text-slate-900">{children}</div>
    </div>
  );
}

function SpoilerTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-base leading-8 text-slate-700">
        今月のおすすめは、<SpoilerText>手ざわりのよい、生成りのノートです。</SpoilerText>
      </p>
    </TextPreviewFrame>
  );
}

export { SpoilerText };
export { SpoilerTextPreview as Example };
