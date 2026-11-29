"use client";
import { useState } from "react";
import { TextInput, type TextInputProps } from "./text-input";
import { graphemeCount } from "@/utils/validation-schemers/grapheme-count";
export { graphemeCount } from "@/utils/validation-schemers/grapheme-count";
export function CharacterLimitInput({
  maxLength = 40,
  value,
  defaultValue = "",
  onChange,
  error,
  ...props
}: TextInputProps) {
  const [internal, setInternal] = useState(String(defaultValue));
  const text = value === undefined ? internal : String(value);
  const count = graphemeCount(text);
  const [composing, setComposing] = useState(false);
  return (
    <div className="space-y-1">
      <TextInput
        {...props}
        value={text}
        error={
          error ||
          (!composing && count > maxLength ? `${maxLength}文字以内で入力してください。` : undefined)
        }
        onCompositionStart={() => setComposing(true)}
        onCompositionEnd={() => setComposing(false)}
        onChange={(event) => {
          setInternal(event.target.value);
          onChange?.(event);
        }}
      />
      <p className="text-right text-xs text-neutral-600" aria-live="polite">
        {count} / {maxLength}文字
      </p>
    </div>
  );
}
