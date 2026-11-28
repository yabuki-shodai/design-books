import { useId } from "react";
import { accordionStyles } from "./accordion-styles";
import { AccordionHeading } from "./accordion-heading";
import { ControlledAccordion } from "./controlled-accordion";
import type { AccordionItem, AccordionProps, AccordionVariant } from "./accordion-types";

export function NativeAccordion({
  items,
  mode = "single",
  defaultOpenIds = [],
  collapsible = true,
  variant = "bordered",
  className = "",
}: AccordionProps & { items: readonly AccordionItem[]; variant?: AccordionVariant }) {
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
