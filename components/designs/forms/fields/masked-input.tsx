"use client";
import { useControllable } from "./field";
import { TextInput, type TextInputProps } from "./text-input";
export function MaskedInput({
  value,
  defaultValue = "",
  onChange,
  mask = "0000-0000",
  onBlur,
  ...props
}: Omit<TextInputProps, "value" | "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  mask?: string;
}) {
  const [text, setText] = useControllable(value, defaultValue, onChange);
  const format = (input: string) => {
    const digits = input.replace(/\D/g, "");
    let index = 0;
    const formatted = Array.from(mask)
      .map((char) => (char === "0" ? (digits[index++] ?? "") : index < digits.length ? char : ""))
      .join("");
    return formatted + digits.slice(index);
  };
  return (
    <TextInput
      {...props}
      inputMode="numeric"
      placeholder={mask.replace(/0/g, "0")}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={(e) => {
        setText(format(e.target.value));
        onBlur?.(e);
      }}
      description={props.description ?? "入力後、区切りを自動で整えます。"}
    />
  );
}
