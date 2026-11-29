"use client";
import { TextInput, type TextInputProps } from "./text-input";
export function DateInput(props: TextInputProps) {
  return <TextInput {...props} type="date" />;
}
