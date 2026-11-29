"use client";

import {
  useState,
  useId,
  useRef,
  useEffect,
  type FormEvent,
  type ReactNode,
  type InputHTMLAttributes,
} from "react";
import { z } from "zod";
import { CircleCheck, EyeOff, Eye, Circle } from "lucide-react";
import Link from "next/link";

/**
 * パスワード変更
 * React・TypeScript・Tailwind CSS を使用。追加の依存: zod, lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FormValues = Record<string, unknown>;

type LocalFormProps = {
  initialValues?: Record<string, string>;
  onSubmit?: (values: FormValues) => void | Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
};

function readForm(form: HTMLFormElement): FormValues {
  const data = new FormData(form);
  const result: FormValues = {};
  for (const key of new Set(data.keys())) {
    const values = data.getAll(key);
    result[key] = values.length > 1 ? values : values[0];
  }
  return result;
}

function useLocalForm(schema: z.ZodType, props: LocalFormProps = {}, confirmation = false) {
  const id = useId();
  const ref = useRef<HTMLFormElement>(null);
  const locked = useRef(false);
  const mounted = useRef(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"input" | "review" | "loading" | "complete">("input");
  const [failure, setFailure] = useState("");
  const snapshot = useRef<FormValues>({});
  const [summary, setSummary] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);
  const touched = useRef(new Set<string>());
  const submitted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  function validate(form: HTMLFormElement, focus = false) {
    const result = schema.safeParse(readForm(form));
    const next: Record<string, string> = {};
    if (!result.success)
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (focus || submitted.current || touched.current.has(key)) next[key] ??= issue.message;
      }
    setErrors(next);
    if (focus && Object.keys(next).length) {
      requestAnimationFrame(() => {
        if (!mounted.current) return;
        const first = Array.from(form.elements).find(
          (el) =>
            el instanceof HTMLElement &&
            el.getClientRects().length &&
            next[el.getAttribute("data-field-name") ?? el.getAttribute("name") ?? ""],
        );
        if (first instanceof HTMLElement) first.focus();
        else
          form
            .querySelector<HTMLElement>(
              '[aria-invalid="true"] input,input[aria-invalid="true"],select[aria-invalid="true"],textarea[aria-invalid="true"]',
            )
            ?.focus();
      });
    }
    return result;
  }
  async function finish() {
    if (locked.current || props.loading) return;
    locked.current = true;
    setFailure("");
    setPhase("loading");
    try {
      if (props.onSubmit) await props.onSubmit(snapshot.current);
      if (mounted.current) setPhase("complete");
    } catch {
      if (mounted.current) {
        setFailure("処理に失敗しました。入力内容は保持されています。もう一度お試しください。");
        setPhase("input");
      }
    } finally {
      locked.current = false;
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current || props.loading) return;
    submitted.current = true;
    const result = validate(event.currentTarget, true);
    touched.current = new Set(Object.keys(readForm(event.currentTarget)));
    if (!result.success) return;
    snapshot.current = result.data as FormValues;
    const entries = Array.from(event.currentTarget.elements)
      .filter(
        (el): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement,
      )
      .filter(
        (el) =>
          !el.disabled &&
          el.name &&
          el.type !== "hidden" &&
          el.type !== "file" &&
          !(
            el instanceof HTMLInputElement &&
            ["radio", "checkbox"].includes(el.type) &&
            !el.checked
          ),
      );
    setSummary(
      entries.map((el) => ({
        label: el.labels?.[0]?.textContent?.replace("必須", "").trim() || el.name,
        value: /password|card|cvc|security|otp/i.test(el.name)
          ? "入力済み（非表示）"
          : el instanceof HTMLSelectElement
            ? (el.selectedOptions[0]?.textContent ?? "")
            : el.value || "未入力",
      })),
    );
    if (confirmation) setPhase("review");
    else void finish();
  }
  return {
    id,
    ref,
    phase,
    errors,
    failure,
    summary,
    connected: !!props.onSubmit,
    pending: phase === "loading" || !!props.loading,
    revalidate: () => {
      if (ref.current) validate(ref.current);
    },
    finish,
    edit: () => setPhase("input"),
    restart: () => {
      setPhase("input");
      setFailure("");
    },
    field(name: string) {
      return {
        name,
        id: `${id}-${name}`,
        error: errors[name],
        defaultValue: props.initialValues?.[name],
      };
    },
    formProps: {
      ref,
      noValidate: true,
      onSubmit: submit,
      onBlur: (event: FormEvent<HTMLFormElement>) => {
        const target = event.target;
        if (
          (target instanceof HTMLInputElement ||
            target instanceof HTMLSelectElement ||
            target instanceof HTMLTextAreaElement) &&
          (target.name || target.dataset.fieldName)
        ) {
          const name = target.dataset.fieldName ?? target.name;
          touched.current.add(name);
          const result = schema.safeParse(readForm(event.currentTarget));
          const issue = result.success
            ? undefined
            : result.error.issues.find((i) => i.path[0] === name);
          setErrors((current) => ({ ...current, [name]: issue?.message ?? "" }));
        }
      },
      onChange: (event: FormEvent<HTMLFormElement>) => {
        setFailure("");
        const currentForm = event.currentTarget;
        if (Object.values(errors).some(Boolean))
          requestAnimationFrame(() => {
            if (mounted.current) validate(currentForm);
          });
      },
    },
  };
}

const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });

function graphemeCount(text: string) {
  return Array.from(segmenter.segment(text)).length;
}

const text = (label: string, max = 200) =>
  z
    .string({ error: `${label}を入力してください。` })
    .trim()
    .min(1, `${label}を入力してください。`)
    .refine((value) => graphemeCount(value) <= max, `${label}は${max}文字以内で入力してください。`);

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

const passwordShape = { password: passwordSchema, confirmation: text("確認用パスワード") };

const passwordMatch = (data: { password: string; confirmation: string }) =>
  data.password === data.confirmation;

const matchError = { path: ["confirmation"], message: "パスワードが一致しません。" };

const schema = z
  .object({ currentPassword: text("現在のパスワード"), ...passwordShape })
  .refine(passwordMatch, matchError)
  .refine((v) => v.currentPassword !== v.password, {
    path: ["password"],
    message: "現在のパスワードと異なるものを入力してください。",
  });

type LocalFormState = ReturnType<typeof useLocalForm>;

function SuccessState({
  title = "登録が完了しました",
  message = "入力いただいた内容を受け付けました。",
  action,
  className = "",
}: {
  title?: ReactNode;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) {
  return (
    <section
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-neutral-200 p-6 text-center sm:p-10 ${className}`}
    >
      <span className="mb-4 rounded-full p-3 text-emerald-700 bg-emerald-50">
        <CircleCheck aria-hidden="true" className="size-6" />
      </span>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-2 max-w-md text-sm leading-6 text-neutral-500">{message}</div>
      <div className="mt-5">
        {action === undefined ? (
          <Link
            href="/categories/feedback"
            className="inline-flex rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            一覧に戻る
          </Link>
        ) : (
          action
        )}
      </div>
    </section>
  );
}

const secondaryClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:opacity-50";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

function FormFrame({
  form,
  title,
  children,
  description,
  className = "",
  variant = "plain",
  submitLabel = "入力内容を確認",
  cancelLabel = "キャンセル",
  onCancel,
  footer,
  hideSubmit = false,
  onReviewEdit,
}: LocalFormProps & {
  form: LocalFormState;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: "plain" | "panel" | "sections";
  footer?: ReactNode;
  hideSubmit?: boolean;
  onReviewEdit?: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (form.phase !== "input") heading.current?.focus();
  }, [form.phase]);
  return (
    <section
      className={`mx-auto w-full max-w-2xl text-neutral-900 ${variant === "panel" ? "rounded-lg border border-neutral-200 bg-white p-5 sm:p-7" : variant === "sections" ? "border-t-4 border-neutral-900 bg-white py-6" : "bg-white"} ${className}`}
    >
      <header className="mb-6 space-y-2">
        <h2 ref={heading} tabIndex={-1} className="text-xl font-semibold outline-none">
          {form.phase === "review" ? "入力内容の確認" : title}
        </h2>
        {description && <p className="text-sm leading-6 text-neutral-600">{description}</p>}
      </header>
      {form.phase === "complete" && (
        <SuccessState
          title={form.connected ? "処理が完了しました" : "入力内容を確認しました"}
          message={
            form.connected
              ? "入力いただいた内容を受け付けました。"
              : "外部への送信・保存は行っていません。"
          }
          action={
            <button type="button" className={secondaryClass} onClick={form.restart}>
              入力に戻る
            </button>
          }
        />
      )}
      <form
        {...form.formProps}
        hidden={form.phase === "complete"}
        className="space-y-6"
        aria-busy={form.pending}
      >
        <fieldset
          disabled={form.pending}
          hidden={form.phase === "review"}
          className="min-w-0 space-y-6"
        >
          {children}
        </fieldset>
        {form.phase === "review" && (
          <>
            <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
              {form.summary.map((entry, index) => (
                <div key={index} className="grid gap-2 py-4 text-sm sm:grid-cols-[10rem_1fr]">
                  <dt className="font-medium text-neutral-600">{entry.label}</dt>
                  <dd className="break-words whitespace-pre-wrap">{entry.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className={secondaryClass}
                onClick={() => {
                  form.edit();
                  onReviewEdit?.();
                  requestAnimationFrame(
                    () =>
                      form.ref.current &&
                      Array.from(
                        form.ref.current.querySelectorAll<HTMLElement>(
                          "input:not([type=hidden]),select,textarea",
                        ),
                      )
                        .find((el) => el.getClientRects().length)
                        ?.focus(),
                  );
                }}
              >
                修正する
              </button>
              <button
                type="button"
                disabled={form.pending}
                className={buttonClass}
                onClick={() => void form.finish()}
              >
                {form.connected ? "送信する" : "確認を完了"}
              </button>
            </div>
          </>
        )}
        {form.phase !== "review" && !hideSubmit && (
          <div className="flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-5">
            <button type="submit" disabled={form.pending} className={buttonClass}>
              {form.pending ? "処理中…" : submitLabel}
            </button>
            {onCancel && (
              <button
                type="button"
                disabled={form.pending}
                className={secondaryClass}
                onClick={onCancel}
              >
                {cancelLabel}
              </button>
            )}
            {footer}
          </div>
        )}
        <div role="status" aria-atomic="true" className="text-sm text-red-700">
          {form.failure ||
            (Object.values(form.errors).some(Boolean) ? "入力内容を確認してください。" : "")}
        </div>
      </form>
    </section>
  );
}

type FieldProps = {
  id?: string;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

type TextInputProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> & {
    size?: "sm" | "md" | "lg";
    variant?: "bordered" | "underline" | "filled";
    prefix?: ReactNode;
    suffix?: ReactNode;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  };

function useField(
  props: FieldProps & {
    "aria-describedby"?: string;
  },
) {
  const generated = useId();
  const id = props.id ?? generated;
  return {
    id,
    "aria-invalid": !!props.error,
    "aria-describedby":
      [
        props["aria-describedby"],
        props.description && `${id}-description`,
        props.error && `${id}-error`,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  };
}

function Field({
  id,
  label,
  description,
  error,
  required,
  className = "",
  children,
}: FieldProps & {
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
          {required && <span className="ml-2 text-xs font-normal text-red-700">必須</span>}
        </label>
      )}
      {description && (
        <p id={`${id}-description`} className="text-xs leading-5 text-neutral-600">
          {description}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const controlClass =
  "block min-h-11 w-full min-w-0 rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none transition-colors hover:border-neutral-400 focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-100 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 read-only:bg-neutral-50 aria-invalid:border-red-600 motion-reduce:transition-none";

function TextInput({
  label,
  description,
  error,
  required,
  className,
  prefix,
  suffix,
  leadingIcon,
  trailingIcon,
  variant = "bordered",
  size = "md",
  ...props
}: TextInputProps) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <div className="relative flex items-center gap-2">
        {(prefix || leadingIcon) && (
          <span className="pointer-events-none absolute left-3 flex items-center gap-1 text-sm text-neutral-500">
            {leadingIcon}
            {prefix}
          </span>
        )}
        <input
          {...props}
          {...field}
          required={required}
          className={`${controlClass} ${variant === "underline" ? "rounded-none border-0 border-b bg-transparent" : variant === "filled" ? "border-transparent bg-neutral-100" : ""} ${size === "sm" ? "py-2" : size === "lg" ? "min-h-13 py-3" : ""} ${prefix || leadingIcon ? "pl-10" : ""} ${suffix || trailingIcon ? "pr-12" : ""}`}
        />
        {(suffix || trailingIcon) && (
          <span className="absolute right-3 flex items-center text-sm text-neutral-500">
            {suffix}
            {trailingIcon}
          </span>
        )}
      </div>
    </Field>
  );
}

function PasswordField(props: TextInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextInput
      autoComplete="new-password"
      {...props}
      type={visible ? "text" : "password"}
      trailingIcon={
        <button
          type="button"
          disabled={props.disabled}
          aria-label={visible ? "パスワードを隠す" : "パスワードを表示"}
          aria-pressed={visible}
          className="rounded p-2 focus-visible:outline-2"
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  );
}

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

function ChangePasswordForm(props: LocalFormProps = {}) {
  const [password, setPassword] = useState(props.initialValues?.password ?? "");
  const form = useLocalForm(schema, props);
  return (
    <FormFrame
      {...props}
      form={form}
      title="パスワードの変更"
      description="テスト用のパスワードを使用してください。認証処理は行いません。"
      submitLabel="デモで変更"
    >
      <PasswordField
        {...form.field("currentPassword")}
        label="現在のパスワード"
        autoComplete="current-password"
        required
      />
      <div className="space-y-4 border-t border-neutral-200 pt-5">
        <PasswordField
          {...form.field("password")}
          value={password}
          defaultValue={undefined}
          onChange={(e) => setPassword(e.target.value)}
          label="新しいパスワード"
          required
        />
        <PasswordRequirements id={`${form.id}-requirements`} value={password} />
        <PasswordField {...form.field("confirmation")} label="新しいパスワード（確認）" required />
      </div>
    </FormFrame>
  );
}

function ChangePasswordFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ChangePasswordForm />
    </div>
  );
}

export { ChangePasswordForm };
export { ChangePasswordFormPreview as Example };
