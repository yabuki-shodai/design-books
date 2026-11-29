"use client";

import { type ReactNode, useId, useState, type FormEvent } from "react";
import Image from "next/image";
import { ChevronDown, Plus, Minus } from "lucide-react";

/**
 * 絞り込みアコーディオン
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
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

type FilterEntry = {
  id: string;
  name: string;
  department: string;
};

const entries: FilterEntry[] = [
  { id: "1", name: "山田 花子", department: "営業部" },
  { id: "2", name: "佐藤 健", department: "開発部" },
  { id: "3", name: "鈴木 美咲", department: "総務部" },
  { id: "4", name: "田中 直樹", department: "開発部" },
];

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

function NativeAccordion({
  items,
  mode = "single",
  defaultOpenIds = [],
  collapsible = true,
  variant = "bordered",
  className = "",
}: AccordionProps & {
  items: readonly AccordionItem[];
  variant?: AccordionVariant;
}) {
  const id = useId();
  if (!collapsible)
    return (
      <ControlledAccordion
        items={items}
        mode={mode}
        defaultOpenIds={defaultOpenIds}
        collapsible={false}
        variant={variant}
        className={className}
      />
    );
  const styles = accordionStyles(variant);
  const validIds = defaultOpenIds.filter((value) =>
    items.some((item) => item.id === value && !item.disabled),
  );
  const initialIds = mode === "single" ? validIds.slice(0, 1) : validIds;
  return (
    <div className={`${styles.root} ${className}`}>
      {items.map((item) =>
        item.disabled ? (
          <div key={item.id} className={styles.item}>
            <button
              type="button"
              disabled
              className={`${styles.trigger} cursor-not-allowed opacity-50`}
            >
              <AccordionHeading item={item} variant={variant} open={false} />
              <span className="sr-only">利用できません</span>
            </button>
          </div>
        ) : (
          <details
            key={item.id}
            name={mode === "single" ? `${id}-group` : undefined}
            open={initialIds.includes(item.id)}
            className={styles.item}
          >
            <summary className={styles.trigger}>
              <AccordionHeading item={item} variant={variant} />
            </summary>
            <div className={styles.panel}>{item.content}</div>
          </details>
        ),
      )}
    </div>
  );
}

function FilterAccordion({ items, ...props }: AccordionProps = {}) {
  const id = useId();
  const [results, setResults] = useState(entries);
  const defaultItems: AccordionItem[] = [
    {
      id: "keyword",
      title: "キーワード",
      content: (
        <label className="block" htmlFor={id}>
          氏名
          <input
            id={id}
            name="query"
            type="search"
            placeholder="氏名を入力"
            className="mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-blue-600"
          />
        </label>
      ),
    },
    {
      id: "department",
      title: "部署",
      content: (
        <fieldset className="space-y-3">
          <legend className="sr-only">部署で絞り込み</legend>
          {["営業部", "開発部", "総務部"].map((department) => (
            <label key={department} className="flex items-center gap-3">
              <input
                type="checkbox"
                name="department"
                value={department}
                className="size-4 accent-neutral-900"
              />
              {department}
            </label>
          ))}
        </fieldset>
      ),
    },
  ];
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = String(data.get("query") ?? "").trim();
    const departments = data.getAll("department").map(String);
    setResults(
      entries.filter(
        (entry) =>
          entry.name.includes(query) &&
          (!departments.length || departments.includes(entry.department)),
      ),
    );
  }
  return (
    <div className="w-full space-y-5">
      <form onSubmit={apply}>
        <NativeAccordion
          items={items ?? defaultItems}
          mode="multiple"
          defaultOpenIds={["keyword", "department"]}
          variant="filled"
          {...props}
        />
        <button
          type="submit"
          className="mt-4 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          絞り込む
        </button>
      </form>
      <div role="status" className="text-sm text-neutral-600">
        {results.length}件
      </div>
      <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
        {results.map((entry) => (
          <li key={entry.id} className="flex justify-between gap-4 px-4 py-3 text-sm">
            <span>{entry.name}</span>
            <span className="text-neutral-500">{entry.department}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AccordionPreviewFrame({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full min-w-0 max-w-5xl p-4 sm:p-6">{children}</div>;
}

function FilterAccordionPreview() {
  return (
    <AccordionPreviewFrame>
      <FilterAccordion />
    </AccordionPreviewFrame>
  );
}

export { FilterAccordion };
export { FilterAccordionPreview as Example };
