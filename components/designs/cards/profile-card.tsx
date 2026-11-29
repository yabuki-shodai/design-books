"use client";

/**
 * プロフィールカード
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ProfileCard = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <article className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-lg font-semibold text-gray-600">
          YK
        </div>

        <div className="flex-1 space-y-2">
          <div>
            <p className="text-base font-semibold text-gray-900">山田 花子</p>
            <p className="text-sm text-gray-500">カスタマーサポート</p>
          </div>

          <p className="text-sm leading-6 text-gray-600">
            問い合わせ対応とヘルプページの更新を担当しています。
          </p>

          <button
            type="button"
            onClick={() => onAction?.("プロフィールを見る")}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
          >
            プロフィールを見る
          </button>
        </div>
      </div>
    </article>
  );
};

export { ProfileCard };
export { ProfileCard as Example };
