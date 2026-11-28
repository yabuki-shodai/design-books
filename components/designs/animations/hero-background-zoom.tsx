import { Motion, type MotionProps } from "./motion";
import { Photo } from "./content";
export function HeroBackgroundZoom({
  src,
  alt,
  children,
  className = "",
  ...props
}: MotionProps & { src: string; alt: string }) {
  return (
    <section className={`relative isolate min-h-[32rem] overflow-hidden bg-slate-900 ${className}`}>
      <Motion
        {...props}
        effect="backgroundZoom"
        duration={12000}
        className="absolute inset-0 -z-10"
      >
        <Photo src={src} alt={alt} />
      </Motion>
      <div className="absolute inset-0 -z-10 bg-white/80" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-12">{children}</div>
    </section>
  );
}
