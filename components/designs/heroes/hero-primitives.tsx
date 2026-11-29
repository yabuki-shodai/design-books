"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import "./hero-primitives.css";

/**
 * hero-primitives.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: hero-primitives.css を同じ階層に配置。
 */

type HeroAction =
  | {
      label: string;
      href: string;
      download?: boolean;
    }
  | {
      label: string;
      onClick: () => void;
    };

type HeroProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  primaryAction?: HeroAction;
  className?: string;
  children?: ReactNode;
};

function HeroTitle({ title, headingLevel = 1 }: HeroProps) {
  const Tag = `h${headingLevel}` as const;
  return <Tag className="hj-title">{title}</Tag>;
}

function HeroActions({ primaryAction: a }: Pick<HeroProps, "primaryAction">) {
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

function HeroCopy(props: HeroProps) {
  return (
    <div className="hj-copy">
      {props.subtitle && <p className="hj-caption">{props.subtitle}</p>}
      <HeroTitle {...props} />
      {props.description && <p className="hj-description">{props.description}</p>}
      <HeroActions primaryAction={props.primaryAction} />
    </div>
  );
}

type HeroImageProps = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
};

function HeroPhoto({ imageSrc, imageAlt, imagePosition }: HeroImageProps) {
  return (
    <Image
      className="hj-photo"
      src={imageSrc}
      alt={imageAlt}
      width={1440}
      height={960}
      sizes="(max-width: 700px) 100vw, 80vw"
      style={{ objectPosition: imagePosition }}
      unoptimized
    />
  );
}

type HeroNewsItem = {
  date: string;
  text: string;
};

function HeroNews({ news }: { news: HeroNewsItem }) {
  return (
    <div className="hj-news">
      <time dateTime={news.date}>{news.date.replaceAll("-", ".")}</time>
      <p>{news.text}</p>
    </div>
  );
}

export { HeroTitle };
export { HeroCopy };
export { HeroActions };
export { HeroPhoto };
export { HeroNews };
export type { HeroAction };
export type { HeroProps };
export type { HeroImageProps };
export type { HeroNewsItem };
