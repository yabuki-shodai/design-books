"use client";

import { type ReactNode, useRef, useId, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./announcement-hero.css";

/**
 * 観光・季節のお知らせ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: announcement-hero.css を同じ階層に配置。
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

type HeroNewsItem = {
  date: string;
  text: string;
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

function HeroNews({ news }: { news: HeroNewsItem }) {
  return (
    <div className="hj-news">
      <time dateTime={news.date}>{news.date.replaceAll("-", ".")}</time>
      <p>{news.text}</p>
    </div>
  );
}

function AnnouncementHero(
  props: HeroProps &
    HeroImageProps & {
      news: HeroNewsItem;
    },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-announcement ${props.className ?? ""}`}>
        <div className="hj-announcement-main">
          <HeroPhoto {...props} />
          <div className="hj-announcement-copy">
            <HeroCopy {...props} />
            {props.children}
          </div>
        </div>
        <HeroNews news={props.news} />
      </section>
    </div>
  );
}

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
    <AnnouncementHero
      title={
        <>
          週末は、
          <br />
          富士のふもとへ。
        </>
      }
      subtitle="富士の旅案内"
      description="山を眺めて、まちを歩く。"
      {...photos.travel}
      news={{ date: "2026-11-01", text: "秋の散策コースをご紹介します。" }}
      primaryAction={undefined}
    >
      <SampleAction
        staticPreview={staticPreview}
        label="散策コースを探す"
        title="富士の散策コース"
        description="湖畔の散歩、まち歩き、展望スポットなどの特集に利用できます。"
      />
    </AnnouncementHero>
  );
}

function AnnouncementHeroPreview() {
  return <Sample />;
}

export { AnnouncementHero };
export { AnnouncementHeroPreview as Example };
