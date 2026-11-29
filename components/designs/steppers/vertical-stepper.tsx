"use client";

import { useState } from "react";

/**
 * 縦型ステッパー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const steps = [
  { title: "申し込み内容の入力", description: "プランやご利用人数を選択します" },
  { title: "申込者情報の確認", description: "会社名や連絡先を確認します" },
  { title: "受付完了", description: "登録メールアドレスに完了通知を送信します" },
] as const;

const VerticalStepper = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const goToPreviousStep = () => {
    setCurrentStep((step) => Math.max(step - 1, 1));
  };
  const goToNextStep = () => {
    setCurrentStep((step) => Math.min(step + 1, steps.length));
  };
  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-5">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isDone = stepNumber < currentStep;
          return (
            <div key={step.title} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                    isDone
                      ? "bg-green-600 text-white"
                      : isActive
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {stepNumber}
                </div>
                {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
              </div>

              <div
                className={`flex-1 rounded-full px-4 py-3 ${isActive ? "bg-blue-50" : isDone ? "bg-green-50" : "bg-gray-50"}`}
              >
                <p
                  className={`text-sm ${isActive ? "font-medium text-gray-900" : "text-gray-700"}`}
                >
                  {step.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-gray-500">{step.description}</p>
              </div>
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

export { VerticalStepper };
export { VerticalStepper as Example };
