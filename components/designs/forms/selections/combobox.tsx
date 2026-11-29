"use client";

import { useState, useId, useRef, useEffect, type ReactNode, type FormEvent } from "react";
import { X, ChevronDown, Check, CircleCheck } from "lucide-react";
import { z } from "zod";
import Link from "next/link";

/**
 * 入力と選択の組み合わせ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, zod, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FieldProps = {
  id?: string;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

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

function Combobox({
  options,
  value,
  defaultValue = "",
  onChange,
  label,
  description,
  error,
  required,
  className,
  name,
  disabled,
  readOnly,
  placeholder = "入力または選択",
  emptyMessage = "該当する候補がありません。",
  clearable,
  allowCustom = true,
  searchable = true,
  onBlur,
  onFocus,
  ...props
}: SelectionProps & {
  allowCustom?: boolean;
  searchable?: boolean;
}) {
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const field = useField({ ...props, description, error });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const filtered = options.filter(
    (o) => !searchable || o.label.toLocaleLowerCase("ja").includes(query.toLocaleLowerCase("ja")),
  );
  useEffect(() => {
    if (!open) return;
    function close(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  useEffect(() => {
    if (open && active >= 0)
      document.getElementById(`${field.id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, field.id]);
  function choose(v: string) {
    setSelected(v);
    setQuery("");
    setOpen(false);
    setActive(-1);
    input.current?.focus();
  }
  function move(direction: number) {
    setOpen(true);
    const enabled = filtered.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
    const position = enabled.indexOf(active);
    setActive(enabled[(position + direction + enabled.length) % enabled.length] ?? -1);
  }
  return (
    <Field {...{ label, description, error, required, className }} id={field.id}>
      <div ref={root} className="relative">
        <div className="relative">
          <input
            {...field}
            data-field-name={name}
            ref={input}
            role="combobox"
            aria-autocomplete={searchable ? "list" : "none"}
            aria-expanded={open}
            aria-controls={open ? `${field.id}-list` : undefined}
            aria-activedescendant={open && active >= 0 ? `${field.id}-option-${active}` : undefined}
            autoComplete="off"
            disabled={disabled}
            readOnly={readOnly || !searchable}
            required={required}
            placeholder={placeholder}
            value={open ? query : (options.find((o) => o.value === selected)?.label ?? selected)}
            className={`${controlClass} pr-20`}
            onFocus={onFocus}
            onClick={() => {
              if (!readOnly) {
                setQuery("");
                setOpen(true);
              }
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(-1);
              setOpen(true);
              if (allowCustom) setSelected(e.target.value);
            }}
            onBlur={() => {
              onBlur?.();
            }}
            onKeyDown={(e) => {
              if (readOnly || e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
              }
              if (e.key === "Home" && open) {
                e.preventDefault();
                setActive(filtered.findIndex((o) => !o.disabled));
              }
              if (e.key === "End" && open) {
                e.preventDefault();
                setActive(filtered.findLastIndex((o) => !o.disabled));
              }
              if (e.key === "Escape" || e.key === "Tab") {
                setOpen(false);
                setQuery("");
              }
              if (e.key === "Enter" && open) {
                e.preventDefault();
                if (filtered[active] && !filtered[active].disabled) choose(filtered[active].value);
                else if (allowCustom && query.trim()) choose(query.trim());
              }
            }}
          />
          <div className="absolute right-1 top-0 flex h-full items-center">
            {clearable && selected && (
              <button
                type="button"
                disabled={disabled || readOnly}
                aria-label="選択をクリア"
                className="p-2 focus-visible:outline-2"
                onClick={() => choose("")}
              >
                <X size={16} />
              </button>
            )}
            <button
              type="button"
              disabled={disabled || readOnly}
              aria-label="候補を表示"
              aria-expanded={open}
              className="p-2 focus-visible:outline-2"
              onClick={() => {
                input.current?.focus();
                setQuery("");
                setOpen(!open);
              }}
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
        <input type="hidden" name={name} value={selected} disabled={disabled} />
        {open && (
          <ul
            id={`${field.id}-list`}
            role="listbox"
            aria-label={label}
            className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-md border border-neutral-300 bg-white py-1 shadow-sm"
          >
            {filtered.length ? (
              filtered.map((option, index) => (
                <li
                  id={`${field.id}-option-${index}`}
                  key={option.value}
                  role="option"
                  aria-selected={selected === option.value}
                  aria-disabled={option.disabled}
                  className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-3 text-sm ${active === index ? "bg-blue-50" : ""} ${option.disabled ? "opacity-40" : "hover:bg-neutral-100"}`}
                  onPointerDown={(e) => e.preventDefault()}
                  onMouseMove={() => setActive(index)}
                  onClick={() => {
                    if (!option.disabled) choose(option.value);
                  }}
                >
                  {option.label}
                  {selected === option.value && <Check size={16} aria-hidden="true" />}
                </li>
              ))
            ) : (
              <li className="px-3 py-4 text-sm text-neutral-600">{emptyMessage}</li>
            )}
          </ul>
        )}
      </div>
    </Field>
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

function ComboboxPreview() {
  const form = useLocalForm(z.object({ value: text("担当分野") }));
  return (
    <FormFrame form={form} title="入力と選択の組み合わせ" submitLabel="入力内容を確認">
      <Combobox
        {...form.field("value")}
        label="担当分野"
        required
        options={[
          { value: "design", label: "デザイン", description: "画面設計・ビジュアル制作" },
          { value: "development", label: "開発", description: "Web・アプリの実装" },
          { value: "operations", label: "運用", description: "日々の業務改善" },
          { value: "archived", label: "受付終了", disabled: true },
        ]}
        clearable
      />
    </FormFrame>
  );
}

export { Combobox };
export { ComboboxPreview as Example };
