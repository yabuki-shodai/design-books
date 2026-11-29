"use client";

import { useState } from "react";

/**
 * チェックステッパー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const steps = [
  { title: "会員情報" },
  { title: "お届け先" },
  { title: "支払い方法" },
  { title: "注文完了" },
] as const;

const CheckStepper = () => {
  const [currentStep, setCurrentStep] = useState(3);
  const goToPreviousStep = () => {
    setCurrentStep((step) => Math.max(step - 1, 1));
  };
  const goToNextStep = () => {
    setCurrentStep((step) => Math.min(step + 1, steps.length));
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isDone = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          return (
            <div key={step.title} className="flex flex-1 items-center">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${isDone || isCurrent ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"}`}
                >
                  {isDone ? "✓" : stepNumber}
                </div>
                <span
                  className={`text-sm ${isCurrent ? "font-medium text-gray-900" : "text-gray-500"}`}
                >
                  {step.title}
                </span>
              </div>

              {index !== steps.length - 1 ? (
                <div className={`mx-4 h-px flex-1 ${isDone ? "bg-green-500" : "bg-gray-200"}`} />
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={goToPreviousStep}
          disabled={currentStep === 1}
          className={`rounded-lg px-4 py-2 text-sm transition ${
            currentStep === 1
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          戻る
        </button>
        <button
          type="button"
          onClick={goToNextStep}
          disabled={currentStep === steps.length}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            currentStep === steps.length
              ? "cursor-not-allowed bg-green-200 text-white"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          次へ
        </button>
      </div>
    </div>
  );
};

export { CheckStepper };
export { CheckStepper as Example };
