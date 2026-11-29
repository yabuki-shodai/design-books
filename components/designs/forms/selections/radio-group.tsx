"use client";
import { useId } from "react";
import { useControllable } from "../fields/field";
import type { SelectionProps } from "./selection-types";
export function RadioGroup({
  id: suppliedId,
  label,
  description,
  error,
  required,
  options,
  value,
  defaultValue = "",
  onChange,
  disabled,
  readOnly,
  className = "",
  name,
  variant = "list",
}: SelectionProps & { variant?: "list" | "card" | "segmented" }) {
  const generated = useId();
  const id = suppliedId ?? generated;
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  return (
    <fieldset
      disabled={disabled}
      className={`min-w-0 space-y-3 ${className}`}
      aria-describedby={
        [description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(" ") ||
        undefined
      }
      aria-invalid={!!error}
    >
      <legend className="text-sm font-medium">
        {label}
        {required && <span className="ml-2 text-xs text-red-700">必須</span>}
      </legend>
      {description && (
        <p id={`${id}-description`} className="text-xs text-neutral-600">
          {description}
        </p>
      )}
      <div
        className={
          variant === "segmented"
            ? "flex flex-wrap gap-1 rounded-md bg-neutral-100 p-1"
            : variant === "card"
              ? "grid gap-3 sm:grid-cols-2"
              : "space-y-3"
        }
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={`relative flex min-h-11 cursor-pointer items-center gap-3 text-sm has-focus-visible:outline-2 has-focus-visible:outline-blue-700 ${variant === "card" ? "rounded-lg border p-4" : variant === "segmented" ? "flex-1 rounded px-3 py-2" : ""} ${selected === option.value && variant !== "list" ? "border-blue-700 bg-blue-50 text-blue-950" : "border-neutral-300"} ${option.disabled || disabled ? "cursor-not-allowed opacity-50" : ""}`}
          >
            <input
              type="radio"
              name={name ?? id}
              value={option.value}
              checked={selected === option.value}
              required={required}
              disabled={option.disabled}
              aria-disabled={readOnly || undefined}
              onChange={() => {
                if (!readOnly) setSelected(option.value);
              }}
              className="size-4 shrink-0 accent-blue-700"
            />
            <span>
              <span className="block font-medium">{option.label}</span>
              {option.description && (
                <span className="mt-1 block text-xs leading-5 text-neutral-600">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
