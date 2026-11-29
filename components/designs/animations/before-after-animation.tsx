"use client";

import { type ReactNode, useState, useId } from "react";

/**
 * 導入前後の比較
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function BeforeAfterAnimation({ before, after }: { before: ReactNode; after: ReactNode }) {
  const [amount, setAmount] = useState(50);
  const id = useId();
  return (
    <div>
      <noscript>
        <div>{before}</div>
        <div>{after}</div>
      </noscript>
      <div className="relative grid overflow-hidden rounded-xl border border-slate-200">
        <div className="col-start-1 row-start-1 bg-white p-6">{before}</div>
        <div
          className="col-start-1 row-start-1 bg-teal-50 p-6"
          style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }}
        >
          {after}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-teal-700"
          style={{ left: `${amount}%` }}
        />
      </div>
      <label htmlFor={id} className="mt-5 block text-sm text-slate-600">
        導入前・導入後の比較（{amount}%）
      </label>
      <input
        id={id}
        type="range"
        min="0"
        max="100"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="mt-3 w-full accent-teal-700"
      />
      <div className="sr-only">
        導入前：{before}導入後：{after}
      </div>
    </div>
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

function BeforeAfterAnimationPreview() {
  return (
    <PreviewFrame wide>
      <BeforeAfterAnimation
        before={
          <div>
            <h2 className="mb-6 text-xl font-semibold">導入前：情報が分散</h2>
            <p className="text-sm leading-8 text-slate-600">
              メール、表計算、メモを行き来して確認。
              <br />
              最新の資料がどれか、探す時間がかかります。
            </p>
          </div>
        }
        after={
          <div>
            <h2 className="mb-6 text-xl font-semibold">導入後：ひとつに集約</h2>
            <p className="text-sm leading-8 text-teal-900">
              必要な情報を、一画面で確認。
              <br />
              最新の状況を共有し、次の仕事へ進めます。
            </p>
          </div>
        }
      />
    </PreviewFrame>
  );
}

export { BeforeAfterAnimation };
export { BeforeAfterAnimationPreview as Example };
