"use client";

import {
  useState,
  useId,
  useRef,
  useEffect,
  type FormEvent,
  type ReactNode,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { z } from "zod";
import { CircleCheck, EyeOff, Eye } from "lucide-react";
import Link from "next/link";

/**
 * 購入手続き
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

const email = text("メールアドレス", 254).email("メールアドレスの形式を確認してください。");

const postal = text("郵便番号").regex(/^\d{3}-?\d{4}$/, "郵便番号は7桁で入力してください。");

const optionalText = z
  .string()
  .refine((value) => graphemeCount(value) <= 2000, "2000文字以内で入力してください。")
  .optional();

const addressShape = {
  postalCode: postal,
  prefecture: text("都道府県"),
  city: text("市区町村"),
  street: text("番地"),
  building: optionalText,
};

const paymentShape = {
  cardNumber: text("テスト用カード番号").refine(
    (v) => v.replace(/[ -]/g, "") === "4242424242424242",
    "テスト用の番号4242 4242 4242 4242を入力してください。",
  ),
  expiry: text("有効期限").regex(
    /^(0[1-9]|1[0-2])\/[0-9]{2}$/,
    "有効期限は月/年の形式で入力してください（例：12/39）。",
  ),
  cvc: z.string().regex(/^\d{3,4}$/, "セキュリティコードは3〜4桁の数字で入力してください。"),
  cardName: text("カード名義").regex(/^[A-Za-z ]+$/, "カード名義は半角英字で入力してください。"),
};

const selection = (values: readonly string[]) =>
  z
    .string({ error: "選択肢から選んでください。" })
    .refine((v) => values.includes(v), "選択肢から選んでください。");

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

function PostalCodeInput(props: TextInputProps) {
  return (
    <TextInput
      autoComplete="postal-code"
      placeholder="100-0001"
      pattern="[0-9]{3}-?[0-9]{4}"
      maxLength={8}
      {...props}
      type="text"
      inputMode="numeric"
    />
  );
}

type Option = {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  children?: Option[];
};

type SelectionProps<T = string> = FieldProps & {
  name?: string;
  options: readonly Option[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  clearable?: boolean;
  emptyMessage?: string;
  maxSelections?: number;
};

function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [internal, setInternal] = useState(defaultValue);
  return [
    value === undefined ? internal : value,
    (next: T) => {
      if (value === undefined) setInternal(next);
      onChange?.(next);
    },
  ] as const;
}

function SelectInput({
  options,
  value,
  defaultValue = "",
  onChange,
  label,
  description,
  error,
  required,
  className,
  placeholder = "選択してください",
  readOnly,
  ...props
}: SelectionProps) {
  const field = useField({ ...props, description, error });
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <select
        {...field}
        name={props.name}
        disabled={props.disabled}
        required={required}
        aria-disabled={readOnly || undefined}
        onFocus={props.onFocus}
        onBlur={props.onBlur}
        value={selected}
        onChange={(e) => {
          if (!readOnly) setSelected(e.target.value);
        }}
        className={controlClass}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

const prefectures =
  "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県"
    .split(" ")
    .map((label) => ({ value: label, label }));

function AddressFields({ form }: { form: LocalFormState }) {
  return (
    <fieldset className="min-w-0 space-y-5">
      <legend className="mb-4 font-medium">住所</legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <PostalCodeInput {...form.field("postalCode")} label="郵便番号" required />
        <SelectInput
          {...form.field("prefecture")}
          label="都道府県"
          required
          options={prefectures}
        />
      </div>
      <TextInput
        {...form.field("city")}
        label="市区町村"
        autoComplete="address-level2"
        placeholder="千代田区"
        required
      />
      <TextInput
        {...form.field("street")}
        label="番地"
        autoComplete="address-line1"
        placeholder="丸の内1-1-1"
        required
      />
      <TextInput
        {...form.field("building")}
        label="建物名・部屋番号（任意）"
        autoComplete="address-line2"
        placeholder="サンプルビル 301"
      />
    </fieldset>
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

function PaymentFields({ form }: { form: LocalFormState }) {
  return (
    <fieldset className="space-y-5">
      <legend className="mb-4 font-medium">テスト用の支払い情報</legend>
      <p className="border-l-2 border-amber-500 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
        テスト情報のみ入力してください。カード番号：4242 4242 4242
        4242、有効期限：12/39、コード：123、名義：TEST USER。決済・保存・送信は行いません。
      </p>
      <TextInput
        {...form.field("cardNumber")}
        label="テスト用カード番号"
        inputMode="numeric"
        autoComplete="off"
        placeholder="4242 4242 4242 4242"
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          {...form.field("expiry")}
          label="有効期限（月/年）"
          inputMode="numeric"
          autoComplete="off"
          placeholder="12/39"
          required
        />
        <PasswordField
          {...form.field("cvc")}
          label="セキュリティコード"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          required
        />
      </div>
      <TextInput
        {...form.field("cardName")}
        label="カード名義"
        autoComplete="off"
        placeholder="TEST USER"
        required
      />
    </fieldset>
  );
}

function RadioGroup({
  id: suppliedId,
  label,
  description,
  error,
  required,
  options,
  value,
  defaultValue = "",
  onChange,
  disabled,
  readOnly,
  className = "",
  name,
  variant = "list",
}: SelectionProps & {
  variant?: "list" | "card" | "segmented";
}) {
  const generated = useId();
  const id = suppliedId ?? generated;
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  return (
    <fieldset
      disabled={disabled}
      className={`min-w-0 space-y-3 ${className}`}
      aria-describedby={
        [description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(" ") ||
        undefined
      }
      aria-invalid={!!error}
    >
      <legend className="text-sm font-medium">
        {label}
        {required && <span className="ml-2 text-xs text-red-700">必須</span>}
      </legend>
      {description && (
        <p id={`${id}-description`} className="text-xs text-neutral-600">
          {description}
        </p>
      )}
      <div
        className={
          variant === "segmented"
            ? "flex flex-wrap gap-1 rounded-md bg-neutral-100 p-1"
            : variant === "card"
              ? "grid gap-3 sm:grid-cols-2"
              : "space-y-3"
        }
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={`relative flex min-h-11 cursor-pointer items-center gap-3 text-sm has-focus-visible:outline-2 has-focus-visible:outline-blue-700 ${variant === "card" ? "rounded-lg border p-4" : variant === "segmented" ? "flex-1 rounded px-3 py-2" : ""} ${selected === option.value && variant !== "list" ? "border-blue-700 bg-blue-50 text-blue-950" : "border-neutral-300"} ${option.disabled || disabled ? "cursor-not-allowed opacity-50" : ""}`}
          >
            <input
              type="radio"
              name={name ?? id}
              value={option.value}
              checked={selected === option.value}
              required={required}
              disabled={option.disabled}
              aria-disabled={readOnly || undefined}
              onChange={() => {
                if (!readOnly) setSelected(option.value);
              }}
              className="size-4 shrink-0 accent-blue-700"
            />
            <span>
              <span className="block font-medium">{option.label}</span>
              {option.description && (
                <span className="mt-1 block text-xs leading-5 text-neutral-600">
                  {option.description}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}

type TextareaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

function Textarea({ label, description, error, className, required, ...props }: TextareaProps) {
  const field = useField({ ...props, description, error });
  return (
    <Field {...{ label, description, error, className, required }} id={field.id}>
      <textarea
        rows={4}
        {...props}
        {...field}
        required={required}
        className={`${controlClass} resize-y`}
      />
    </Field>
  );
}

function CheckoutForm(props: LocalFormProps = {}) {
  const [billing, setBilling] = useState("same");
  const schema = z
    .object({
      name: text("受取人名"),
      email,
      ...addressShape,
      ...paymentShape,
      billing: selection(["same", "different"]),
      billingAddress: optionalText,
    })
    .superRefine((v, ctx) => {
      if (v.billing === "different" && !v.billingAddress?.trim())
        ctx.addIssue({
          code: "custom",
          path: ["billingAddress"],
          message: "請求先住所を入力してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="購入手続き"
      variant="sections"
      submitLabel="注文内容を確認"
    >
      <section className="border-y border-neutral-200 py-4">
        <h3 className="font-medium">ご注文内容</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt>デスクノート × 1</dt>
            <dd>2,400円</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>送料</dt>
            <dd>500円</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-neutral-200 pt-2 font-semibold">
            <dt>合計（税込）</dt>
            <dd>2,900円</dd>
          </div>
        </dl>
      </section>
      <TextInput {...form.field("name")} label="受取人名" required />
      <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
      <AddressFields form={form} />
      <PaymentFields form={form} />
      <RadioGroup
        {...form.field("billing")}
        label="請求先"
        value={billing}
        onChange={setBilling}
        options={[
          { value: "same", label: "配送先と同じ" },
          { value: "different", label: "別の住所" },
        ]}
      />
      {billing === "different" && (
        <Textarea {...form.field("billingAddress")} label="請求先住所" required />
      )}
    </FormFrame>
  );
}

function CheckoutFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <CheckoutForm />
    </div>
  );
}

export { CheckoutForm };
export { CheckoutFormPreview as Example };
