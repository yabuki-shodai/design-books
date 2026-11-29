"use client";

import { type ReactNode } from "react";

/**
 * table-types.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type TableRecord = {
  id: string;
};

type TableColumn<T> = {
  key: string;
  label: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  header?: ReactNode;
  align?: "left" | "center" | "right";
  rowHeader?: boolean;
};

type TableProps<T extends TableRecord> = {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  label: string;
  className?: string;
};

export type { TableRecord };
export type { TableColumn };
export type { TableProps };
