"use client";

import { useState } from "react";

/**
 * 利用規約チェックボックス
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const TermsCheckbox = () => {
  const [agreed, setAgreed] = useState(false);
  return (
    <div className="w-full space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600"
        />
        <span className="text-sm leading-6 text-gray-700">
          利用規約およびプライバシーポリシーに同意します
        </span>
      </label>

      <button
        type="button"
        disabled={!agreed}
        className="rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        会員登録へ進む
      </button>
    </div>
  );
};

export { TermsCheckbox };
export { TermsCheckbox as Example };
