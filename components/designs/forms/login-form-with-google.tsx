"use client";

import { z } from "zod";
import { useId, useState, useRef, type FormEvent, type MouseEvent } from "react";

/**
 * Googleログイン付きフォーム
 * React・TypeScript・Tailwind CSS を使用。追加の依存: zod。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FormSubmit = (values: Record<string, unknown>) => void | Promise<void>;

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

function useFormValidation(
  schema: z.ZodType,
  draftSchema?: z.ZodType,
  submit?: FormSubmit,
  saveDraft?: FormSubmit,
) {
  const id = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmed, setConfirmed] = useState(false);
  const submitted = useRef(false);
  const pending = useRef(false);
  const [failure, setFailure] = useState("");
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
    return {
      valid: result.success,
      errors: nextErrors,
      values: result.success ? (result.data as Record<string, unknown>) : undefined,
    };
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
    return result;
  }
  async function send(form: HTMLFormElement, currentSchema: z.ZodType, handler?: FormSubmit) {
    if (pending.current) return;
    const result = checkSubmission(form, currentSchema);
    if (!result.valid || !result.values) return;
    pending.current = true;
    setFailure("");
    try {
      await handler?.(result.values);
    } catch {
      setConfirmed(false);
      setFailure("処理に失敗しました。もう一度お試しください。");
    } finally {
      pending.current = false;
    }
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(event.currentTarget, schema, submit);
  }
  function onDraftSave(event: MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (form && draftSchema) void send(form, draftSchema, saveDraft);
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
      {failure ? (
        <p className="text-red-600">{failure}</p>
      ) : Object.keys(errors).length > 0 ? (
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

const requiredText = (label: string, max = 100) =>
  z
    .string()
    .trim()
    .min(1, `${label}を入力してください。`)
    .max(max, `${label}は${max}文字以内で入力してください。`);

const emailSchema = requiredText("メールアドレス", 254).email(
  "メールアドレスの形式を確認してください。",
);

const codeLoginSchema = z.object({ email: emailSchema });

const loginSchema = codeLoginSchema.extend({
  password: z.string().min(1, "パスワードを入力してください。"),
});

const GoogleMark = () => {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 text-xs font-semibold text-gray-700">
      G
    </span>
  );
};

const LoginFormWithGoogle = ({
  onSubmit,
  onDraftSave,
  onGoogleSignIn,
}: {
  onSubmit?: FormSubmit;
  onDraftSave?: FormSubmit;
  onGoogleSignIn?: () => void | Promise<void>;
} = {}) => {
  const validation = useFormValidation(loginSchema, undefined, onSubmit, onDraftSave);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-semibold text-gray-900">ログイン</h2>
        <p className="text-sm text-gray-500">外部アカウントでもログインできます</p>
      </div>

      <button
        type="button"
        onClick={() => void onGoogleSignIn?.()}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
      >
        <GoogleMark />
        Googleでログイン
      </button>

      <div className="relative py-1 text-center text-xs text-gray-400">
        <span className="relative z-10 bg-white px-2">または</span>
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gray-200" />
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        メールアドレス
        <input
          {...validation.field("email")}
          required
          type="email"
          placeholder="example@example.com"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("email")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        パスワード
        <input
          {...validation.field("password")}
          required
          type="password"
          autoComplete="current-password"
          placeholder="パスワードを入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("password")}
      </label>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        メールアドレスでログイン
      </button>
      {validation.feedback}
    </form>
  );
};

export { LoginFormWithGoogle };
export { LoginFormWithGoogle as Example };
