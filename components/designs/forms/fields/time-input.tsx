"use client";
import { TextInput, type TextInputProps } from "./text-input";
export function TimeInput(props: TextInputProps) {
  return <TextInput {...props} type="time" />;
}
