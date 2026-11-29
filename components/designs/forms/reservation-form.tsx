"use client";

import { z } from "zod";
import { useId, useState, useRef, type FormEvent, type MouseEvent } from "react";

/**
 * 予約フォーム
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

function parseLocalDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null;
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

const reservationSchema = z
  .object({
    date: z
      .string()
      .refine((value) => parseLocalDate(value) !== null, "予約日を正しく入力してください。"),
    time: z.enum(["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"], {
      error: "予約時間を選択してください。",
    }),
    guests: z.enum(["1名", "2名", "3名", "4名", "5名以上"], { error: "人数を選択してください。" }),
    name: requiredText("お名前"),
    phone: requiredText("電話番号", 30).refine((value) => {
      const normalized = value.replace(/[ ()-]/g, "");
      return /^0\d{9,10}$/.test(normalized) || /^\+[1-9]\d{7,14}$/.test(normalized);
    }, "電話番号を正しく入力してください。"),
    email: emailSchema,
    request: z.string().trim().max(1000, "ご要望は1000文字以内で入力してください。"),
  })
  .superRefine((value, context) => {
    const date = parseLocalDate(value.date);
    if (!date) return;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (date < today) {
      context.addIssue({
        code: "custom",
        path: ["date"],
        message: "予約日は今日以降の日付を選択してください。",
      });
      return;
    }
    const [hours, minutes] = value.time.split(":").map(Number);
    date.setHours(hours, minutes);
    if (date <= now) {
      context.addIssue({
        code: "custom",
        path: ["time"],
        message: "現在より後の予約時間を選択してください。",
      });
    }
  });

const ReservationForm = ({
  onSubmit,
  onDraftSave,
}: {
  onSubmit?: FormSubmit;
  onDraftSave?: FormSubmit;
} = {}) => {
  const validation = useFormValidation(reservationSchema, undefined, onSubmit, onDraftSave);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">来店予約</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          日付
          <input
            {...validation.field("date")}
            required
            type="date"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("date")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          時間
          <select
            {...validation.field("time")}
            required
            defaultValue="10:00"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>10:00</option>
            <option>11:00</option>
            <option>13:00</option>
            <option>14:00</option>
            <option>15:00</option>
            <option>16:00</option>
          </select>
          {validation.error("time")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          人数
          <select
            {...validation.field("guests")}
            required
            defaultValue="2名"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          >
            <option>1名</option>
            <option>2名</option>
            <option>3名</option>
            <option>4名</option>
            <option>5名以上</option>
          </select>
          {validation.error("guests")}
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-gray-700">
          お名前
          <input
            {...validation.field("name")}
            required
            type="text"
            placeholder="山田 太郎"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("name")}
        </label>

        <label className="flex flex-col gap-2 text-sm text-gray-700">
          電話番号
          <input
            {...validation.field("phone")}
            required
            type="tel"
            placeholder="090-1234-5678"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("phone")}
        </label>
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
        ご要望
        <textarea
          {...validation.field("request")}
          rows={4}
          placeholder="ご希望があればご入力ください"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("request")}
      </label>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition hover:bg-green-700"
        >
          予約を確定する
        </button>
      </div>
      {validation.feedback}
    </form>
  );
};

export { ReservationForm };
export { ReservationForm as Example };
