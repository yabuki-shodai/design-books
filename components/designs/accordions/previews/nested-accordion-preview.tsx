import { NestedAccordion } from "../nested-accordion";
import { AccordionPreviewFrame } from "./accordion-preview-frame";

export function NestedAccordionPreview() {
  return (
    <AccordionPreviewFrame>
      <NestedAccordion />
    </AccordionPreviewFrame>
  );
}
