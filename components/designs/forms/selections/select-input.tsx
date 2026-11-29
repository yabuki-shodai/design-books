"use client";
import { Field, controlClass, useField, useControllable } from "../fields/field";
import type { SelectionProps } from "./selection-types";
export function SelectInput({
  options,
  value,
  defaultValue = "",
  onChange,
  label,
  description,
  error,
  required,
  className,
  placeholder = "選択してください",
  readOnly,
  ...props
}: SelectionProps) {
  const field = useField({ ...props, description, error });
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <select
        {...field}
        name={props.name}
        disabled={props.disabled}
        required={required}
        aria-disabled={readOnly || undefined}
        onFocus={props.onFocus}
        onBlur={props.onBlur}
        value={selected}
        onChange={(e) => {
          if (!readOnly) setSelected(e.target.value);
        }}
        className={controlClass}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
