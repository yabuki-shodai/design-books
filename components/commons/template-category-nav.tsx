"use client";

import { useSyncExternalStore } from "react";
import type { TemplateCategory } from "@/data/templates";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function TemplateCategoryNav({
  categories,
}: {
  categories: { id: TemplateCategory; name: string }[];
}) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const selected = hash.slice(1) || categories[0]?.id;

  return (
    <nav
      aria-label="テンプレートの分類"
      className="grid grid-cols-2 gap-x-2 gap-y-1 xl:flex xl:gap-x-1"
    >
      {categories.map((category) => {
        const active = selected === category.id;
        return (
          <a
            key={category.id}
            href={`#${category.id}`}
            aria-current={active ? "location" : undefined}
            className={`-mb-px flex min-h-12 items-center justify-center border-b-2 px-3 py-4 text-center text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-neutral-900 motion-reduce:transition-none xl:whitespace-nowrap ${
              active
                ? "border-neutral-900 font-semibold text-neutral-900"
                : "border-transparent text-neutral-500 hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900"
            }`}
          >
            {category.name}
          </a>
        );
      })}
    </nav>
  );
}
