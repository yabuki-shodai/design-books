import type { ReactNode } from "react";

export type TableRecord = { id: string };
export type TableColumn<T> = {
  key: string;
  label: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  header?: ReactNode;
  align?: "left" | "center" | "right";
  rowHeader?: boolean;
};

export type TableProps<T extends TableRecord> = {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  label: string;
  className?: string;
};
