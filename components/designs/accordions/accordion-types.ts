"use client";

import { type ReactNode } from "react";

/**
 * accordion-types.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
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

export type { AccordionItem };
export type { AccordionProps };
export type { AccordionVariant };
