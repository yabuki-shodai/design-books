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
import { CircleCheck, Upload, File, X } from "lucide-react";
import Link from "next/link";

/**
 * 経費申請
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

const date = text("日付").refine((v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00`);
  return (
    !Number.isNaN(d.getTime()) &&
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` ===
      v
  );
}, "有効な日付を入力してください。");

const selection = (values: readonly string[]) =>
  z
    .string({ error: "選択肢から選んでください。" })
    .refine((v) => values.includes(v), "選択肢から選んでください。");

const amount = z.coerce
  .number({ error: "金額を入力してください。" })
  .min(1, "金額は1円以上で入力してください。")
  .max(100000000, "金額は1億円以下で入力してください。");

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

function DateInput(props: TextInputProps) {
  return <TextInput {...props} type="date" />;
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

type CurrencyInputProps = Omit<TextInputProps, "value" | "defaultValue" | "onChange"> & {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
};

function CurrencyInput({
  value,
  defaultValue = null,
  onChange,
  onFocus,
  onBlur,
  name,
  ...props
}: CurrencyInputProps) {
  const [amount, setAmount] = useControllable(value, defaultValue, onChange);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);
  function commit(raw: string) {
    const valid = raw === "" || (/^-?\d+(\.\d*)?$/.test(raw) && Number.isFinite(Number(raw)));
    setInvalid(!valid);
    setAmount(valid && raw !== "" ? Number(raw) : null);
  }
  return (
    <>
      <TextInput
        {...props}
        data-field-name={name}
        inputMode="decimal"
        prefix="¥"
        value={editing || invalid ? draft : amount === null ? "" : amount.toLocaleString("ja-JP")}
        error={invalid ? "金額は半角数字で入力してください。" : props.error}
        onFocus={(event) => {
          setDraft(amount === null ? "" : String(amount));
          setEditing(true);
          onFocus?.(event);
        }}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(next);
          if (!(event.nativeEvent as InputEvent).isComposing) commit(next);
        }}
        onCompositionEnd={(event) => {
          commit(event.currentTarget.value);
          props.onCompositionEnd?.(event);
        }}
        onBlur={(event) => {
          commit(event.target.value);
          setEditing(false);
          onBlur?.(event);
        }}
      />
      <input type="hidden" name={name} value={amount ?? ""} disabled={props.disabled} />
    </>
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

type FileUploadProps = FieldProps & {
  name?: string;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  onFileSelect?: (files: File[]) => void;
  onFileRemove?: (file: File) => void;
  progress?: number;
  variant?: "basic" | "dropzone" | "image" | "avatar" | "attachment";
};

function formatFileSize(size: number) {
  return size < 1024 * 1024
    ? `${Math.ceil(size / 1024)} KB`
    : `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function validateFile(file: File, accept: string, maxSize: number) {
  if (file.size > maxSize)
    return `${file.name}は${formatFileSize(maxSize)}以下のファイルを選択してください。`;
  const types = accept
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean);
  if (
    types.length &&
    !types.some((type) =>
      type.startsWith(".")
        ? file.name.toLowerCase().endsWith(type)
        : type.endsWith("/*")
          ? file.type.startsWith(type.slice(0, -1))
          : file.type === type,
    )
  )
    return `${file.name}は対応していない形式です（${accept}）。`;
  return "";
}

function LocalImage({ file, avatar }: { file: File; avatar: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const next = URL.createObjectURL(file);
    if (image.current) image.current.src = next;
    return () => URL.revokeObjectURL(next);
  }, [file]);
  // Local object URLs cannot be optimized by Next Image.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={image}
      alt={`${file.name}のプレビュー`}
      className={
        avatar ? "size-20 rounded-full object-cover" : "max-h-40 max-w-full rounded object-contain"
      }
    />
  );
}

function FileUpload({
  label = "ファイル",
  description,
  error,
  required,
  className,
  accept = "",
  maxSize = 5 * 1024 * 1024,
  maxFiles,
  multiple = false,
  disabled,
  readOnly,
  onFileSelect,
  onFileRemove,
  progress,
  variant = "basic",
  ...props
}: FileUploadProps) {
  const field = useField({ ...props, description, error });
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const limit = multiple ? (maxFiles ?? 5) : 1;
  const locked = disabled || readOnly;
  function select(incoming: File[]) {
    if (locked) return;
    const next = multiple ? [...files] : [];
    for (const file of incoming) {
      const issue = validateFile(file, accept, maxSize);
      if (issue) {
        setMessage(issue);
        return;
      }
      if (
        !next.some(
          (item) =>
            item.name === file.name &&
            item.size === file.size &&
            item.lastModified === file.lastModified,
        )
      )
        next.push(file);
    }
    if (next.length > limit) {
      setMessage(`ファイルは${limit}件まで選択できます。`);
      return;
    }
    setMessage("");
    setFiles(next);
    onFileSelect?.(next);
  }
  function remove(file: File) {
    const next = files.filter((item) => item !== file);
    setFiles(next);
    setMessage("");
    onFileSelect?.(next);
    onFileRemove?.(file);
    if (input.current) input.current.value = "";
  }
  return (
    <Field {...{ label, description, required, className }} error={error || message} id={field.id}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!locked) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          select(Array.from(e.dataTransfer.files));
        }}
        className={
          variant === "basic" || variant === "attachment"
            ? "space-y-3"
            : `rounded-lg border-2 border-dashed p-5 text-center ${dragging ? "border-blue-700 bg-blue-50" : "border-neutral-300 bg-neutral-50"}`
        }
      >
        {variant !== "basic" && variant !== "attachment" && (
          <Upload aria-hidden="true" size={24} className="mx-auto mb-3 text-neutral-500" />
        )}
        <input
          {...props}
          {...field}
          aria-invalid={!!(error || message)}
          aria-describedby={[
            description && `${field.id}-description`,
            (error || message) && `${field.id}-error`,
            `${field.id}-limits`,
          ]
            .filter(Boolean)
            .join(" ")}
          type="file"
          ref={input}
          accept={accept || undefined}
          multiple={multiple}
          disabled={locked}
          required={required && !files.length}
          className="block min-h-11 w-full min-w-0 text-sm text-neutral-600 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border file:border-neutral-300 file:bg-white file:px-3 file:text-sm file:text-neutral-900 hover:file:bg-neutral-100 focus-visible:outline-2 disabled:opacity-50"
          onChange={(e) => {
            select(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        {variant !== "basic" && variant !== "attachment" && (
          <p className="mt-3 text-xs text-neutral-600">
            ここにドラッグ＆ドロップ、またはファイルを選択
          </p>
        )}
      </div>
      <p id={`${field.id}-limits`} className="text-xs leading-5 text-neutral-600">
        {accept || "すべての形式"}・1件{formatFileSize(maxSize)}まで・最大{limit}件
      </p>
      <ul className="space-y-2">
        {files.map((file) => (
          <li
            key={`${file.name}-${file.size}-${file.lastModified}`}
            className="flex min-w-0 items-center gap-3 rounded-md border border-neutral-200 p-3"
          >
            {file.type.startsWith("image/") && (variant === "image" || variant === "avatar") ? (
              <LocalImage file={file} avatar={variant === "avatar"} />
            ) : (
              <File size={20} aria-hidden="true" className="shrink-0 text-neutral-500" />
            )}
            <div className="min-w-0 flex-1">
              <p className="break-all text-sm">{file.name}</p>
              <p className="mt-1 break-all text-xs text-neutral-500">
                {formatFileSize(file.size)}・{file.type || file.name.split(".").pop() || "形式不明"}
              </p>
            </div>
            <button
              type="button"
              aria-label={`${file.name}を削除`}
              disabled={locked}
              className="rounded p-3 hover:bg-neutral-100 focus-visible:outline-2 disabled:opacity-50"
              onClick={() => remove(file)}
            >
              <X size={16} />
            </button>
          </li>
        ))}
      </ul>
      {progress !== undefined && (
        <div className="space-y-1">
          <progress
            aria-label="模擬アップロードの進捗"
            value={Math.max(0, Math.min(100, progress))}
            max={100}
            className="h-2 w-full accent-blue-700"
          />
          <p role="status" className="text-xs text-neutral-600">
            ローカル模擬処理：{Math.round(progress)}%
          </p>
        </div>
      )}
    </Field>
  );
}

function AttachmentInput(props: FileUploadProps) {
  return (
    <FileUpload
      label="添付ファイル"
      accept=".pdf,.txt,.png,.jpg,.jpeg"
      {...props}
      multiple
      variant="attachment"
    />
  );
}

function ExpenseForm(props: LocalFormProps = {}) {
  const [files, setFiles] = useState<File[]>([]);
  const schema = z
    .object({
      expenseDate: date,
      category: selection(["travel", "supplies", "meeting"]),
      amount,
      payee: text("支払先"),
      purpose: text("利用目的", 1000),
    })
    .superRefine((_, ctx) => {
      if (!files.length)
        ctx.addIssue({
          code: "custom",
          path: ["receipt"],
          message: "テスト用の領収書を選択してください。",
        });
    });
  const form = useLocalForm(schema, props, true);
  return (
    <FormFrame
      {...props}
      form={form}
      title="経費の申請"
      variant="sections"
      submitLabel="申請内容を確認"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <DateInput {...form.field("expenseDate")} label="利用日" required />
        <SelectInput
          {...form.field("category")}
          label="経費区分"
          required
          options={[
            { value: "travel", label: "交通費" },
            { value: "supplies", label: "消耗品費" },
            { value: "meeting", label: "会議費" },
          ]}
        />
        <CurrencyInput name="amount" label="金額（税込）" required error={form.errors.amount} />
        <TextInput {...form.field("payee")} label="支払先" required />
      </div>
      <Textarea {...form.field("purpose")} label="利用目的" required />
      <AttachmentInput
        name="receipt"
        label="領収書（テスト用）"
        accept=".pdf,.png,.jpg,.jpeg"
        required
        maxFiles={3}
        onFileSelect={setFiles}
        error={form.errors.receipt}
      />
    </FormFrame>
  );
}

function ExpenseFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ExpenseForm />
    </div>
  );
}

export { ExpenseForm };
export { ExpenseFormPreview as Example };
