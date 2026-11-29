"use client";

import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ClipboardEvent,
  useEffect,
  type FormEvent,
} from "react";
import { X, CircleCheck } from "lucide-react";
import { z } from "zod";
import Link from "next/link";

/**
 * タグ入力
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, zod, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const SEPARATORS = /[,，\s]+/;

function mergeTagValues(values: string[], inputValue: string): string[] {
  return [
    ...new Set(
      [...values, ...inputValue.split(SEPARATORS)].map((value) => value.trim()).filter(Boolean),
    ),
  ];
}

type TagInputProps = Pick<
  ComponentPropsWithoutRef<"input">,
  | "id"
  | "name"
  | "placeholder"
  | "disabled"
  | "aria-label"
  | "aria-describedby"
  | "onBlur"
  | "onFocus"
  | "readOnly"
  | "required"
> & {
  label: ReactNode;
  values: string[];
  inputValue: string;
  onValuesChange: (values: string[]) => void;
  onInputValueChange: (value: string) => void;
  className?: string;
  description?: string;
  error?: string;
  maxSelections?: number;
};

function TagInput({
  label,
  values,
  inputValue,
  onValuesChange,
  onInputValueChange,
  className = "",
  disabled,
  readOnly,
  required,
  description,
  error,
  maxSelections = Infinity,
  ...inputProps
}: TagInputProps) {
  const generatedId = useId();
  const id = inputProps.id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const isComposing = useRef(false);
  const [message, setMessage] = useState("");
  const locked = disabled || readOnly;
  const addTags = (value: string) => {
    if (locked) return;
    const next = mergeTagValues(values, value);
    if (next.length > maxSelections) {
      setMessage(`タグは${maxSelections}件まで追加できます。`);
      return;
    }
    onValuesChange(next);
    onInputValueChange("");
    setMessage("");
  };
  const removeTag = (value: string) => {
    if (locked) return;
    onValuesChange(values.filter((tag) => tag !== value));
    setMessage("");
    inputRef.current?.focus();
  };
  const clearAll = () => {
    if (locked) return;
    onValuesChange([]);
    onInputValueChange("");
    setMessage("");
    inputRef.current?.focus();
  };
  const handleInput = (value: string) => {
    if (locked) return;
    if (!isComposing.current && SEPARATORS.test(value)) {
      addTags(value);
      return;
    }
    onInputValueChange(value);
    setMessage("");
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (locked || isComposing.current || event.nativeEvent.isComposing) return;
    switch (event.key) {
      case "Enter":
        event.preventDefault();
        addTags(inputValue);
        break;
      case "Tab":
        if (inputValue.trim()) addTags(inputValue);
        break;
      case "Backspace":
        if (!inputValue && values.length > 0) {
          event.preventDefault();
          onValuesChange(values.slice(0, -1));
          setMessage("");
        }
        break;
    }
  };
  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (locked || isComposing.current) return;
    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart ?? inputValue.length;
    const end = input.selectionEnd ?? start;
    addTags(
      inputValue.slice(0, start) + event.clipboardData.getData("text") + inputValue.slice(end),
    );
  };
  const currentError = message || error;
  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div id={`${id}-label`} className="py-2 text-sm font-medium">
          {typeof label === "string" ? <label htmlFor={id}>{label}</label> : label}
          {required && <span className="ml-2 text-xs font-normal text-red-700">必須</span>}
        </div>
        <div className="flex shrink-0 items-center gap-3 whitespace-nowrap text-xs text-neutral-600">
          <span aria-live="polite" aria-atomic="true">
            {values.length}件
          </span>
          <button
            type="button"
            aria-controls={id}
            disabled={locked || (values.length === 0 && inputValue.length === 0)}
            className="min-h-11 rounded underline underline-offset-2 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            onClick={clearAll}
          >
            すべて削除
          </button>
        </div>
      </div>
      {description && (
        <p id={`${id}-description`} className="text-xs leading-5 text-neutral-600">
          {description}
        </p>
      )}
      <div
        className={`flex max-h-40 min-h-11 w-full min-w-0 flex-wrap items-center gap-1 overflow-y-auto rounded-md border bg-white px-3 py-1 text-sm transition-colors focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-100 motion-reduce:transition-none ${currentError ? "border-red-600" : "border-neutral-300 hover:border-neutral-400"} ${locked ? "cursor-not-allowed bg-neutral-50 text-neutral-500" : "cursor-text"} ${className}`}
        onClick={(event) => {
          if (!locked && !(event.target as HTMLElement).closest("button"))
            inputRef.current?.focus();
        }}
      >
        {values.map((value) => (
          <span
            key={value}
            className="flex max-w-full items-center gap-1 rounded bg-neutral-100 pl-2 text-xs"
          >
            <span className="min-w-0 break-all">{value}</span>
            <button
              type="button"
              aria-label={`${value}を削除`}
              disabled={locked}
              className="shrink-0 rounded p-2.5 text-neutral-500 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed"
              onClick={() => removeTag(value)}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          {...inputProps}
          id={id}
          ref={inputRef}
          type="text"
          disabled={disabled}
          readOnly={readOnly}
          aria-required={required}
          aria-labelledby={inputProps["aria-label"] ? undefined : `${id}-label`}
          aria-invalid={!!currentError}
          aria-describedby={
            [
              inputProps["aria-describedby"],
              description && `${id}-description`,
              currentError && `${id}-error`,
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          value={inputValue}
          className="h-9 min-w-16 flex-1 basis-16 border-0 bg-transparent p-0 text-base outline-none md:text-sm"
          onChange={(event) => handleInput(event.currentTarget.value)}
          onCompositionStart={() => {
            isComposing.current = true;
          }}
          onCompositionEnd={(event) => {
            isComposing.current = false;
            handleInput(event.currentTarget.value);
          }}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
        />
      </div>
      {currentError && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {currentError}
        </p>
      )}
    </div>
  );
}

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

function TagInputPreview() {
  const [values, setValues] = useState(["デザイン"]);
  const [inputValue, setInputValue] = useState("");
  const form = useLocalForm(
    z.object({
      tags: z.preprocess(
        (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]),
        z.array(z.string()).min(1, "タグを1件以上追加してください。").max(5, "タグは5件までです。"),
      ),
    }),
  );
  return (
    <FormFrame form={form} title="タグ入力" submitLabel="入力内容を確認">
      <TagInput
        id={`${form.id}-tags`}
        label="タグ"
        values={values}
        inputValue={inputValue}
        onValuesChange={(next) => {
          setValues(next);
          requestAnimationFrame(() => form.revalidate());
        }}
        onInputValueChange={setInputValue}
        maxSelections={5}
        required
        error={form.errors.tags}
        description="カンマ・空白・改行で区切って追加できます。"
        placeholder="タグを入力"
      />
      {values.map((value) => (
        <input key={value} type="hidden" name="tags" value={value} />
      ))}
    </FormFrame>
  );
}

export { mergeTagValues };
export { TagInput };
export type { TagInputProps };
export { TagInputPreview as Example };
