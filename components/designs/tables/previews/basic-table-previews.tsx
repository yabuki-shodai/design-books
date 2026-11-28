import { StripedTable } from "../striped-table";
import { BorderedTable } from "../bordered-table";
import { HoverTable } from "../hover-table";
import { CompactTable } from "../compact-table";
import { VerticalTable } from "../vertical-table";
import { StickyHeaderTable } from "../sticky-header-table";
import { StickyColumnTable } from "../sticky-column-table";
import { sampleRows, sampleColumns } from "./sample-data";
import { TablePreviewFrame } from "./table-preview-frame";

export const StripedTablePreview = () => (
  <TablePreviewFrame>
    <StripedTable
      rows={sampleRows.slice(0, 5)}
      columns={sampleColumns}
      label="交互背景の利用者一覧"
    />
  </TablePreviewFrame>
);
export const BorderedTablePreview = () => (
  <TablePreviewFrame>
    <BorderedTable
      rows={sampleRows.slice(0, 5)}
      columns={sampleColumns}
      label="罫線付き利用者一覧"
    />
  </TablePreviewFrame>
);
export const HoverTablePreview = () => (
  <TablePreviewFrame>
    <HoverTable
      rows={sampleRows.slice(0, 5)}
      columns={sampleColumns}
      label="行を強調する利用者一覧"
    />
  </TablePreviewFrame>
);
export const CompactTablePreview = () => (
  <TablePreviewFrame>
    <CompactTable
      rows={sampleRows.slice(0, 8)}
      columns={sampleColumns}
      label="コンパクトな利用者一覧"
    />
  </TablePreviewFrame>
);
export const VerticalTablePreview = () => (
  <TablePreviewFrame>
    <VerticalTable
      label="契約情報"
      rows={[
        { label: "契約者", value: "株式会社青山企画" },
        { label: "プラン", value: "スタンダード" },
        { label: "契約期間", value: "2026年4月1日〜2027年3月31日" },
        { label: "担当者", value: "山田 花子" },
      ]}
    />
  </TablePreviewFrame>
);
export const StickyHeaderTablePreview = () => (
  <TablePreviewFrame>
    <StickyHeaderTable rows={sampleRows} columns={sampleColumns} label="ヘッダー固定の利用者一覧" />
  </TablePreviewFrame>
);
export const StickyColumnTablePreview = () => (
  <TablePreviewFrame>
    <StickyColumnTable
      rows={sampleRows.slice(0, 5)}
      columns={[
        ...sampleColumns,
        { key: "email", label: "メールアドレス", value: (row) => row.email },
        { key: "id", label: "利用者ID", value: (row) => row.id },
      ]}
      label="先頭列固定の利用者一覧"
      className="[&_table]:min-w-[64rem]"
    />
  </TablePreviewFrame>
);
