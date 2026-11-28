"use client";

import { codeLoginSchema } from "@/utils/validation-schemers/form-schemas";
import { useFormValidation } from "./use-form-validation";

export const CodeLoginForm = () => {
  const validation = useFormValidation(codeLoginSchema);
  return (
    <form
      {...validation.formProps}
      className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-gray-900">認証コードでログイン</h2>
        <p className="text-sm text-gray-500">登録済みのメールアドレスに確認コードを送信します</p>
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

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        認証コードを送る
      </button>
      {validation.feedback}
    </form>
  );
};
