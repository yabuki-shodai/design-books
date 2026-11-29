"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import "./education-hero.css";

/**
 * 社会人講座・入学相談
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: education-hero.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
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

type HeroImageProps = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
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

function EducationHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-education ${props.className ?? ""}`}>
        <div className="hj-education-intro">
          <HeroCopy {...props} />
          <div className="hj-education-date">{props.children}</div>
        </div>
        <div className="hj-education-photo">
          <HeroPhoto {...props} />
        </div>
      </section>
    </div>
  );
}

const samples = {
  corporate: {
    title: (
      <>
        建物をつくる。
        <br />
        街と、歩んでいく。
      </>
    ),
    subtitle: "青葉建設株式会社",
    news: { date: "2026-11-01", text: "本社事務所の移転について" },
  },
  "corporate-message": {
    title: (
      <>
        経理も、採用も。
        <br />
        相談は、顔を見て。
      </>
    ),
    subtitle: "中小企業の経営相談",
    description: "事業計画から日々の経理まで。顔の見える距離で、お手伝いします。",
  },
  manufacturing: {
    title: (
      <>
        一枚の金属から、
        <br />
        必要なかたちへ。
      </>
    ),
    subtitle: "坂本製作所",
    description: "金属プレス加工・金型設計製作",
  },
  recruitment: {
    title: (
      <>
        となりで働く、
        <br />
        次の仲間へ。
      </>
    ),
    subtitle: "青葉商事 採用情報",
    description: "新卒採用・キャリア採用",
  },
  "real-estate": {
    title: (
      <>
        庭と暮らす、
        <br />
        木の住まい。
      </>
    ),
    subtitle: "住まいの相談室",
    description: "新築・リフォームのご相談",
  },
  healthcare: {
    title: (
      <>
        いつもの不調も、
        <br />
        気になることも。
      </>
    ),
    subtitle: "あおば内科クリニック",
    description: "内科・循環器内科",
  },
  education: {
    title: (
      <>
        学びたいことを、
        <br />
        見つけに行こう。
      </>
    ),
    subtitle: "あおばビジネススクール",
    description: "社会人のための夜間・週末講座",
  },
  hotel: {
    title: (
      <>
        庭を眺めて、
        <br />
        ひと息。
      </>
    ),
    subtitle: "宿 こもれび",
  },
  restaurant: {
    title: (
      <>
        一杯に、
        <br />
        まっすぐ。
      </>
    ),
    subtitle: "麺処 こかげ",
    description: "昼 11:30–14:30　夜 17:30–20:30",
  },
  "product-launch": {
    title: (
      <>
        好きな音と、
        <br />
        出かけよう。
      </>
    ),
    subtitle: "ワイヤレスヘッドホン",
    description: "軽いつけ心地の、オーバーイヤーモデル。",
  },
};

const photos = {
  architecture: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/architecture.jpg",
    imageAlt: "空に向かって伸びる建築物",
  },
  factory: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/factory.jpg",
    imageAlt: "プレス機を備えた製造設備",
  },
  people: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/colleagues.jpg",
    imageAlt: "資料を囲み、職場で話し合う人たち",
  },
  house: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/house.jpg",
    imageAlt: "庭の緑に囲まれた日本家屋",
  },
  ryokan: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/shoji-room.jpg",
    imageAlt: "障子越しに紅葉と庭を望む、静かな和室",
  },
  classroom: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/classroom.jpg",
    imageAlt: "教室で課題に取り組む受講生たち",
  },
  product: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/product.jpg",
    imageAlt: "白いワイヤレスヘッドホン",
  },
  travel: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/travel.jpg",
    imageAlt: "木々の向こうに見える富士山",
  },
};

function EducationHeroPreview() {
  return (
    <EducationHero {...samples["education"]} {...photos.classroom}>
      <p>
        入学相談会
        <br />
        <strong>12.12</strong> 土曜日
        <br />
        オンラインでも参加できます
      </p>
    </EducationHero>
  );
}

export { EducationHero };
export { EducationHeroPreview as Example };
