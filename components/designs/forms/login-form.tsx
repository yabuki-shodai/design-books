"use client";

import { loginSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const LoginForm = () => {
  const validation = useFormValidation(loginSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="space-y-2 text-center">
        <p className="text-sm font-medium text-gray-500">会員ページ</p>
        <h2 className="text-xl font-semibold text-gray-900">ログイン</h2>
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

      <div className="flex items-center justify-between gap-4 text-sm text-gray-600">
        <label className="flex items-center gap-2">
          <input
            {...validation.field("remember")}
            type="checkbox"
            className="aria-invalid:border-red-500 aria-invalid:focus:border-red-500 h-4 w-4 rounded border-gray-300 text-gray-900"
          />
          ログイン状態を保持
        </label>

        <a href="#" className="text-gray-500 underline underline-offset-2">
          パスワードを忘れた方
        </a>
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        ログイン
      </button>
      {validation.feedback}
    </form>
  );
};
