"use client";
import { useControllable } from "./field";
import { TextInput, type TextInputProps } from "./text-input";
export function ColorInput({
  value,
  defaultValue = "#2563eb",
  onChange,
  ...props
}: Omit<TextInputProps, "value" | "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const [color, setColor] = useControllable(value, defaultValue, onChange);
  return (
    <TextInput
      {...props}
      type="color"
      value={color}
      suffix={<span>{color}</span>}
      onChange={(e) => setColor(e.target.value)}
    />
  );
}
