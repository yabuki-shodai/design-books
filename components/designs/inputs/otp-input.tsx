"use client";

import { useState, useRef, type KeyboardEvent } from "react";

/**
 * 認証コード入力欄
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const inputLength = 6;

const OtpInput = () => {
  const [values, setValues] = useState(Array.from({ length: inputLength }, () => ""));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const updateValue = (index: number, value: string) => {
    const next = value.replace(/[^0-9]/g, "").slice(-1);
    setValues((current) => {
      const copied = [...current];
      copied[index] = next;
      return copied;
    });
    if (next && index < inputLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-gray-900">認証コード</p>
          <p className="mt-1 text-sm text-gray-500">
            メールで届いた6桁のコードを入力してください。
          </p>
        </div>

        <div className="grid grid-cols-6 gap-1 sm:gap-2">
          {values.map((value, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              aria-label={`認証コード ${index + 1}桁目`}
              inputMode="numeric"
              maxLength={1}
              value={value}
              onChange={(event) => updateValue(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              className="h-12 min-w-0 w-full rounded-lg border border-gray-300 text-center text-base text-gray-900 outline-none transition focus:border-blue-500"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export { OtpInput };
export { OtpInput as Example };
