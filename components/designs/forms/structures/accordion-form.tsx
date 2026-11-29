"use client";

import { z } from "zod";
import {
  useId,
  useRef,
  useState,
  useEffect,
  type FormEvent,
  type ReactNode,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { CircleCheck, ChevronDown, Plus, Minus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

/**
 * 折りたたみ式フォーム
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

const email = text("メールアドレス", 254).email("メールアドレスの形式を確認してください。");

const schema = z.object({ company: text("会社名"), email, message: text("ご相談内容", 2000) });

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

type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  image?: {
    src: string;
    alt: string;
  };
  disabled?: boolean;
};

type AccordionProps = {
  items?: readonly AccordionItem[];
  mode?: "single" | "multiple";
  defaultOpenIds?: readonly string[];
  collapsible?: boolean;
  className?: string;
};

type AccordionVariant =
  | "simple"
  | "bordered"
  | "card"
  | "borderless"
  | "plus-minus"
  | "chevron"
  | "filled"
  | "rounded"
  | "gradient"
  | "timeline"
  | "timeline-card"
  | "horizontal"
  | "image";

function accordionStyles(variant: AccordionVariant) {
  const trigger =
    "w-full cursor-pointer list-none rounded-sm px-5 py-4 text-left text-sm font-medium text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden";
  const panel = "px-5 pb-5 text-sm leading-7 text-neutral-600 [overflow-wrap:anywhere]";
  switch (variant) {
    case "image":
      return {
        root: "grid w-full items-start gap-4 md:grid-cols-3",
        item: "group min-w-0 rounded-xl border border-neutral-200 bg-white",
        trigger:
          "block w-full cursor-pointer list-none rounded-t-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden",
        panel: `${panel} pt-5`,
      };
    case "simple":
      return {
        root: "w-full space-y-2",
        item: "group bg-white",
        trigger:
          "w-full cursor-pointer rounded-sm px-3 py-3 text-sm font-medium text-neutral-900 focus-visible:outline-2 focus-visible:outline-blue-600",
        panel: "px-3 pb-4 text-sm leading-7 text-neutral-600 [overflow-wrap:anywhere]",
      };
    case "bordered":
      return {
        root: "w-full rounded-lg border border-neutral-300 bg-white",
        item: "group border-b border-neutral-300 last:border-b-0",
        trigger,
        panel,
      };
    case "card":
      return {
        root: "w-full space-y-3",
        item: "group rounded-lg border border-neutral-200 bg-white open:border-neutral-400 data-[state=open]:border-neutral-400",
        trigger,
        panel,
      };
    case "borderless":
      return {
        root: "w-full space-y-4",
        item: "group bg-white",
        trigger: `${trigger} px-0`,
        panel: `${panel} px-0`,
      };
    case "plus-minus":
      return {
        root: "w-full border-y border-neutral-300",
        item: "group border-b border-neutral-200 bg-white last:border-b-0",
        trigger,
        panel,
      };
    case "chevron":
      return { root: "w-full divide-y divide-neutral-200", item: "group bg-white", trigger, panel };
    case "filled":
      return {
        root: "w-full space-y-2",
        item: "group rounded-lg border border-neutral-200 bg-white",
        trigger: `${trigger} rounded-lg bg-neutral-100 group-open:rounded-b-none group-data-[state=open]:rounded-b-none`,
        panel: `${panel} pt-4`,
      };
    case "rounded":
      return {
        root: "w-full space-y-3",
        item: "group rounded-3xl border border-neutral-200 bg-neutral-50",
        trigger: `${trigger} rounded-3xl px-6 py-5`,
        panel: `${panel} px-6`,
      };
    case "gradient":
      return {
        root: "w-full space-y-3",
        item: "group rounded-xl border border-indigo-100 bg-linear-to-br from-indigo-50 via-white to-sky-50",
        trigger: `${trigger} text-indigo-950`,
        panel,
      };
    case "timeline":
      return {
        root: "w-full pl-2",
        item: "group relative border-l border-neutral-300 pb-4 pl-5 last:pb-0 before:absolute before:top-5 before:-left-1.5 before:size-3 before:rounded-full before:border before:border-neutral-300 before:bg-white open:before:bg-neutral-700 data-[state=open]:before:bg-neutral-700",
        trigger: `${trigger} px-0`,
        panel: `${panel} px-0`,
      };
    case "timeline-card":
      return {
        root: "w-full space-y-4 border-l-2 border-neutral-200 pl-6",
        item: "group relative rounded-lg border border-neutral-200 bg-white before:absolute before:top-5 before:-left-[1.95rem] before:size-3 before:rounded-full before:border-2 before:border-neutral-400 before:bg-white",
        trigger,
        panel,
      };
    case "horizontal":
      return {
        root: "flex w-full flex-col gap-3 md:flex-row md:items-stretch",
        item: "group min-w-0 flex-1 rounded-xl border border-neutral-200 bg-white md:open:flex-[3] md:data-[state=open]:flex-[3]",
        trigger: `${trigger} md:min-h-48 md:[writing-mode:vertical-rl] md:group-open:min-h-0 md:group-open:[writing-mode:horizontal-tb] md:group-data-[state=open]:min-h-0 md:group-data-[state=open]:[writing-mode:horizontal-tb]`,
        panel,
      };
  }
}

function toggleAccordionIds<T extends string>(
  current: readonly T[],
  id: T,
  {
    mode = "multiple",
    collapsible = true,
  }: {
    mode?: "single" | "multiple";
    collapsible?: boolean;
  } = {},
): T[] {
  if (current.includes(id)) {
    return !collapsible && current.length === 1
      ? [...current]
      : current.filter((value) => value !== id);
  }
  return mode === "single" ? [id] : [...current, id];
}

function AccordionHeading({
  item,
  variant,
  open,
}: {
  item: AccordionItem;
  variant: AccordionVariant;
  open?: boolean;
}) {
  const native = open === undefined;
  const rotation = native ? "group-open:rotate-180" : open ? "rotate-180" : "";
  if (variant === "image")
    return (
      <span className="relative block rounded-t-xl bg-neutral-100">
        {item.image ? (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={640}
            height={320}
            className="h-52 w-full rounded-t-xl object-cover"
            unoptimized
          />
        ) : (
          <span
            aria-hidden="true"
            className="block h-52 rounded-t-xl bg-linear-to-br from-neutral-100 to-neutral-300"
          />
        )}
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/75 to-transparent p-5 pt-12 text-white">
          <span className="min-w-0 text-base font-medium">{item.title}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-5 shrink-0 motion-safe:transition-transform ${rotation}`}
          />
        </span>
      </span>
    );
  return (
    <span
      className={`${variant === "simple" ? "inline-flex w-[calc(100%-1.5rem)]" : "flex w-full"} items-center gap-3`}
    >
      {item.image && (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={80}
          height={56}
          className="h-14 w-20 shrink-0 rounded-md object-cover"
          unoptimized
        />
      )}
      {item.icon && (
        <span aria-hidden="true" className="shrink-0 text-neutral-500 [&_svg]:size-5">
          {item.icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block">{item.title}</span>
        {item.description && (
          <span className="mt-1 block text-xs leading-5 font-normal text-neutral-500">
            {item.description}
          </span>
        )}
      </span>
      {item.meta && <span className="shrink-0 text-xs font-normal">{item.meta}</span>}
      {variant === "plus-minus" ? (
        <span aria-hidden="true" className="relative size-4 shrink-0">
          <Plus
            className={`absolute size-4 ${native ? "group-open:hidden" : open ? "hidden" : ""}`}
          />
          <Minus
            className={`absolute size-4 ${native ? "hidden group-open:block" : open ? "" : "hidden"}`}
          />
        </span>
      ) : (
        variant !== "simple" && (
          <ChevronDown
            aria-hidden="true"
            className={`size-4 shrink-0 text-neutral-500 motion-safe:transition-transform motion-safe:duration-150 ${rotation}`}
          />
        )
      )}
    </span>
  );
}

function ControlledAccordion({
  items,
  mode = "single",
  defaultOpenIds = [],
  collapsible = true,
  variant = "bordered",
  className = "",
  openIds: selectedIds,
  onOpenChange,
}: AccordionProps & {
  items: readonly AccordionItem[];
  variant?: AccordionVariant;
  openIds?: readonly string[];
  onOpenChange?: (ids: string[]) => void;
}) {
  const id = useId();
  const enabled = items.filter((item) => !item.disabled);
  const [storedIds, setStoredIds] = useState<string[]>(() => [...defaultOpenIds]);
  const validIds = [
    ...new Set(
      (selectedIds ?? storedIds).filter((value) => enabled.some((item) => item.id === value)),
    ),
  ];
  const selected = mode === "single" ? validIds.slice(0, 1) : validIds;
  const openIds = !collapsible && !selected.length && enabled[0] ? [enabled[0].id] : selected;
  const styles = accordionStyles(variant);
  return (
    <div className={`${styles.root} ${className}`}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const triggerId = `${id}-${encodeURIComponent(item.id)}-trigger`;
        const panelId = `${id}-${encodeURIComponent(item.id)}-panel`;
        return (
          <div key={item.id} className={styles.item} data-state={open ? "open" : "closed"}>
            <button
              id={triggerId}
              type="button"
              disabled={item.disabled}
              aria-disabled={
                item.disabled || (!collapsible && open && openIds.length === 1) || undefined
              }
              aria-expanded={open}
              aria-controls={panelId}
              className={`${styles.trigger} disabled:cursor-not-allowed disabled:opacity-50`}
              onClick={() => {
                const next = toggleAccordionIds(openIds, item.id, { mode, collapsible });
                setStoredIds(next);
                onOpenChange?.(next);
              }}
            >
              <AccordionHeading item={item} variant={variant} open={open} />
              {item.disabled && <span className="sr-only">利用できません</span>}
            </button>
            <div
              id={panelId}
              aria-labelledby={triggerId}
              hidden={!open || item.disabled}
              className={styles.panel}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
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

function AccordionForm(props: LocalFormProps = {}) {
  const form = useLocalForm(schema, props, true);
  const [open, setOpen] = useState<string[]>(["company", "contact", "request"]);
  return (
    <FormFrame {...props} form={form} title="導入のご相談" submitLabel="相談内容を確認">
      <ControlledAccordion
        mode="multiple"
        openIds={[
          ...new Set([
            ...open,
            ...(form.errors.company ? ["company"] : []),
            ...(form.errors.email ? ["contact"] : []),
            ...(form.errors.message ? ["request"] : []),
          ]),
        ]}
        onOpenChange={setOpen}
        items={[
          {
            id: "company",
            title: "会社情報",
            content: <TextInput {...form.field("company")} label="会社名" required />,
          },
          {
            id: "contact",
            title: "ご連絡先",
            content: (
              <TextInput {...form.field("email")} label="メールアドレス" type="email" required />
            ),
          },
          {
            id: "request",
            title: "ご相談内容",
            content: <Textarea {...form.field("message")} label="ご相談内容" required />,
          },
        ]}
      />
      <button
        type="button"
        className="min-h-11 text-sm underline focus-visible:outline-2"
        onClick={() => setOpen(["company", "contact", "request"])}
      >
        すべての項目を開く
      </button>
    </FormFrame>
  );
}

function AccordionFormPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <AccordionForm />
    </div>
  );
}

export { AccordionForm };
export { AccordionFormPreview as Example };
