"use client";
import { useState } from "react";
export function NavigationUnderlineAnimation({
  items,
  onSelect,
}: {
  items: string[];
  onSelect?: (index: number) => void;
}) {
  const [selected, setSelected] = useState(0);
  return (
    <nav
      aria-label="セクションナビゲーション"
      className="relative grid border-b border-slate-200"
      style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0,1fr))` }}
    >
      {items.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-current={selected === i ? "true" : undefined}
          onClick={() => {
            setSelected(i);
            onSelect?.(i);
          }}
          className="rounded px-2 py-4 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {label}
        </button>
      ))}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 bg-teal-700 transition-transform duration-300 motion-reduce:transition-none"
        style={{
          width: `${100 / Math.max(1, items.length)}%`,
          transform: `translateX(${selected * 100}%)`,
        }}
      />
    </nav>
  );
}
