"use client";

/**
 * キャプションテキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const CaptionText = () => {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-700">公開設定</p>
      <p className="text-xs leading-5 text-slate-500">
        この内容は保存後にサイトへ反映されます。公開前にプレビューで確認してください。
      </p>
    </div>
  );
};

export { CaptionText };
export { CaptionText as Example };
