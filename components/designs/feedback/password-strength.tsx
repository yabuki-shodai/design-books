"use client";

import { useId, useState } from "react";

/**
 * パスワード強度
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function PasswordStrength({
  value = "",
  className = "",
}: {
  value?: string;
  className?: string;
} = {}) {
  const id = useId();
  const variety = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((r) => r.test(value)).length;
  const score =
    value.length === 0
      ? 0
      : value.length < 8
        ? 1
        : value.length < 12
          ? Math.min(2, variety)
          : Math.min(4, variety + 1);
  const label = ["未入力", "弱い", "やや弱い", "普通", "強い"][score];
  return (
    <div className={`w-full space-y-2 ${className}`}>
      <div className="flex justify-between text-sm">
        <span id={id}>パスワード強度の目安</span>
        <span aria-live="polite">{label}</span>
      </div>
      <meter
        aria-labelledby={id}
        min={0}
        max={4}
        low={2}
        high={3}
        optimum={4}
        value={score}
        className="h-3 w-full"
      />
      <p className="text-xs leading-5 text-neutral-500">
        簡易的な評価です。パスワードの安全性を保証するものではありません。
      </p>
    </div>
  );
}

function PasswordStrengthPreview() {
  const [value, setValue] = useState("");
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <label className="block text-sm">
        パスワード
        <input
          type="password"
          autoComplete="new-password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
        />
      </label>
      <PasswordStrength value={value} />
    </div>
  );
}

export { PasswordStrength };
export { PasswordStrengthPreview as Example };
