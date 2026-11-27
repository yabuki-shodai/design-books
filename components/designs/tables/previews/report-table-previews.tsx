import { ResumeTable } from "../resume-table";
import { ApplicationTable } from "../application-table";
import { QuotationTable } from "../quotation-table";
import { InvoiceTable } from "../invoice-table";
import { ReceiptTable } from "../receipt-table";
import { ProfileTable } from "../profile-table";
import { MergedCellTable, type MergedCell } from "../merged-cell-table";
import { MultiHeaderTable } from "../multi-header-table";
import { Timetable } from "../timetable";
import { InspectionTable } from "../inspection-table";
import { AttendanceTable } from "../attendance-table";
import { ReportTable } from "../report-table";
import type { BillingDocument } from "../billing-table";
import { TablePreviewFrame as Frame } from "./table-preview-frame";

const billingDocument: BillingDocument = {
  number: "2026-1125-001",
  date: "2026年11月25日",
  recipient: "株式会社青山企画",
  issuer: "株式会社みどりデザイン",
  issuerAddress: "東京都千代田区丸の内1-1-1",
  note: "お支払期限：2026年12月25日\n振込先：サンプル銀行 丸の内支店 普通 1234567",
  items: [
    { id: "design", name: "Webサイト画面設計", quantity: 1, unitPrice: 180000 },
    { id: "build", name: "フロントエンド実装", quantity: 5, unitPrice: 40000 },
    { id: "support", name: "公開サポート", quantity: 1, unitPrice: 20000 },
  ],
};

export const ResumeTablePreview = () => (
  <Frame>
    <ResumeTable
      data={{
        name: "山田 花子",
        kana: "やまだ はなこ",
        birthDate: "1997年5月12日",
        address: "〒100-0001 東京都千代田区千代田1-1",
        phone: "090-1234-5678",
        email: "hanako@example.com",
        history: [
          { date: "2016年4月", description: "東京情報大学 情報学部 入学" },
          { date: "2020年3月", description: "東京情報大学 情報学部 卒業" },
          { date: "2020年4月", description: "株式会社みどりデザイン 入社" },
          { date: "現在", description: "Webサービスの設計・開発に従事" },
        ],
        qualifications: "基本情報技術者試験 合格",
        motivation: "利用者にとって使いやすいサービスの設計と改善に携わりたいと考えています。",
      }}
    />
  </Frame>
);
export const ApplicationTablePreview = () => (
  <Frame>
    <ApplicationTable
      data={{
        number: "LE-2026-0112",
        date: "2026年11月25日",
        name: "佐藤 健",
        department: "開発部",
        type: "年次有給休暇",
        period: "2026年12月7日〜2026年12月8日（2日間）",
        reason: "私用のため。担当業務の引き継ぎは12月4日までに完了します。",
        approvers: ["所属長", "部門長", "人事担当"],
      }}
    />
  </Frame>
);
export const QuotationTablePreview = () => (
  <Frame>
    <QuotationTable
      document={{
        ...billingDocument,
        note: "見積有効期限：発行日から30日間\n納期：ご発注から約6週間",
      }}
    />
  </Frame>
);
export const InvoiceTablePreview = () => (
  <Frame>
    <InvoiceTable document={billingDocument} />
  </Frame>
);
export const ReceiptTablePreview = () => (
  <Frame>
    <ReceiptTable
      data={{
        number: "RC-2026-0048",
        date: "2026年11月25日",
        recipient: "株式会社青山企画",
        amount: 33000,
        purpose: "デザイン研修参加費",
        issuer: "株式会社みどりデザイン",
        address: "東京都千代田区丸の内1-1-1",
      }}
    />
  </Frame>
);
export const ProfileTablePreview = () => (
  <Frame>
    <ProfileTable
      name="取引先登録票"
      sections={[
        {
          title: "会社情報",
          fields: [
            { label: "法人名", value: "株式会社青山企画" },
            { label: "所在地", value: "東京都港区南青山2-2-2" },
            { label: "代表者", value: "青山 直樹" },
          ],
        },
        {
          title: "担当者情報",
          fields: [
            { label: "氏名", value: "山田 花子" },
            { label: "所属", value: "営業企画部" },
            { label: "連絡先", value: "hanako@example.com / 03-1234-5678" },
          ],
        },
      ]}
    />
  </Frame>
);

