"use client";
import { useState } from "react";
import { useControllable } from "./field";
import { TextInput, type TextInputProps } from "./text-input";
export type CurrencyInputProps = Omit<TextInputProps, "value" | "defaultValue" | "onChange"> & {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
};
export function CurrencyInput({
  value,
  defaultValue = null,
  onChange,
  onFocus,
  onBlur,
  name,
  ...props
}: CurrencyInputProps) {
  const [amount, setAmount] = useControllable(value, defaultValue, onChange);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);
  function commit(raw: string) {
    const valid = raw === "" || (/^-?\d+(\.\d*)?$/.test(raw) && Number.isFinite(Number(raw)));
    setInvalid(!valid);
    setAmount(valid && raw !== "" ? Number(raw) : null);
  }
  return (
    <>
      <TextInput
        {...props}
        data-field-name={name}
        inputMode="decimal"
        prefix="¥"
        value={editing || invalid ? draft : amount === null ? "" : amount.toLocaleString("ja-JP")}
        error={invalid ? "金額は半角数字で入力してください。" : props.error}
        onFocus={(event) => {
          setDraft(amount === null ? "" : String(amount));
          setEditing(true);
          onFocus?.(event);
        }}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(next);
          if (!(event.nativeEvent as InputEvent).isComposing) commit(next);
        }}
        onCompositionEnd={(event) => {
          commit(event.currentTarget.value);
          props.onCompositionEnd?.(event);
        }}
        onBlur={(event) => {
          commit(event.target.value);
          setEditing(false);
          onBlur?.(event);
        }}
      />
      <input type="hidden" name={name} value={amount ?? ""} disabled={props.disabled} />
    </>
  );
}
