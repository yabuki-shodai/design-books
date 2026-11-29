"use client";

import { z } from "zod";
import { useId, useState, useRef, type FormEvent, type MouseEvent } from "react";

/**
 * 会員登録フォーム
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

const passwordRequirements = {
  length: {
    label: "8文字以上72文字以下",
    message: "パスワードは8文字以上72文字以下である必要があります。",
  },
  uppercase: {
    label: "英大文字（A～Z）を1文字以上含む",
    message: "パスワードは英大文字（A～Z）を1文字以上含める必要があります。",
  },
  lowercase: {
    label: "英小文字（a～z）を1文字以上含む",
    message: "パスワードは英小文字（a～z）を1文字以上含める必要があります。",
  },
  number: {
    label: "数字（0～9）を1文字以上含む",
    message: "パスワードは数字（0～9）を1文字以上含める必要があります。",
  },
  symbol: {
    label: "半角記号を1文字以上含む",
    message: "パスワードは半角記号を1文字以上含める必要があります。",
  },
  space: {
    label: "スペースを含まない",
    message: "パスワードにスペースを含めることはできません。",
  },
  japanese: {
    label: "日本語を含まない",
    message: "パスワードに日本語を含めることはできません。",
  },
};

const passwordSchema = z
  .string()
  .min(8, { message: passwordRequirements.length.message })
  .max(72, { message: passwordRequirements.length.message })
  .regex(/[A-Z]/, { message: passwordRequirements.uppercase.message })
  .regex(/[a-z]/, { message: passwordRequirements.lowercase.message })
  .regex(/[0-9]/, { message: passwordRequirements.number.message })
  .regex(/[\u0021-\u002F\u003A-\u0040\u005B-\u0060\u007B-\u007E]/, {
    message: passwordRequirements.symbol.message,
  })
  .refine((value) => !/[ \u3000]/.test(value), {
    message: passwordRequirements.space.message,
  })
  .refine(
    (value) =>
      !/[\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script=Han}]/u.test(value),
    { message: passwordRequirements.japanese.message },
  );

const agreementSchema = z
  .boolean()
  .refine((value) => value, "利用規約とプライバシーポリシーへの同意が必要です。");

const signupFields = {
  email: emailSchema,
  password: passwordSchema,
  passwordConfirmation: z.string().min(1, "確認用パスワードを入力してください。"),
  agreement: agreementSchema,
};

const passwordMatches = (value: { password: string; passwordConfirmation: string }) =>
  value.password === value.passwordConfirmation;

const confirmationError = {
  message: "パスワードが一致しません。",
  path: ["passwordConfirmation"],
};

const signupSchema = z
  .object({
    ...signupFields,
    lastName: requiredText("姓", 50),
    firstName: requiredText("名", 50),
  })
  .refine(passwordMatches, confirmationError);

const SignupForm = ({
  onSubmit,
  onDraftSave,
}: {
  onSubmit?: FormSubmit;
  onDraftSave?: FormSubmit;
} = {}) => {
  const validation = useFormValidation(signupSchema, undefined, onSubmit, onDraftSave);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-lg flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">新規会員登録</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          姓
          <input
            {...validation.field("lastName")}
            required
            type="text"
            placeholder="山田"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("lastName")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          名
          <input
            {...validation.field("firstName")}
            required
            type="text"
            placeholder="花子"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("firstName")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        メールアドレス
        <input
          {...validation.field("email")}
          required
          type="email"
          placeholder="signup@example.com"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("email")}
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          パスワード
          <input
            {...validation.field("password")}
            required
            type="password"
            autoComplete="new-password"
            placeholder="8文字以上"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("password")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          パスワード確認
          <input
            {...validation.field("passwordConfirmation")}
            required
            type="password"
            placeholder="もう一度入力"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("passwordConfirmation")}
        </label>
      </div>

      <label className="flex items-start gap-2 text-sm leading-6 text-gray-600">
        <input
          {...validation.field("agreement")}
          required
          type="checkbox"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 mt-1 h-4 w-4 rounded border-gray-300 text-gray-900"
        />
        利用規約とプライバシーポリシーに同意します
      </label>
      {validation.error("agreement")}

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition hover:bg-green-700"
      >
        会員登録する
      </button>
      {validation.feedback}
    </form>
  );
};

export { SignupForm };
export { SignupForm as Example };
