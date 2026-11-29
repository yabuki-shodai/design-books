"use client";

/**
 * 会社概要テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const companyOverviewItems = [
  { label: "商号", value: "SDI株式会社（SDI Inc.）" },
  { label: "創業", value: "2018年4月2日" },
  { label: "設立", value: "2019年1月15日" },
  { label: "資本金", value: "8,000万円（2026年3月31日現在）" },
  {
    label: "本社所在地",
    value: "〒110-0001 東京都台東区上野 1-2-3\nTEL: 03-1234-5678",
  },
  { label: "代表者", value: "代表取締役　藪木 翔大" },
  { label: "従業員数", value: "85名（2026年3月31日現在）" },
  {
    label: "事業内容",
    value: "予約受付サービスの開発・提供、店舗向け業務システムの運用支援、Webサイト制作",
  },
  { label: "売上高", value: "24億円（2025年12月期）" },
] as const;

const CompanyOverviewTable = () => {
  return (
    <div className="w-full overflow-hidden border border-gray-200 bg-white">
      <dl>
        {companyOverviewItems.map((item, index) => (
          <div
            key={item.label}
            className={`grid border-gray-200 md:grid-cols-[13rem_1fr] ${index === 0 ? "" : "border-t"}`}
          >
            <dt className="bg-gray-50 px-6 py-6 text-base font-semibold text-gray-900">
              {item.label}
            </dt>
            <dd className="px-6 py-6 text-base leading-9 text-gray-800 whitespace-pre-line">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export { CompanyOverviewTable };
export { CompanyOverviewTable as Example };
