import { ArrowDown } from "lucide-react";
import { Motion } from "./motion";
export function ScrollIndicatorAnimation({
  href,
  label = "続きを見る",
  disabled = false,
}: {
  href: string;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-4 rounded py-3 text-sm text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
    >
      <span>{label}</span>
      <Motion repeat disabled={disabled} duration={1500} distance={10} effect="float">
        <ArrowDown aria-hidden="true" size={20} />
      </Motion>
    </a>
  );
}
