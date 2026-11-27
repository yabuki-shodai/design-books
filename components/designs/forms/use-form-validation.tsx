"use client";

import { useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import type { z } from "zod";

type FieldErrors = Record<string, string[]>;

function readValues(form: HTMLFormElement) {
  const values: Record<string, unknown> = Object.fromEntries(new FormData(form));
  for (const element of Array.from(form.elements)) {
    if (element instanceof HTMLInputElement && element.type === "checkbox" && element.name) {
      values[element.name] = element.checked;
    }
  }
  return values;
}

export function useFormValidation(schema: z.ZodType, draftSchema?: z.ZodType) {
  const id = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmed, setConfirmed] = useState(false);
  const submitted = useRef(false);
  const activeSchema = useRef(schema);

  function validate(form: HTMLFormElement, currentSchema: z.ZodType) {
    const result = currentSchema.safeParse(readValues(form));
    const nextErrors: FieldErrors = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const name = String(issue.path[0] ?? "form");
        const messages = (nextErrors[name] ??= []);
        if (!messages.includes(issue.message)) messages.push(issue.message);
      }
    }
    setErrors(nextErrors);
    return { valid: result.success, errors: nextErrors };
  }

  function checkSubmission(form: HTMLFormElement, currentSchema: z.ZodType) {
    submitted.current = true;
    activeSchema.current = currentSchema;
    const result = validate(form, currentSchema);
    setConfirmed(result.valid);
    if (!result.valid) {
      const firstInvalid = Array.from(form.elements).find(
        (element) =>
          (element instanceof HTMLInputElement ||
            element instanceof HTMLSelectElement ||
            element instanceof HTMLTextAreaElement) &&
          result.errors[element.name],
      );
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    checkSubmission(event.currentTarget, schema);
  }

  function onDraftSave(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (form && draftSchema) checkSubmission(form, draftSchema);
  }

  function onChange(event: FormEvent<HTMLFormElement>) {
    setConfirmed(false);
    if (submitted.current) validate(event.currentTarget, activeSchema.current);
  }

  function field(name: string, descriptionId?: string) {
    const errorId = errors[name] ? `${id}-${name}-error` : undefined;
    return {
      name,
      id: `${id}-${name}`,
      "aria-invalid": errors[name] ? (true as const) : undefined,
      "aria-describedby": [descriptionId, errorId].filter(Boolean).join(" ") || undefined,
    };
  }

  function error(name: string) {
    if (!errors[name]) return null;
    return (
      <span id={`${id}-${name}-error`} className="block text-sm font-normal text-red-600">
        {errors[name].map((message) => (
          <span key={message} className="block">
            {message}
          </span>
        ))}
      </span>
    );
  }

  const feedback = (
    <div role="status" aria-atomic="true" className="text-sm">
      {Object.keys(errors).length > 0 ? (
        <p className="text-red-600">入力内容を確認してください。</p>
      ) : confirmed ? (
        <p className="text-emerald-700">入力内容を確認しました。</p>
      ) : null}
    </div>
  );

  return {
    formProps: { noValidate: true, onSubmit, onChange },
    onDraftSave,
    field,
    error,
    feedback,
  };
}
