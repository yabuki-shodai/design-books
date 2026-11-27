import { ComparisonTable } from "../comparison-table";
import { PricingTable } from "../pricing-table";
import { SpecificationTable } from "../specification-table";
import { TransactionTable } from "../transaction-table";
import { RankingTable } from "../ranking-table";
import { ScheduleTable } from "../schedule-table";
import { MatrixTable } from "../matrix-table";
import { GroupedTable } from "../grouped-table";
import { SummaryTable } from "../summary-table";
import { ResponsiveTable } from "../responsive-table";
import { sampleRows } from "./sample-data";
import { TablePreviewFrame as Frame } from "./table-preview-frame";

export const ComparisonTablePreview = () => (
  <Frame>
    <ComparisonTable
      services={["予約ノート", "受付クラウド", "店舗マネージャー"]}
      features={[
        { name: "オンライン予約", values: ["対応", "対応", "対応"] },
        { name: "スタッフ別の予約", values: ["対応", "上位プランのみ", "対応"] },
        { name: "LINE通知", values: ["対応", "—", "オプション"] },
        { name: "データ出力", values: ["CSV・Excel", "CSV", "CSV"] },
      ]}
    />
  </Frame>
);
export const PricingTablePreview = () => (
  <Frame>
    <PricingTable
      plans={[
        { name: "ライト", price: 1980 },
        { name: "スタンダード", price: 4980, recommended: true },
        { name: "ビジネス", price: 9800 },
      ]}
      features={[
        { name: "利用人数", values: ["3名", "10名", "無制限"] },
        { name: "保存容量", values: ["5GB", "50GB", "200GB"] },
        { name: "サポート", values: ["メール", "メール・チャット", "専任担当者"] },
      ]}
    />
  </Frame>
);
export const SpecificationTablePreview = () => (
  <Frame>
    <SpecificationTable
      sections={[
        {
          name: "基本仕様",
          items: [
            { label: "製品名", value: "ノートPC N14" },
            { label: "プロセッサー", value: "8コア / 最大4.2GHz" },
            { label: "メモリ", value: "16GB" },
            { label: "ストレージ", value: "512GB SSD" },
          ],
        },
        {
          name: "外形・接続",
          items: [
            { label: "本体寸法", value: "幅310 × 奥行220 × 高さ16mm" },
            { label: "質量", value: "約1.3kg" },
            { label: "端子", value: "USB-C × 2、USB-A × 1、HDMI × 1" },
          ],
        },
      ]}
    />
  </Frame>
);
export const TransactionTablePreview = () => (
  <Frame>
    <TransactionTable
      rows={[
        {
          id: "t1",
          date: "2026/11/25",
          description: "サービス利用料",
          method: "クレジットカード",
          amount: -4980,
          status: "支払済み",
        },
        {
          id: "t2",
          date: "2026/11/24",
          description: "売上入金",
          method: "銀行振込",
          amount: 128000,
          status: "入金確認",
        },
        {
          id: "t3",
          date: "2026/11/22",
          description: "返金",
          method: "クレジットカード",
          amount: 1980,
          status: "返金完了",
        },
      ]}
    />
  </Frame>
);
export const RankingTablePreview = () => (
  <Frame>
    <RankingTable
      rows={[
        { id: "r1", name: "レザーショルダーバッグ", score: 428000, change: 12 },
        { id: "r2", name: "リネンシャツ", score: 315000, change: 8 },
        { id: "r3", name: "キャンバストート", score: 186000, change: -3 },
        { id: "r4", name: "コットンポーチ", score: 92000, change: 5 },
      ]}
    />
  </Frame>
);
export const ScheduleTablePreview = () => (
  <Frame>
    <ScheduleTable
      dates={["11/23（月）", "11/24（火）", "11/25（水）", "11/26（木）", "11/27（金）"]}
      rows={[
        {
          id: "s1",
          task: "画面設計",
          owner: "山田 花子",
          days: ["設計", "設計", "レビュー", "", ""],
        },
        {
          id: "s2",
          task: "フロントエンド実装",
          owner: "佐藤 健",
          days: ["", "", "実装", "実装", "確認"],
        },
        { id: "s3", task: "受け入れ確認", owner: "鈴木 美咲", days: ["", "", "", "準備", "実施"] },
      ]}
    />
  </Frame>
);
export const MatrixTablePreview = () => (
  <Frame>
    <MatrixTable
      roles={["管理者", "編集者", "閲覧者"]}
      permissions={[
        { name: "データの閲覧", allowed: [true, true, true] },
        { name: "データの編集", allowed: [true, true, false] },
        { name: "ユーザーの招待", allowed: [true, false, false] },
        { name: "請求情報の変更", allowed: [true, false, false] },
      ]}
    />
  </Frame>
);
export const GroupedTablePreview = () => (
  <Frame>
    <GroupedTable
      groups={[
        {
          name: "営業部",
          rows: [
            { id: "g1", name: "山田 花子", role: "法人営業", hours: 160 },
            { id: "g2", name: "伊藤 彩", role: "営業企画", hours: 152 },
          ],
        },
        {
          name: "開発部",
          rows: [
            { id: "g3", name: "佐藤 健", role: "フロントエンド", hours: 168 },
            { id: "g4", name: "田中 直樹", role: "バックエンド", hours: 160 },
          ],
        },
      ]}
    />
  </Frame>
);
export const SummaryTablePreview = () => (
  <Frame>
    <SummaryTable
      rows={[
        { id: "p1", name: "レザーショルダーバッグ", quantity: 12, price: 12800 },
        { id: "p2", name: "キャンバストート", quantity: 28, price: 4800 },
        { id: "p3", name: "コットンポーチ", quantity: 36, price: 1800 },
      ]}
    />
  </Frame>
);
export const ResponsiveTablePreview = () => (
  <Frame>
    <ResponsiveTable rows={sampleRows.slice(0, 4)} />
  </Frame>
);
