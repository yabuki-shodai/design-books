"use client";
import { useId, useState } from "react";
import { useControllable } from "../fields/field";
import type { SelectionProps } from "./selection-types";
export function CardCheckboxGroup({
  label,
  description,
  error,
  options,
  value,
  defaultValue = [],
  onChange,
  disabled,
  readOnly,
  name,
  maxSelections = options.length,
  required,
  className = "",
}: SelectionProps<string[]>) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const [message, setMessage] = useState("");
  return (
    <fieldset
      disabled={disabled}
      className={`space-y-3 ${className}`}
      aria-describedby={`${id}-help`}
      aria-invalid={!!(error || message)}
    >
      <legend className="text-sm font-medium">
        {label}
        {required && "（必須）"}
      </legend>
      <p className="text-xs text-neutral-600">
        {description ?? `${maxSelections}件まで選択できます。`}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-md border p-3 text-sm has-focus-visible:outline-2 has-focus-visible:outline-blue-700 ${selected.includes(option.value) ? "border-blue-700 bg-blue-50" : "border-neutral-300"} ${option.disabled ? "opacity-50" : ""}`}
          >
            <input
              type="checkbox"
              name={name}
              value={option.value}
              checked={selected.includes(option.value)}
              disabled={option.disabled}
              aria-disabled={readOnly || undefined}
              className="size-4 accent-blue-700"
              onChange={() => {
                if (readOnly) return;
                if (!selected.includes(option.value) && selected.length >= maxSelections) {
                  setMessage(`${maxSelections}件以内で選択してください。`);
                  return;
                }
                setMessage("");
                setSelected(
                  selected.includes(option.value)
                    ? selected.filter((v) => v !== option.value)
                    : [...selected, option.value],
                );
              }}
            />
            <span>
              {option.label}
              {option.description && (
                <span className="mt-1 block text-xs text-neutral-600">{option.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      <p id={`${id}-help`} role="status" className="text-sm text-red-700">
        {error || message}
      </p>
    </fieldset>
  );
}
