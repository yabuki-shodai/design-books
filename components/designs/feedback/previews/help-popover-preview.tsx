import { HelpPopover } from "../help-popover";

export function HelpPopoverPreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="min-h-72">
        <HelpPopover />
      </div>
    </div>
  );
}
