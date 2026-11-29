"use client";

import { useId, useState, useRef, type FormEvent, type MouseEvent } from "react";
import { z } from "zod";
import { EyeOff, Eye, CircleCheck, Circle } from "lucide-react";

/**
 * 条件表示付きログインフォーム
 * React・TypeScript・Tailwind CSS を使用。追加の依存: zod, lucide-react。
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

const codeLoginSchema = z.object({ email: emailSchema });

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

const loginWithPasswordRequirementsSchema = codeLoginSchema.extend({
  password: passwordSchema,
});

type PasswordRequirementsProps = {
  id: string;
  value: string;
};

function PasswordRequirements({ id, value }: PasswordRequirementsProps) {
  const result = passwordSchema.safeParse(value);
  const errors = result.success ? [] : result.error.issues.map(({ message }) => message);
  return (
    <ul id={id} aria-label="パスワードの条件" className="mt-2 flex flex-col gap-1 text-sm">
      {Object.entries(passwordRequirements).map(([key, { label, message }]) => {
        const satisfied = value.length > 0 && !errors.includes(message);
        const Icon = satisfied ? CircleCheck : Circle;
        return (
          <li
            key={key}
            className={`flex items-start gap-2 ${satisfied ? "text-emerald-700" : "text-gray-500"}`}
          >
            <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <span className="sr-only">
                {satisfied ? "満たしています：" : "満たしていません："}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function LoginFormWithPasswordRequirements({
  onSubmit,
  onDraftSave,
}: {
  onSubmit?: FormSubmit;
  onDraftSave?: FormSubmit;
} = {}) {
  const id = useId();
  const requirementsId = `${id}-requirements`;
  const [value, setValue] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const validation = useFormValidation(
    loginWithPasswordRequirementsSchema,
    undefined,
    onSubmit,
    onDraftSave,
  );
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

export { LoginFormWithPasswordRequirements };
export { LoginFormWithPasswordRequirements as Example };
