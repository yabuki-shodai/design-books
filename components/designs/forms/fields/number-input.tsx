"use client";
import { TextInput, type TextInputProps } from "./text-input";
export function NumberInput(props: TextInputProps) {
  return <TextInput inputMode="decimal" step={1} {...props} type="number" />;
}
