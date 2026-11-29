"use client";

import { useState } from "react";

/**
 * 購入ステッパー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const steps = [
  { id: 1, title: "カート" },
  { id: 2, title: "お届け先" },
  { id: 3, title: "支払い" },
  { id: 4, title: "完了" },
] as const;

const PurchaseStepper = () => {
  const [currentStep, setCurrentStep] = useState(3);
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="grid gap-3 md:grid-cols-4">
        {steps.map((step) => {
          const isDone = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          return (
            <div
              key={step.id}
              className={`rounded-lg border px-4 py-3 ${
                isCurrent
                  ? "border-blue-200 bg-blue-50"
                  : isDone
                    ? "border-green-200 bg-green-50"
                    : "border-gray-200 bg-white"
              }`}
            >
              <p className="text-xs text-gray-500">STEP {step.id}</p>
              <p
                className={`mt-1 text-sm ${isCurrent || isDone ? "font-medium text-gray-900" : "text-gray-500"}`}
              >
                {step.title}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setCurrentStep((step) => Math.max(step - 1, 1))}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
        >
          戻る
        </button>
        <button
          type="button"
          onClick={() => setCurrentStep((step) => Math.min(step + 1, steps.length))}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          次へ
        </button>
      </div>
    </div>
  );
};

export { PurchaseStepper };
export { PurchaseStepper as Example };
