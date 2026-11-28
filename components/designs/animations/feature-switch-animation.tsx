"use client";
import { useId, useRef, useState, type ReactNode } from "react";
import { Motion } from "./motion";
export function FeatureSwitchAnimation({
  items,
  className = "",
}: {
  items: { label: string; content: ReactNode }[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className={className}>
      <noscript>
        {items.map((item) => (
          <section key={item.label}>
            <h2>{item.label}</h2>
            {item.content}
          </section>
        ))}
      </noscript>
      <div role="tablist" aria-label="サービスの機能" className="mb-6 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            ref={(el) => {
              tabs.current[i] = el;
            }}
            key={item.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={index === i}
            tabIndex={index === i ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowRight") next = (i + 1) % items.length;
              else if (e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = items.length - 1;
              else return;
              e.preventDefault();
              setIndex(next);
              tabs.current[next]?.focus();
            }}
            className={`rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${index === i ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-700"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.label}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          tabIndex={0}
          hidden={index !== i}
          className="rounded focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {index === i ? (
            <Motion key={index} effect="fade" duration={400}>
              {item.content}
            </Motion>
          ) : (
            item.content
          )}
        </div>
      ))}
    </div>
  );
}
