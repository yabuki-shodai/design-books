import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const SpotlightBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-gray-200 bg-[#0f172a]"
      childrenLayer={
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.32),transparent_34%),radial-gradient(circle_at_70%_40%,rgba(16,185,129,0.24),transparent_26%)]" />
          <div className="absolute inset-0 opacity-30">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
