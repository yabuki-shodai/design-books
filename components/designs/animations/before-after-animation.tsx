"use client";
import { useId, useState, type ReactNode } from "react";
export function BeforeAfterAnimation({ before, after }: { before: ReactNode; after: ReactNode }) {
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
