"use client";
import type { InputHTMLAttributes, ReactNode } from "react";
import { controlClass, Field, useField, type FieldProps } from "./field";
export type TextInputProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> & {
    size?: "sm" | "md" | "lg";
    variant?: "bordered" | "underline" | "filled";
    prefix?: ReactNode;
    suffix?: ReactNode;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  };
export function TextInput({
  label,
  description,
  error,
  required,
  className,
  prefix,
  suffix,
  leadingIcon,
  trailingIcon,
  variant = "bordered",
  size = "md",
  ...props
}: TextInputProps) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <div className="relative flex items-center gap-2">
        {(prefix || leadingIcon) && (
          <span className="pointer-events-none absolute left-3 flex items-center gap-1 text-sm text-neutral-500">
            {leadingIcon}
            {prefix}
          </span>
        )}
        <input
          {...props}
          {...field}
          required={required}
          className={`${controlClass} ${variant === "underline" ? "rounded-none border-0 border-b bg-transparent" : variant === "filled" ? "border-transparent bg-neutral-100" : ""} ${size === "sm" ? "py-2" : size === "lg" ? "min-h-13 py-3" : ""} ${prefix || leadingIcon ? "pl-10" : ""} ${suffix || trailingIcon ? "pr-12" : ""}`}
        />
        {(suffix || trailingIcon) && (
          <span className="absolute right-3 flex items-center text-sm text-neutral-500">
            {suffix}
            {trailingIcon}
          </span>
        )}
      </div>
    </Field>
  );
}
