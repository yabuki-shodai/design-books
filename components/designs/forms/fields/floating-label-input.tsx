"use client";
import { Field, controlClass, useField } from "./field";
import type { InputHTMLAttributes } from "react";
export function FloatingLabelInput({
  label = "メールアドレス",
  description,
  error,
  className,
  required,
  ...props
}: import("./field").FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ description, error, className }} id={field.id}>
      <div className="relative">
        <input
          {...props}
          {...field}
          required={required}
          placeholder=" "
          className={`${controlClass} peer pt-5 pb-2`}
        />
        <label
          htmlFor={field.id}
          className="pointer-events-none absolute left-3 top-1 text-xs text-neutral-600 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs motion-reduce:transition-none"
        >
          {label}
          {required && "（必須）"}
        </label>
      </div>
    </Field>
  );
}
