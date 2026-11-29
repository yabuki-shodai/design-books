"use client";
import { TextInput, type TextInputProps } from "./text-input";
export function PostalCodeInput(props: TextInputProps) {
  return (
    <TextInput
      autoComplete="postal-code"
      placeholder="100-0001"
      pattern="[0-9]{3}-?[0-9]{4}"
      maxLength={8}
      {...props}
      type="text"
      inputMode="numeric"
    />
  );
}
