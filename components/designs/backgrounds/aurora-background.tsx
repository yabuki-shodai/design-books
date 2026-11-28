import { BackgroundShell, type BackgroundProps } from "./background-shell";

export const AuroraBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-emerald-100 bg-[#020b18]"
      childrenLayer={
        <>
          {/* 夜空 */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#123047_0%,#020b18_75%)]" />

          {/* 緑のオーロラ */}
          <div
            className="absolute -left-[20%] -top-[45%] h-[100%] w-[110%] -rotate-[25deg] rounded-[50%] opacity-70 blur-[45px]"
            style={{
              background:
                "linear-gradient(180deg, transparent 20%, #059669 45%, #34d399 65%, transparent 95%)",
            }}
          />

          {/* シアンのオーロラ */}
          <div
            className="absolute left-[10%] -top-[25%] h-[75%] w-[100%] -rotate-[20deg] rounded-[50%] opacity-60 blur-[35px]"
            style={{
              background:
                "linear-gradient(180deg, transparent 15%, #0891b2 40%, #67e8f9 65%, transparent 95%)",
            }}
          />

          {/* 紫のオーロラ */}
          <div
            className="absolute -right-[30%] top-[5%] h-[65%] w-[100%] -rotate-[35deg] rounded-[50%] opacity-40 blur-[50px]"
            style={{
              background:
                "linear-gradient(180deg, transparent 10%, #6366f1 45%, #a78bfa 65%, transparent 95%)",
            }}
          />

          {/* オーロラの明るい輪郭 */}
          <div className="absolute -left-[15%] top-[5%] h-[40%] w-[120%] -rotate-[20deg] rounded-[50%] border-b-[18px] border-emerald-300/50 blur-[14px]" />

          <div className="absolute left-[5%] top-[15%] h-[35%] w-[110%] -rotate-[25deg] rounded-[50%] border-b-[12px] border-cyan-200/40 blur-[10px]" />

          {/* 星 */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `
                radial-gradient(1px 1px at 12% 18%, white, transparent),
                radial-gradient(1px 1px at 24% 65%, white, transparent),
                radial-gradient(1px 1px at 38% 12%, white, transparent),
                radial-gradient(1px 1px at 52% 48%, white, transparent),
                radial-gradient(1px 1px at 67% 24%, white, transparent),
                radial-gradient(1px 1px at 78% 72%, white, transparent),
                radial-gradient(1px 1px at 89% 15%, white, transparent),
                radial-gradient(1px 1px at 94% 56%, white, transparent)
              `,
            }}
          />

          {/* 下部を暗くして奥行きを出す */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_40%,#020b18_100%)]" />
        </>
      }
    >
      {children}
    </BackgroundShell>
  );
};
