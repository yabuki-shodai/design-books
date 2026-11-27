import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const NightCityBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-700 bg-[linear-gradient(180deg,#020617_0%,#0f172a_52%,#1e293b_100%)]"
      childrenLayer={
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_32%)]" />
          <div className="absolute right-12 top-8 h-16 w-16 rounded-full bg-amber-100/95 shadow-[0_0_40px_rgba(253,230,138,0.42)]" />
          <div className="absolute right-9 top-8 h-16 w-16 rounded-full bg-slate-900/25" />
          <div className="absolute inset-0">
            <span className="absolute left-[12%] top-[18%] h-1 w-1 rounded-full bg-white/80" />
            <span className="absolute left-[22%] top-[12%] h-1.5 w-1.5 rounded-full bg-white/75" />
            <span className="absolute left-[34%] top-[24%] h-1 w-1 rounded-full bg-white/70" />
            <span className="absolute left-[46%] top-[15%] h-1 w-1 rounded-full bg-white/80" />
            <span className="absolute left-[58%] top-[22%] h-1.5 w-1.5 rounded-full bg-white/70" />
            <span className="absolute left-[68%] top-[14%] h-1 w-1 rounded-full bg-white/75" />
            <span className="absolute left-[78%] top-[26%] h-1 w-1 rounded-full bg-white/70" />
            <span className="absolute left-[86%] top-[18%] h-1.5 w-1.5 rounded-full bg-white/80" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(circle_at_bottom,rgba(56,189,248,0.18),transparent_56%)]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(15,23,42,0),rgba(15,23,42,0.34)_50%,rgba(15,23,42,0.76)_100%)]" />
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
