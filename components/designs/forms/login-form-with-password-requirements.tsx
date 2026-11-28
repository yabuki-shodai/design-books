"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";
import { loginWithPasswordRequirementsSchema } from "@/utils/validation-schemers/form-schemas";
import { PasswordRequirements } from "./password-requirements";
import { useFormValidation } from "./use-form-validation";

export function LoginFormWithPasswordRequirements() {
  const id = useId();
  const requirementsId = `${id}-requirements`;
  const [value, setValue] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const validation = useFormValidation(loginWithPasswordRequirementsSchema);

  return (
    <form
      {...validation.formProps}
      className="w-full max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-5"
    >
      <div>
        <h2 className="text-lg font-semibold text-gray-900">ログイン</h2>
        <p className="mt-1 text-sm text-gray-500">メールアドレスとパスワードを入力してください。</p>
      </div>

      <div>
        <label htmlFor={validation.field("email").id} className="text-sm font-medium text-gray-700">
          メールアドレス
        </label>
        <input
          {...validation.field("email")}
          type="email"
          autoComplete="username"
          required
          placeholder="example@example.com"
          className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 aria-invalid:border-red-500"
        />
        {validation.error("email")}
      </div>

      <div>
        <label
          htmlFor={validation.field("password").id}
          className="text-sm font-medium text-gray-700"
        >
          パスワード
        </label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-gray-300 px-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
          <input
            {...validation.field("password", requirementsId)}
            type={isVisible ? "text" : "password"}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
            }}
            autoComplete="current-password"
            autoCapitalize="none"
            spellCheck={false}
            required
            placeholder="パスワードを入力"
            className="h-11 min-w-0 flex-1 rounded bg-transparent text-sm text-gray-900 outline-none aria-invalid:ring-2 aria-invalid:ring-red-500"
          />
          <button
            type="button"
            onClick={() => setIsVisible((current) => !current)}
            aria-label={isVisible ? "パスワードを隠す" : "パスワードを表示"}
            aria-controls={validation.field("password").id}
            className="rounded p-1 text-gray-500 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            {isVisible ? (
              <EyeOff aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Eye aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
        {validation.error("password")}
        <PasswordRequirements id={requirementsId} value={value} />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
      >
        ログイン
      </button>
      {validation.feedback}
    </form>
  );
}
