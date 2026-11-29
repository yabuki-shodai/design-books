import { Example as ActionTableExample } from "@/components/designs/tables/action-table";
import { Example as BasicTableExample } from "@/components/designs/tables/basic-table";
import { Example as CompanyOverviewTableExample } from "@/components/designs/tables/company-overview-table";
import { Example as HorizontalScrollTableExample } from "@/components/designs/tables/horizontal-scroll-table";
import { Example as ProductTableExample } from "@/components/designs/tables/product-table";
import { Example as ReservationTableExample } from "@/components/designs/tables/reservation-table";
import { Example as StatusTableExample } from "@/components/designs/tables/status-table";
import { Example as UserTableExample } from "@/components/designs/tables/user-table";
import { Example as StripedTableExample } from "@/components/designs/tables/striped-table";
import { Example as BorderedTableExample } from "@/components/designs/tables/bordered-table";
import { Example as HoverTableExample } from "@/components/designs/tables/hover-table";
import { Example as CompactTableExample } from "@/components/designs/tables/compact-table";
import { Example as VerticalTableExample } from "@/components/designs/tables/vertical-table";
import { Example as StickyHeaderTableExample } from "@/components/designs/tables/sticky-header-table";
import { Example as StickyColumnTableExample } from "@/components/designs/tables/sticky-column-table";
import { Example as SortableTableExample } from "@/components/designs/tables/sortable-table";
import { Example as SelectableTableExample } from "@/components/designs/tables/selectable-table";
import { Example as FilterableTableExample } from "@/components/designs/tables/filterable-table";
import { Example as PaginatedTableExample } from "@/components/designs/tables/paginated-table";
import { Example as ExpandableTableExample } from "@/components/designs/tables/expandable-table";
import { Example as EditableTableExample } from "@/components/designs/tables/editable-table";
import { Example as TreeTableExample } from "@/components/designs/tables/tree-table";
import { Example as ComparisonTableExample } from "@/components/designs/tables/comparison-table";
import { Example as PricingTableExample } from "@/components/designs/tables/pricing-table";
import { Example as SpecificationTableExample } from "@/components/designs/tables/specification-table";
import { Example as TransactionTableExample } from "@/components/designs/tables/transaction-table";
import { Example as RankingTableExample } from "@/components/designs/tables/ranking-table";
import { Example as ScheduleTableExample } from "@/components/designs/tables/schedule-table";
import { Example as MatrixTableExample } from "@/components/designs/tables/matrix-table";
import { Example as GroupedTableExample } from "@/components/designs/tables/grouped-table";
import { Example as SummaryTableExample } from "@/components/designs/tables/summary-table";
import { Example as ResponsiveTableExample } from "@/components/designs/tables/responsive-table";
import { Example as ResumeTableExample } from "@/components/designs/tables/resume-table";
import { Example as ApplicationTableExample } from "@/components/designs/tables/application-table";
import { Example as QuotationTableExample } from "@/components/designs/tables/quotation-table";
import { Example as InvoiceTableExample } from "@/components/designs/tables/invoice-table";
import { Example as ReceiptTableExample } from "@/components/designs/tables/receipt-table";
import { Example as ProfileTableExample } from "@/components/designs/tables/profile-table";
import { Example as MergedCellTableExample } from "@/components/designs/tables/merged-cell-table";
import { Example as MultiHeaderTableExample } from "@/components/designs/tables/multi-header-table";
import { Example as TimetableExample } from "@/components/designs/tables/timetable";
import { Example as InspectionTableExample } from "@/components/designs/tables/inspection-table";
import { Example as AttendanceTableExample } from "@/components/designs/tables/attendance-table";
import { Example as ReportTableExample } from "@/components/designs/tables/report-table";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const tableDesigns: Design[] = [
  {
    id: "action-table",
    category: DesignCategory.table,
    name: "操作付きテーブル",
    githubUrl: `${SOURCE_URL}/tables/action-table.tsx`,
    preview: ActionTableExample,
  },
  {
    id: "basic-table",
    category: DesignCategory.table,
    name: "基本テーブル",
    githubUrl: `${SOURCE_URL}/tables/basic-table.tsx`,
    preview: BasicTableExample,
  },
  {
    id: "company-overview-table",
    category: DesignCategory.table,
    name: "会社概要テーブル",
    githubUrl: `${SOURCE_URL}/tables/company-overview-table.tsx`,
    preview: CompanyOverviewTableExample,
  },
  {
    id: "horizontal-scroll-table",
    category: DesignCategory.table,
    name: "横スクロールテーブル",
    githubUrl: `${SOURCE_URL}/tables/horizontal-scroll-table.tsx`,
    preview: HorizontalScrollTableExample,
  },
  {
    id: "product-table",
    category: DesignCategory.table,
    name: "商品テーブル",
    githubUrl: `${SOURCE_URL}/tables/product-table.tsx`,
    preview: ProductTableExample,
  },
  {
    id: "reservation-table",
    category: DesignCategory.table,
    name: "予約テーブル",
    githubUrl: `${SOURCE_URL}/tables/reservation-table.tsx`,
    preview: ReservationTableExample,
  },
  {
    id: "status-table",
    category: DesignCategory.table,
    name: "ステータステーブル",
    githubUrl: `${SOURCE_URL}/tables/status-table.tsx`,
    preview: StatusTableExample,
  },
  {
    id: "user-table",
    category: DesignCategory.table,
    name: "ユーザーテーブル",
    githubUrl: `${SOURCE_URL}/tables/user-table.tsx`,
    preview: UserTableExample,
  },
  {
    id: "striped-table",
    category: DesignCategory.table,
    name: "ストライプテーブル",
    githubUrl: `${SOURCE_URL}/tables/striped-table.tsx`,
    preview: StripedTableExample,
    fullWidth: true,
  },
  {
    id: "bordered-table",
    category: DesignCategory.table,
    name: "罫線付きテーブル",
    githubUrl: `${SOURCE_URL}/tables/bordered-table.tsx`,
    preview: BorderedTableExample,
    fullWidth: true,
  },
  {
    id: "hover-table",
    category: DesignCategory.table,
    name: "ホバーテーブル",
    githubUrl: `${SOURCE_URL}/tables/hover-table.tsx`,
    preview: HoverTableExample,
    fullWidth: true,
  },
  {
    id: "compact-table",
    category: DesignCategory.table,
    name: "コンパクトテーブル",
    githubUrl: `${SOURCE_URL}/tables/compact-table.tsx`,
    preview: CompactTableExample,
    fullWidth: true,
  },
  {
    id: "vertical-table",
    category: DesignCategory.table,
    name: "縦型テーブル",
    githubUrl: `${SOURCE_URL}/tables/vertical-table.tsx`,
    preview: VerticalTableExample,
    fullWidth: true,
  },
  {
    id: "sticky-header-table",
    category: DesignCategory.table,
    name: "ヘッダー固定テーブル",
    githubUrl: `${SOURCE_URL}/tables/sticky-header-table.tsx`,
    preview: StickyHeaderTableExample,
    fullWidth: true,
  },
  {
    id: "sticky-column-table",
    category: DesignCategory.table,
    name: "列固定テーブル",
    githubUrl: `${SOURCE_URL}/tables/sticky-column-table.tsx`,
    preview: StickyColumnTableExample,
    fullWidth: true,
  },
  {
    id: "sortable-table",
    category: DesignCategory.table,
    name: "ソート可能テーブル",
    githubUrl: `${SOURCE_URL}/tables/sortable-table.tsx`,
    preview: SortableTableExample,
    fullWidth: true,
  },
  {
    id: "selectable-table",
    category: DesignCategory.table,
    name: "行選択テーブル",
    githubUrl: `${SOURCE_URL}/tables/selectable-table.tsx`,
    preview: SelectableTableExample,
    fullWidth: true,
  },
  {
    id: "filterable-table",
    category: DesignCategory.table,
    name: "検索・絞り込みテーブル",
    githubUrl: `${SOURCE_URL}/tables/filterable-table.tsx`,
    preview: FilterableTableExample,
    fullWidth: true,
  },
  {
    id: "paginated-table",
    category: DesignCategory.table,
    name: "ページ付きテーブル",
    githubUrl: `${SOURCE_URL}/tables/paginated-table.tsx`,
    preview: PaginatedTableExample,
    fullWidth: true,
  },
  {
    id: "expandable-table",
    category: DesignCategory.table,
    name: "行展開テーブル",
    githubUrl: `${SOURCE_URL}/tables/expandable-table.tsx`,
    preview: ExpandableTableExample,
    fullWidth: true,
  },
  {
    id: "editable-table",
    category: DesignCategory.table,
    name: "セル編集テーブル",
    githubUrl: `${SOURCE_URL}/tables/editable-table.tsx`,
    preview: EditableTableExample,
    fullWidth: true,
  },
  {
    id: "tree-table",
    category: DesignCategory.table,
    name: "ツリーテーブル",
    githubUrl: `${SOURCE_URL}/tables/tree-table.tsx`,
    preview: TreeTableExample,
    fullWidth: true,
  },
  {
    id: "comparison-table",
    category: DesignCategory.table,
    name: "サービス比較表",
    githubUrl: `${SOURCE_URL}/tables/comparison-table.tsx`,
    preview: ComparisonTableExample,
    fullWidth: true,
  },
  {
    id: "pricing-table",
    category: DesignCategory.table,
    name: "料金プラン比較表",
    githubUrl: `${SOURCE_URL}/tables/pricing-table.tsx`,
    preview: PricingTableExample,
    fullWidth: true,
  },
  {
    id: "specification-table",
    category: DesignCategory.table,
    name: "製品仕様表",
    githubUrl: `${SOURCE_URL}/tables/specification-table.tsx`,
    preview: SpecificationTableExample,
    fullWidth: true,
  },
  {
    id: "transaction-table",
    category: DesignCategory.table,
    name: "取引履歴テーブル",
    githubUrl: `${SOURCE_URL}/tables/transaction-table.tsx`,
    preview: TransactionTableExample,
    fullWidth: true,
  },
  {
    id: "ranking-table",
    category: DesignCategory.table,
    name: "ランキングテーブル",
    githubUrl: `${SOURCE_URL}/tables/ranking-table.tsx`,
    preview: RankingTableExample,
    fullWidth: true,
  },
  {
    id: "schedule-table",
    category: DesignCategory.table,
    name: "スケジュールテーブル",
    githubUrl: `${SOURCE_URL}/tables/schedule-table.tsx`,
    preview: ScheduleTableExample,
    fullWidth: true,
  },
  {
    id: "matrix-table",
    category: DesignCategory.table,
    name: "権限マトリクス",
    githubUrl: `${SOURCE_URL}/tables/matrix-table.tsx`,
    preview: MatrixTableExample,
    fullWidth: true,
  },
  {
    id: "grouped-table",
    category: DesignCategory.table,
    name: "グループ化テーブル",
    githubUrl: `${SOURCE_URL}/tables/grouped-table.tsx`,
    preview: GroupedTableExample,
    fullWidth: true,
  },
  {
    id: "summary-table",
    category: DesignCategory.table,
    name: "集計テーブル",
    githubUrl: `${SOURCE_URL}/tables/summary-table.tsx`,
    preview: SummaryTableExample,
    fullWidth: true,
  },
  {
    id: "responsive-table",
    category: DesignCategory.table,
    name: "レスポンシブテーブル",
    githubUrl: `${SOURCE_URL}/tables/responsive-table.tsx`,
    preview: ResponsiveTableExample,
    fullWidth: true,
  },
  {
    id: "resume-table",
    category: DesignCategory.table,
    name: "履歴書",
    githubUrl: `${SOURCE_URL}/tables/resume-table.tsx`,
    preview: ResumeTableExample,
    fullWidth: true,
  },
  {
    id: "application-table",
    category: DesignCategory.table,
    name: "申請書",
    githubUrl: `${SOURCE_URL}/tables/application-table.tsx`,
    preview: ApplicationTableExample,
    fullWidth: true,
  },
  {
    id: "quotation-table",
    category: DesignCategory.table,
    name: "見積書",
    githubUrl: `${SOURCE_URL}/tables/quotation-table.tsx`,
    preview: QuotationTableExample,
    fullWidth: true,
  },
  {
    id: "invoice-table",
    category: DesignCategory.table,
    name: "請求書",
    githubUrl: `${SOURCE_URL}/tables/invoice-table.tsx`,
    preview: InvoiceTableExample,
    fullWidth: true,
  },
  {
    id: "receipt-table",
    category: DesignCategory.table,
    name: "領収書",
    githubUrl: `${SOURCE_URL}/tables/receipt-table.tsx`,
    preview: ReceiptTableExample,
    fullWidth: true,
  },
  {
    id: "profile-table",
    category: DesignCategory.table,
    name: "個人・会社情報票",
    githubUrl: `${SOURCE_URL}/tables/profile-table.tsx`,
    preview: ProfileTableExample,
    fullWidth: true,
  },
  {
    id: "merged-cell-table",
    category: DesignCategory.table,
    name: "セル結合テーブル",
    githubUrl: `${SOURCE_URL}/tables/merged-cell-table.tsx`,
    preview: MergedCellTableExample,
    fullWidth: true,
  },
  {
    id: "multi-header-table",
    category: DesignCategory.table,
    name: "複数段見出しテーブル",
    githubUrl: `${SOURCE_URL}/tables/multi-header-table.tsx`,
    preview: MultiHeaderTableExample,
    fullWidth: true,
  },
  {
    id: "timetable",
    category: DesignCategory.table,
    name: "時間割",
    githubUrl: `${SOURCE_URL}/tables/timetable.tsx`,
    preview: TimetableExample,
    fullWidth: true,
  },
  {
    id: "inspection-table",
    category: DesignCategory.table,
    name: "点検・検査表",
    githubUrl: `${SOURCE_URL}/tables/inspection-table.tsx`,
    preview: InspectionTableExample,
    fullWidth: true,
  },
  {
    id: "attendance-table",
    category: DesignCategory.table,
    name: "勤怠表",
    githubUrl: `${SOURCE_URL}/tables/attendance-table.tsx`,
    preview: AttendanceTableExample,
    fullWidth: true,
  },
  {
    id: "report-table",
    category: DesignCategory.table,
    name: "報告書",
    githubUrl: `${SOURCE_URL}/tables/report-table.tsx`,
    preview: ReportTableExample,
    fullWidth: true,
  },
];
