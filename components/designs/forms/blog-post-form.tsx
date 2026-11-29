"use client";

import { z } from "zod";
import { useId, useState, useRef, type FormEvent, type MouseEvent } from "react";

/**
 * ブログ投稿フォーム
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

const blogFields = {
  title: z.string().trim().max(200, "タイトルは200文字以内で入力してください。"),
  category: z.enum(["お知らせ", "開発メモ", "イベント", "運営より"], {
    error: "カテゴリを選択してください。",
  }),
  status: z.enum(["公開", "下書き", "限定公開"], { error: "公開設定を選択してください。" }),
  summary: z.string().trim().max(500, "概要は500文字以内で入力してください。"),
  body: z.string().trim().max(50000, "本文は50000文字以内で入力してください。"),
};

const blogPostDraftSchema = z.object(blogFields);

const requiredText = (label: string, max = 100) =>
  z
    .string()
    .trim()
    .min(1, `${label}を入力してください。`)
    .max(max, `${label}は${max}文字以内で入力してください。`);

const blogPostSchema = blogPostDraftSchema.extend({
  title: requiredText("タイトル", 200),
  body: requiredText("本文", 50000),
});

const BlogPostForm = ({
  onSubmit,
  onDraftSave,
}: {
  onSubmit?: FormSubmit;
  onDraftSave?: FormSubmit;
} = {}) => {
  const validation = useFormValidation(blogPostSchema, blogPostDraftSchema, onSubmit, onDraftSave);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-3xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">記事を投稿</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={validation.onDraftSave}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            下書き保存
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            公開する
          </button>
        </div>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        タイトル
        <input
          {...validation.field("title")}
          required
          type="text"
          placeholder="記事のタイトルを入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("title")}
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          カテゴリ
          <select
            {...validation.field("category")}
            required
            defaultValue="お知らせ"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>お知らせ</option>
            <option>開発メモ</option>
            <option>イベント</option>
            <option>運営より</option>
          </select>
          {validation.error("category")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          公開設定
          <select
            {...validation.field("status")}
            required
            defaultValue="公開"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>公開</option>
            <option>下書き</option>
            <option>限定公開</option>
          </select>
          {validation.error("status")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        概要
        <textarea
          {...validation.field("summary")}
          rows={3}
          placeholder="一覧に表示する短い説明を入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("summary")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        本文
        <textarea
          {...validation.field("body")}
          required
          rows={10}
          placeholder="本文を入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm leading-7 text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("body")}
      </label>
      {validation.feedback}
    </form>
  );
};

export { BlogPostForm };
export { BlogPostForm as Example };
