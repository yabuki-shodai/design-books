"use client";

import { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import "./corporate-message-hero.css";

/**
 * 経営相談・写真とメッセージ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: corporate-message-hero.css を同じ階層に配置。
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

function CorporateMessageHero(props: HeroProps & HeroImageProps) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-message ${props.className ?? ""}`}>
        <div className="hj-message-top">
          <HeroCopy {...props} />
          <div className="hj-message-detail">{props.children}</div>
        </div>
        <div className="hj-message-photo">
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

function CorporateMessageHeroPreview() {
  return (
    <CorporateMessageHero
      {...samples["corporate-message"]}
      {...{
        imageSrc:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/meeting.jpg",
        imageAlt: "明るいオフィスで資料を確認する人たち",
      }}
    >
      <p>
        創業・事業計画
        <br />
        経理・労務
        <br />
        事業承継
      </p>
    </CorporateMessageHero>
  );
}

export { CorporateMessageHero };
export { CorporateMessageHeroPreview as Example };
