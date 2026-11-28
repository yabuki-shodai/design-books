"use client";

import { SortableTable } from "../sortable-table";
import { SelectableTable } from "../selectable-table";
import { FilterableTable } from "../filterable-table";
import { PaginatedTable } from "../paginated-table";
import { ExpandableTable } from "../expandable-table";
import { EditableTable } from "../editable-table";
import { TreeTable } from "../tree-table";
import { sampleRows, sampleColumns } from "./sample-data";
import { TablePreviewFrame } from "./table-preview-frame";

export const SortableTablePreview = () => (
  <TablePreviewFrame>
    <SortableTable
      rows={sampleRows.slice(0, 6)}
      columns={sampleColumns}
      label="並べ替え可能な利用者一覧"
    />
  </TablePreviewFrame>
);
export const SelectableTablePreview = () => (
  <TablePreviewFrame>
    <SelectableTable
      rows={sampleRows.slice(0, 5)}
      columns={sampleColumns}
      label="選択可能な利用者一覧"
    />
  </TablePreviewFrame>
);
export const FilterableTablePreview = () => (
  <TablePreviewFrame>
    <FilterableTable
      rows={sampleRows}
      columns={sampleColumns}
      filterKey="department"
      label="検索可能な利用者一覧"
    />
  </TablePreviewFrame>
);
export const PaginatedTablePreview = () => (
  <TablePreviewFrame>
    <PaginatedTable rows={sampleRows} columns={sampleColumns} label="ページ付き利用者一覧" />
  </TablePreviewFrame>
);
export const ExpandableTablePreview = () => (
  <TablePreviewFrame>
    <ExpandableTable
      rows={sampleRows.slice(0, 4)}
      columns={sampleColumns}
      label="詳細付き利用者一覧"
      renderDetails={(row) => (
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-neutral-500">メールアドレス</dt>
            <dd className="mt-1">{row.email}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">利用者ID</dt>
            <dd className="mt-1">{row.id}</dd>
          </div>
        </dl>
      )}
    />
  </TablePreviewFrame>
);
export const EditableTablePreview = () => (
  <TablePreviewFrame>
    <EditableTable initialRows={sampleRows.slice(0, 4)} />
  </TablePreviewFrame>
);
export const TreeTablePreview = () => (
  <TablePreviewFrame>
    <TreeTable
      rows={[
        {
          id: "head",
          name: "本社",
          owner: "山田 花子",
          children: [
            {
              id: "sales",
              name: "営業部",
              owner: "伊藤 彩",
              children: [
                { id: "east", name: "東日本営業課", owner: "吉田 裕介" },
                { id: "west", name: "西日本営業課", owner: "中村 優子" },
              ],
            },
            { id: "development", name: "開発部", owner: "佐藤 健" },
          ],
        },
        {
          id: "branch",
          name: "関西支社",
          owner: "鈴木 美咲",
          children: [{ id: "support", name: "サポート課", owner: "加藤 真央" }],
        },
      ]}
    />
  </TablePreviewFrame>
);
