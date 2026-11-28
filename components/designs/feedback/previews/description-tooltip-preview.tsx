import { DescriptionTooltip } from "../description-tooltip";

export function DescriptionTooltipPreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="flex min-h-72 items-center justify-center">
        <DescriptionTooltip />
      </div>
    </div>
  );
}
