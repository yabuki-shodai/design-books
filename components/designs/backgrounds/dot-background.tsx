import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const DotBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-gray-200 bg-white"
      childrenLayer={
        <>
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: "radial-gradient(rgba(100,116,139,0.22) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          />
          <div className="absolute left-8 top-8 h-28 w-28 rounded-full bg-sky-100/60 blur-3xl" />
          <div className="absolute right-8 bottom-8 h-24 w-24 rounded-full bg-emerald-100/70 blur-3xl" />
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
