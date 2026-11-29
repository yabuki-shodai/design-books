"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import { ChevronDown, Plus, Minus } from "lucide-react";

/**
 * accordion-heading.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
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

export { AccordionHeading };
