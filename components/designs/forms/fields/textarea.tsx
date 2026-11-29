"use client";
import type { TextareaHTMLAttributes } from "react";
import { Field, controlClass, useField, type FieldProps } from "./field";
export type TextareaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;
export function Textarea({
  label,
  description,
  error,
  className,
  required,
  ...props
}: TextareaProps) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ label, description, error, className, required }} id={field.id}>
      <textarea
        rows={4}
        {...props}
        {...field}
        required={required}
        className={`${controlClass} resize-y`}
      />
    </Field>
  );
}
