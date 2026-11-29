"use client";

/**
 * セクションタイトル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type SectionTitleProps = {
  title: string;
  underline?: "center" | "left" | "right" | "none";
};

function SectionTitle({ title, underline = "none" }: SectionTitleProps) {
  const underlineAlignClass = {
    center: "items-center",
    left: "items-start",
    right: "items-end",
    none: "items-start",
  }[underline];
  return (
    <div className={`flex flex-col gap-2 ${underlineAlignClass}`}>
      <h2 className="text-2xl font-bold leading-tight whitespace-nowrap">{title}</h2>
      {underline !== "none" && (
        <span className="block h-1 w-16 rounded-full bg-orange-500" aria-hidden="true" />
      )}
    </div>
  );
}

const SectionTitlePreview = () => <SectionTitle title="よくある質問" underline="center" />;

export { SectionTitle as default };
export { SectionTitlePreview as Example };
