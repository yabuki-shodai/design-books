"use client";

import { type ReactNode, useRef, useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import "./product-launch-hero.css";

/**
 * 商品紹介・製品ビジュアル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: product-launch-hero.css を同じ階層に配置。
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

function ProductLaunchHero(
  props: HeroProps &
    HeroImageProps & {
      productName?: string;
      price?: string;
    },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-product ${props.className ?? ""}`}>
        <div className="hj-product-copy">
          <HeroCopy {...props} />
          <div className="hj-product-spec">
            <p>{props.productName}</p>
            <p>{props.price}</p>
            {props.children}
          </div>
        </div>
        <div className="hj-product-photo">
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

function DemoAction({
  label,
  title,
  description,
  form = false,
}: {
  label: string;
  title: string;
  description: string;
  form?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }
  return (
    <>
      <button
        className="hj-demo-action"
        type="button"
        onClick={() => {
          setDone(false);
          ref.current?.showModal();
        }}
      >
        {label}
        <span aria-hidden="true">→</span>
      </button>
      <dialog className="hj-dialog" ref={ref} aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
        {form && !done && (
          <form onSubmit={submit}>
            <label>
              お名前
              <input
                required
                name="name"
                autoComplete="name"
                pattern={".*\\S.*"}
                title="空白以外のお名前を入力してください"
              />
            </label>
            <label>
              メールアドレス
              <input required name="email" type="email" autoComplete="email" />
            </label>
            <button type="submit">内容を確認する</button>
          </form>
        )}
        {done && <p role="status">入力内容を確認しました。送信・予約は行われません。</p>}
        <form method="dialog">
          <button type="submit" autoFocus>
            閉じる
          </button>
        </form>
      </dialog>
    </>
  );
}

function SampleAction({
  label,
  title,
  description,
  form = false,
  staticPreview = false,
}: {
  label: string;
  title: string;
  description: string;
  form?: boolean;
  staticPreview?: boolean;
}) {
  return staticPreview ? (
    <span className="hj-demo-action">
      {label}
      <span aria-hidden="true">→</span>
    </span>
  ) : (
    <DemoAction label={label} title={title} description={description} form={form} />
  );
}

function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <ProductLaunchHero
      {...samples["product-launch"]}
      {...photos.product}
      productName="ワイヤレスヘッドホン H-01"
      price="12,800円（税込）"
    >
      <SampleAction
        staticPreview={staticPreview}
        label="製品仕様を見る"
        title="H-01 製品仕様"
        description="オーバーイヤー型・ワイヤレス接続。製品と仕様はデザイン確認用の架空のものです。"
      />
    </ProductLaunchHero>
  );
}

function ProductLaunchHeroPreview() {
  return <Sample />;
}

export { ProductLaunchHero };
export { ProductLaunchHeroPreview as Example };
