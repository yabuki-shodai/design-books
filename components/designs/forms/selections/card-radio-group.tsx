"use client";
import { RadioGroup } from "./radio-group";
import type { SelectionProps } from "./selection-types";
export function CardRadioGroup(props: SelectionProps) {
  return <RadioGroup {...props} variant="card" />;
}
