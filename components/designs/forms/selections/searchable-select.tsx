"use client";
import { Combobox } from "./combobox";
import type { SelectionProps } from "./selection-types";
export function SearchableSelect(props: SelectionProps) {
  return (
    <Combobox {...props} allowCustom={false} placeholder={props.placeholder ?? "候補を検索"} />
  );
}
