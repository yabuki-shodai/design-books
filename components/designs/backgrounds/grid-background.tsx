import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const GridBackground = ({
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
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
