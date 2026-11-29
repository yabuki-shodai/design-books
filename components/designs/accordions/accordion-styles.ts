"use client";

/**
 * accordion-styles.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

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

export { accordionStyles };