const mergedRows: MergedCell[][] = [
  [
    { key: "area", content: "施設", header: true, scope: "col" },
    { key: "room", content: "部屋", header: true, scope: "col" },
    { key: "morning", content: "午前", header: true, scope: "col" },
    { key: "afternoon", content: "午後", header: true, scope: "col" },
  ],
  [
    { key: "floor", content: "本館 2階", header: true, scope: "rowgroup", rowSpan: 2 },
    { key: "a", content: "会議室A", header: true },
    { key: "training", content: "全社研修（9:00〜17:00）", colSpan: 2 },
  ],
  [
    { key: "b", content: "会議室B", header: true },
    { key: "meeting", content: "営業会議" },
    { key: "review", content: "開発レビュー" },
  ],
  [
    { key: "floor3", content: "本館 3階", header: true },
    { key: "hall", content: "多目的ホール", header: true },
    { key: "event", content: "採用説明会", colSpan: 2 },
  ],
];
export const MergedCellTablePreview = () => (
  <Frame>
    <MergedCellTable label="施設利用予定表" rows={mergedRows} />
  </Frame>
);
export const MultiHeaderTablePreview = () => (
  <Frame>
    <MultiHeaderTable
      periods={["2025年度", "2026年度"]}
      rows={[
        { id: "sales", department: "法人営業部", sales: [2400, 2860], profit: [480, 620] },
        { id: "product", department: "製品事業部", sales: [3600, 4100], profit: [720, 890] },
        { id: "support", department: "サービス部", sales: [1800, 2150], profit: [360, 450] },
      ]}
    />
  </Frame>
);
export const TimetablePreview = () => (
  <Frame>
    <Timetable
      days={["月曜日", "火曜日", "水曜日", "木曜日", "金曜日"]}
      periods={[
        {
          number: 1,
          time: "9:00〜9:50",
          lessons: [
            { day: 0, subject: "国語", room: "1年A組" },
            { day: 1, subject: "理科実験", room: "理科室", rowSpan: 2 },
            { day: 2, subject: "英語", room: "1年A組" },
            { day: 3, subject: "数学", room: "1年A組" },
            { day: 4, subject: "社会", room: "1年A組" },
          ],
        },
        {
          number: 2,
          time: "10:00〜10:50",
          lessons: [
            { day: 0, subject: "数学", room: "1年A組" },
            { day: 2, subject: "体育", room: "体育館" },
            { day: 3, subject: "英語", room: "1年A組" },
            { day: 4, subject: "国語", room: "1年A組" },
          ],
        },
        {
          number: 3,
          time: "11:00〜11:50",
          lessons: [
            { day: 0, subject: "美術", room: "美術室" },
            { day: 1, subject: "社会", room: "1年A組" },
            { day: 2, subject: "数学", room: "1年A組" },
            { day: 3, subject: "音楽", room: "音楽室" },
            { day: 4, subject: "英語", room: "1年A組" },
          ],
        },
      ]}
    />
  </Frame>
);
export const InspectionTablePreview = () => (
  <Frame>
    <InspectionTable
      date="2026年11月25日"
      inspector="田中 直樹"
      rows={[
        {
          id: "i1",
          category: "防災",
          item: "消火器",
          standard: "設置場所・使用期限に問題なし",
          result: "良好",
          note: "",
        },
        {
          id: "i2",
          category: "防災",
          item: "非常口",
          standard: "避難経路に障害物なし",
          result: "良好",
          note: "",
        },
        {
          id: "i3",
          category: "設備",
          item: "照明",
          standard: "全箇所点灯・ちらつきなし",
          result: "要対応",
          note: "会議室Bの蛍光灯交換",
        },
        {
          id: "i4",
          category: "設備",
          item: "空調",
          standard: "異音・水漏れなし",
          result: "良好",
          note: "",
        },
      ]}
    />
  </Frame>
);
export const AttendanceTablePreview = () => (
  <Frame>
    <AttendanceTable
      employee="佐藤 健"
      month="2026年11月"
      rows={[
        {
          date: "11/2（月）",
          start: "09:00",
          end: "18:00",
          breakTime: "1:00",
          hours: 8,
          status: "通常",
        },
        { date: "11/3（火）", start: "—", end: "—", breakTime: "—", hours: 0, status: "祝日" },
        {
          date: "11/4（水）",
          start: "09:00",
          end: "19:00",
          breakTime: "1:00",
          hours: 9,
          status: "通常",
        },
        {
          date: "11/5（木）",
          start: "09:00",
          end: "18:30",
          breakTime: "1:00",
          hours: 8.5,
          status: "通常",
        },
        { date: "11/6（金）", start: "—", end: "—", breakTime: "—", hours: 0, status: "有給休暇" },
      ]}
    />
  </Frame>
);
export const ReportTablePreview = () => (
  <Frame>
    <ReportTable
      data={{
        title: "業務報告書",
        date: "2026年11月25日",
        author: "鈴木 美咲",
        department: "カスタマーサポート部",
        subject: "予約機能リニューアル後の対応状況",
        summary: "公開後1週間の問い合わせ状況と改善事項について報告します。",
        details:
          "問い合わせ件数：18件\n主な内容：予約日時の変更方法、通知メールの設定\nすべての問い合わせに当日中に回答済みです。",
        actions: [
          { date: "11月27日", task: "ヘルプページに操作手順を追記", owner: "鈴木 美咲" },
          { date: "11月30日", task: "通知設定画面の文言を修正", owner: "佐藤 健" },
        ],
      }}
    />
  </Frame>
);
