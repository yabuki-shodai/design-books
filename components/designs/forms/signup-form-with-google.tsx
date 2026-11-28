"use client";

import { signupWithGoogleSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

const GoogleMark = () => {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 text-xs font-semibold text-gray-700">
      G
    </span>
  );
};

export const SignupFormWithGoogle = () => {
  const validation = useFormValidation(signupWithGoogleSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-lg flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-gray-900">アカウント作成</h2>
      </div>

      <button
        type="button"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
      >
        <GoogleMark />
        Googleで登録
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
        メールアドレスで登録
      </button>
      {validation.feedback}
    </form>
  );
};
