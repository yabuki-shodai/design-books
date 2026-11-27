"use client";

import { simpleSignupSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const SimpleSignupForm = () => {
  const validation = useFormValidation(simpleSignupSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-gray-900">無料会員登録</h2>
      </div>

      <label className="flex flex-col gap-2 text-sm text-gray-700">
        ニックネーム
        <input
          {...validation.field("nickname")}
          required
          type="text"
          placeholder="表示名を入力"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("nickname")}
      </label>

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
          autoComplete="new-password"
          placeholder="8文字以上"
          className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-500"
        />
        {validation.error("password")}
      </label>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition hover:bg-green-700"
      >
        登録する
      </button>
      {validation.feedback}
    </form>
  );
};
