import Image from "next/image";
import { BackgroundShell, type BackgroundProps } from "./background-shell";

type ImageBackgroundProps = BackgroundProps & {
  src?: string;
  objectPosition?: string;
  overlayOpacity?: number;
};

export const ImageBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  src = "/images/backgrounds/images.jpeg",
  objectPosition = "center",
  overlayOpacity = 0.25,
}: ImageBackgroundProps) => {
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900"
      childrenLayer={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* 背景画像 */}
          <Image
            src={src}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 960px"
            style={{
              objectPosition,
            }}
          />

          {/* 明るさの調整 */}
          <div
            className="absolute inset-0 bg-black"
            style={{
              opacity: overlayOpacity,
            }}
          />

          {/* 下部のグラデーション */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      }
    >
      {children}
    </BackgroundShell>
  );
};
