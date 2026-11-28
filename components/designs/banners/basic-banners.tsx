import type { ReactNode } from "react";
import {
  BannerCallToAction,
  BannerCopy,
  BannerFrame,
  BannerPicture,
  type BannerBaseProps,
  type BannerImageProps,
} from "./primitives";

export function SimpleBanner(props: BannerBaseProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 border-y border-neutral-200 py-5 sm:flex-row sm:items-center sm:justify-between ${props.className ?? ""}`}>
      <BannerCopy {...props} />
      <BannerCallToAction {...props} className="border-neutral-700 text-neutral-800" />
    </BannerFrame>
  );
}

export function CenteredBanner(props: BannerBaseProps) {
  return (
    <BannerFrame className={`bg-sky-50 px-6 py-8 text-center text-sky-950 sm:px-10 ${props.className ?? ""}`}>
      <div className="mx-auto max-w-2xl">
        <BannerCopy {...props} titleClassName="text-xl sm:text-2xl" descriptionClassName="text-sky-900/80" />
        <BannerCallToAction {...props} className="mt-5 border-sky-800" />
      </div>
    </BannerFrame>
  );
}

export function SplitBanner(props: BannerBaseProps & BannerImageProps & { reverse?: boolean }) {
  const order = props.reverse ? "sm:[&>div:first-child]:order-2" : "";
  return (
    <BannerFrame className={`grid overflow-hidden border border-neutral-200 bg-white sm:grid-cols-[1.1fr_.9fr] ${order} ${props.className ?? ""}`}>
      <div className="flex flex-col items-start justify-center p-5 sm:p-8">
        <BannerCopy {...props} />
        <BannerCallToAction {...props} className="mt-4 border-neutral-800" />
      </div>
      <BannerPicture {...props} className="min-h-44 sm:min-h-56" />
    </BannerFrame>
  );
}

export function OutlineBanner(props: BannerBaseProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 border-2 border-neutral-800 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 ${props.className ?? ""}`}>
      <div className="border-l-4 border-amber-500 pl-4"><BannerCopy {...props} /></div>
      <BannerCallToAction {...props} className="border-neutral-800" />
    </BannerFrame>
  );
}

export function IconBanner(props: BannerBaseProps & { icon: ReactNode }) {
  return (
    <BannerFrame className={`flex items-start gap-4 border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 ${props.className ?? ""}`}>
      <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-emerald-800">{props.icon}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <BannerCopy {...props} descriptionClassName="text-emerald-900/80" />
        <BannerCallToAction {...props} className="border-emerald-800" />
      </div>
    </BannerFrame>
  );
}

export function ImageBanner(props: BannerBaseProps & BannerImageProps) {
  return (
    <BannerFrame className={`grid overflow-hidden bg-neutral-100 sm:grid-cols-[220px_1fr] ${props.className ?? ""}`}>
      <BannerPicture {...props} className="min-h-40 sm:min-h-48" />
      <div className="flex flex-col items-start justify-center p-5 sm:p-7">
        <BannerCopy {...props} />
        <BannerCallToAction {...props} className="mt-4 border-neutral-800" />
      </div>
    </BannerFrame>
  );
}

export function FullImageBanner(props: BannerBaseProps & BannerImageProps & { overlayOpacity?: number }) {
  return (
    <BannerFrame className={`relative isolate flex min-h-64 items-end overflow-hidden bg-neutral-900 text-white ${props.className ?? ""}`}>
      <BannerPicture {...props} className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent" style={{ opacity: props.overlayOpacity ?? 1 }} />
      <div className="max-w-2xl p-6 sm:p-9">
        <BannerCopy {...props} descriptionClassName="text-white/85" />
        <BannerCallToAction {...props} className="mt-4 border-white text-white hover:bg-white/10" />
      </div>
    </BannerFrame>
  );
}

export function GradientBanner(props: BannerBaseProps & { colors?: readonly [string, string] }) {
  const [from, to] = props.colors ?? ["#075985", "#0f766e"];
  return (
    <BannerFrame className={`flex flex-col gap-4 px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between ${props.className ?? ""}`} style={{ backgroundImage: `linear-gradient(110deg, ${from}, ${to})` }}>
      <BannerCopy {...props} descriptionClassName="text-white/85" />
      <BannerCallToAction {...props} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

export function DarkBanner(props: BannerBaseProps) {
  return (
    <BannerFrame className={`grid gap-5 border-l-8 border-amber-400 bg-neutral-950 px-5 py-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${props.className ?? ""}`}>
      <BannerCopy {...props} descriptionClassName="text-neutral-300" />
      <BannerCallToAction {...props} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

export function MinimalBanner(props: BannerBaseProps) {
  return (
    <BannerFrame className={`grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-end ${props.className ?? ""}`}>
      <div className="max-w-3xl border-b border-neutral-300 pb-4">
        <BannerCopy {...props} titleClassName="font-medium" descriptionClassName="text-neutral-600" />
      </div>
      <BannerCallToAction {...props} className="border-0 px-0 underline underline-offset-4" />
    </BannerFrame>
  );
}
