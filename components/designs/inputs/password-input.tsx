"use client";

import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";

/**
 * パスワード入力欄
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const PasswordInput = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <label className="flex flex-col gap-2 text-sm text-gray-700">
        パスワード
        <div className="flex items-center rounded-lg border border-gray-300 bg-white px-3">
          <input
            type={isVisible ? "text" : "password"}
            autoComplete="new-password"
            placeholder="8文字以上で入力"
            className="h-11 flex-1 bg-transparent text-sm text-gray-900 outline-none"
          />
          <button
            type="button"
            onClick={() => setIsVisible((current) => !current)}
            className="text-gray-500 transition hover:text-gray-700"
            aria-label={isVisible ? "パスワードを隠す" : "パスワードを表示"}
          >
            {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </label>
    </div>
  );
};

export { PasswordInput };
export { PasswordInput as Example };
