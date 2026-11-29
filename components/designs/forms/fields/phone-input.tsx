"use client";
import { TextInput, type TextInputProps } from "./text-input";
export function PhoneInput(props: TextInputProps) {
  return (
    <TextInput
      autoComplete="tel"
      placeholder="090-1234-5678"
      pattern="0[0-9() -]{9,15}"
      {...props}
      type="tel"
      inputMode="tel"
    />
  );
}
