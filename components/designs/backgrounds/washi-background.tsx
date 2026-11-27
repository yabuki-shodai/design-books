import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const WashiBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-stone-200 bg-[#f6f1e7]"
      childrenLayer={
        <>
          <div className="absolute inset-0 opacity-40">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(120,113,108,0.12) 0.8px, transparent 0.8px), radial-gradient(rgba(168,162,158,0.08) 1px, transparent 1px)",
                backgroundPosition: "0 0, 12px 12px",
                backgroundSize: "24px 24px",
              }}
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.65),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(214,211,209,0.28),transparent_24%)]" />
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/35 blur-3xl" />
          <div className="absolute right-8 bottom-6 h-28 w-28 rounded-full bg-stone-300/25 blur-3xl" />
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
