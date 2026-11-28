import { SimpleTooltip } from "../simple-tooltip";

export function SimpleTooltipPreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="flex min-h-72 items-center justify-center">
        <SimpleTooltip />
      </div>
    </div>
  );
}
