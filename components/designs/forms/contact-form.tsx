"use client";

import { contactSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const ContactForm = () => {
  const validation = useFormValidation(contactSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">お問い合わせ</h2>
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
          会社名
          <input
            {...validation.field("company")}
            type="text"
            placeholder="株式会社〇〇"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {validation.error("company")}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        メールアドレス
        <input
          {...validation.field("email")}
          required
          type="email"
          placeholder="sample@example.com"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("email")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        お問い合わせ種別
        <select
          {...validation.field("category")}
          required
          defaultValue="サービスについて"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        >
          <option>サービスについて</option>
          <option>料金について</option>
          <option>不具合について</option>
          <option>その他</option>
        </select>
        {validation.error("category")}
      </label>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        お問い合わせ内容
        <textarea
          {...validation.field("message")}
          required
          rows={5}
          placeholder="お問い合わせ内容をご入力ください"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("message")}
      </label>

      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition hover:bg-green-700"
        >
          送信する
        </button>
      </div>
      {validation.feedback}
    </form>
  );
};
