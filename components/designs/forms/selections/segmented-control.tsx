"use client";
import { RadioGroup } from "./radio-group";
import type { SelectionProps } from "./selection-types";
export function SegmentedControl(props: SelectionProps) {
  return <RadioGroup {...props} variant="segmented" />;
}
