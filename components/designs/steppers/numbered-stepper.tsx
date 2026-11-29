"use client";

import { useState } from "react";

/**
 * 番号付きステッパー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const steps = ["入力", "確認", "完了"] as const;

const NumberedStepper = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const goToPreviousStep = () => {
    setCurrentStep((step) => Math.max(step - 1, 1));
  };
  const goToNextStep = () => {
    setCurrentStep((step) => Math.min(step + 1, steps.length));
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${isCompleted || isActive ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"}`}
                >
                  {stepNumber}
                </div>
                <span
                  className={`text-sm ${isActive ? "font-medium text-gray-900" : "text-gray-500"}`}
                >
                  {step}
                </span>
              </div>

              {index !== steps.length - 1 ? (
                <div
                  className={`mx-4 h-px flex-1 ${isCompleted ? "bg-blue-500" : "bg-gray-200"}`}
                />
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
              ? "cursor-not-allowed bg-blue-200 text-white"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          次へ
        </button>
      </div>
    </div>
  );
};

export { NumberedStepper };
export { NumberedStepper as Example };
