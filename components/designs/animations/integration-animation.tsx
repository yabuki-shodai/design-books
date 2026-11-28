import { Motion } from "./motion";
export function IntegrationAnimation({
  center,
  services,
  disabled = false,
}: {
  center: string;
  services: string[];
  disabled?: boolean;
}) {
  return (
    <Motion group effect="zoom" disabled={disabled} staggerDelay={150}>
      <div
        data-motion-item
        className="mx-auto mb-8 max-w-60 rounded-xl bg-teal-800 px-5 py-5 text-center font-semibold text-white"
      >
        {center}
      </div>
      <div className="mx-auto mb-6 h-8 w-px bg-teal-200" aria-hidden="true" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {services.map((s) => (
          <div
            key={s}
            data-motion-item
            className="rounded-lg border border-slate-200 bg-white px-3 py-5 text-center text-sm"
          >
            {s}
          </div>
        ))}
      </div>
    </Motion>
  );
}
