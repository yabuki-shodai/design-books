"use client";

/**
 * 基本ボタン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const buttonBaseClassName =
  "inline-flex h-10 items-center justify-center rounded-full border px-4 text-sm font-medium transition";

const BasicButton = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => onAction?.("保存する")}
        className={`${buttonBaseClassName} border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700`}
      >
        保存する
      </button>
      <button
        type="button"
        onClick={() => onAction?.("下書き保存")}
        className={`${buttonBaseClassName} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}
      >
        下書き保存
      </button>
      <button
        type="button"
        onClick={() => onAction?.("削除する")}
        className={`${buttonBaseClassName} border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100`}
      >
        削除する
      </button>
    </div>
  );
};

export { BasicButton };
export { BasicButton as Example };
