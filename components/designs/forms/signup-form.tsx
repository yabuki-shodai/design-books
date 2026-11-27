"use client";

import { signupSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const SignupForm = () => {
  const validation = useFormValidation(signupSchema);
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
