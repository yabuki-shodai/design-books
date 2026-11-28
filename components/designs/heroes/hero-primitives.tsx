import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import "./heroes.css";
export type HeroAction =
  { label: string; href: string; download?: boolean } | { label: string; onClick: () => void };
export type HeroProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  primaryAction?: HeroAction;
  className?: string;
  children?: ReactNode;
};
export type HeroImageProps = { imageSrc: string; imageAlt: string; imagePosition?: string };
export function HeroTitle({ title, headingLevel = 1 }: HeroProps) {
  const Tag = `h${headingLevel}` as const;
  return <Tag className="hj-title">{title}</Tag>;
}
export function HeroCopy(props: HeroProps) {
  return (
    <div className="hj-copy">
      {props.subtitle && <p className="hj-caption">{props.subtitle}</p>}
      <HeroTitle {...props} />
      {props.description && <p className="hj-description">{props.description}</p>}
      <HeroActions primaryAction={props.primaryAction} />
    </div>
  );
}
export function HeroActions({ primaryAction: a }: Pick<HeroProps, "primaryAction">) {
  return (
    a && (
      <div className="hj-actions">
        {"href" in a ? (
          <a href={a.href} download={a.download} className="hj-link">
            {a.label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        ) : (
          <button type="button" onClick={a.onClick} className="hj-link">
            {a.label}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    )
  );
}
export function HeroPhoto({ imageSrc, imageAlt, imagePosition }: HeroImageProps) {
  return (
    <Image
      className="hj-photo"
      src={imageSrc}
      alt={imageAlt}
      width={1440}
      height={960}
      sizes="(max-width: 700px) 100vw, 80vw"
      style={{ objectPosition: imagePosition }}
    />
  );
}
export type HeroNewsItem = { date: string; text: string };
export function HeroNews({ news }: { news: HeroNewsItem }) {
  return (
    <div className="hj-news">
      <time dateTime={news.date}>{news.date.replaceAll("-", ".")}</time>
      <p>{news.text}</p>
    </div>
  );
}
