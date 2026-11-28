import { AccessDeniedState } from "../access-denied-state";

export function AccessDeniedStatePreview() {
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div className="">
        <AccessDeniedState />
      </div>
    </div>
  );
}
