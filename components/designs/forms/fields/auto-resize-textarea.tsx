"use client";
import { useLayoutEffect, useRef } from "react";
import { Field, controlClass, useField } from "./field";
import type { TextareaProps } from "./textarea";
export function AutoResizeTextarea({
  label,
  description,
  error,
  className,
  required,
  onChange,
  ...props
}: TextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const field = useField({ ...props, description, error });
  const resize = () => {
    const node = ref.current;
    if (node) {
      node.style.height = "auto";
      node.style.height = `${node.scrollHeight}px`;
    }
  };
  useLayoutEffect(resize, [props.value, props.defaultValue]);
  return (
    <Field {...{ label, description, error, className, required }} id={field.id}>
      <textarea
        {...props}
        {...field}
        required={required}
        ref={ref}
        rows={2}
        className={`${controlClass} resize-none overflow-hidden`}
        onChange={(event) => {
          resize();
          onChange?.(event);
        }}
      />
    </Field>
  );
}
