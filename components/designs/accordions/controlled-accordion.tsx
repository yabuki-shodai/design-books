"use client";

import { useId, useState } from "react";
import { toggleAccordionIds } from "./accordion-state";
import { accordionStyles } from "./accordion-styles";
import { AccordionHeading } from "./accordion-heading";
import type { AccordionItem, AccordionProps, AccordionVariant } from "./accordion-types";

export function ControlledAccordion({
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
