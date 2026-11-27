import type { ReactNode } from "react";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  image?: { src: string; alt: string };
  disabled?: boolean;
};

export type AccordionProps = {
  items?: readonly AccordionItem[];
  mode?: "single" | "multiple";
  defaultOpenIds?: readonly string[];
  collapsible?: boolean;
  className?: string;
};

export type AccordionVariant =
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
