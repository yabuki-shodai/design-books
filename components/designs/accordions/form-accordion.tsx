"use client";

import { type ReactNode, useId, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { ChevronDown, Plus, Minus } from "lucide-react";

/**
 * フォームアコーディオン
 * React・TypeScript・Tailwind CSS を使用。追加の依存: react-dom, next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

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

function FormAccordion({
  items,
  defaultOpenIds = ["profile"],
  mode = "multiple",
  ...props
}: AccordionProps = {}) {
  const id = useId();
  const [openIds, setOpenIds] = useState<string[]>([...defaultOpenIds]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);
  const inputClass =
    "mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-blue-600 aria-invalid:border-red-600";
  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-2 text-sm text-red-700">
        {errors[name]}
      </p>
    ) : null;
  const defaultItems: AccordionItem[] = [
    {
      id: "profile",
      title: "基本情報",
      content: (
        <div>
          <label htmlFor={`${id}-name`}>
            お名前
            <input {...field("name")} autoComplete="name" required className={inputClass} />
          </label>
          {error("name")}
        </div>
      ),
    },
    {
      id: "contact",
      title: "連絡先",
      content: (
        <div>
          <label htmlFor={`${id}-email`}>
            メールアドレス
            <input
              {...field("email")}
              type="email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </label>
          {error("email")}
        </div>
      ),
    },
    {
      id: "message",
      title: "お問い合わせ内容",
      content: (
        <div>
          <label htmlFor={`${id}-message`}>
            お問い合わせ内容
            <textarea {...field("message")} rows={4} required className={inputClass} />
          </label>
          {error("message")}
        </div>
      ),
    },
  ];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    const next: Record<string, string> = {};
    if (!values.name) next.name = "お名前を入力してください。";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "メールアドレスを正しく入力してください。";
    if (!values.message) next.message = "お問い合わせ内容を入力してください。";
    const section: Record<string, string> = {
      name: "profile",
      email: "contact",
      message: "message",
    };
    const invalid = Object.keys(next);
    flushSync(() => {
      setErrors(next);
      setConfirmed(!invalid.length);
      if (invalid.length)
        setOpenIds(
          mode === "single"
            ? [section[invalid[0]]]
            : [...new Set([...openIds, ...invalid.map((name) => section[name])])],
        );
    });
    if (invalid[0]) (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
  }
  return (
    <form
      noValidate
      onSubmit={submit}
      onChange={() => setConfirmed(false)}
      className="w-full space-y-4"
    >
      <ControlledAccordion
        items={items ?? defaultItems}
        mode={mode}
        openIds={openIds}
        onOpenChange={setOpenIds}
        variant="card"
        {...props}
      />
      <button
        type="submit"
        className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        入力内容を確認する
      </button>
      <p
        role="status"
        className={`text-sm ${Object.keys(errors).length ? "text-red-700" : "text-emerald-700"}`}
      >
        {confirmed
          ? "入力内容を確認しました。"
          : Object.keys(errors).length
            ? "入力内容を確認してください。"
            : ""}
      </p>
    </form>
  );
}

function AccordionPreviewFrame({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full min-w-0 max-w-5xl p-4 sm:p-6">{children}</div>;
}

function FormAccordionPreview() {
  return (
    <AccordionPreviewFrame>
      <FormAccordion />
    </AccordionPreviewFrame>
  );
}

export { FormAccordion };
export { FormAccordionPreview as Example };
