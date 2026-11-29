"use client";

import { type ReactNode, useRef, useId, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./healthcare-hero.css";

/**
 * クリニック・診察写真と予約
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: healthcare-hero.css を同じ階層に配置。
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

function HealthcareHero(
  props: HeroProps &
    HeroImageProps & {
      reservation?: ReactNode;
      phone?: ReactNode;
      access?: ReactNode;
    },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-healthcare ${props.className ?? ""}`}>
        <div className="hj-clinic-main">
          <div className="hj-clinic-photo">
            <HeroPhoto {...props} />
          </div>
          <div className="hj-clinic-copy">
            <HeroCopy {...props} />
            <div className="hj-clinic-actions">
              {props.reservation}
              {props.phone}
            </div>
            {props.access}
          </div>
        </div>
        <div className="hj-clinic-guide">{props.children}</div>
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
    <HealthcareHero
      {...samples.healthcare}
      imageSrc="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/consultation-care.jpg"
      imageAlt="血圧計をつけた患者に、医師が説明する診察室の様子"
      reservation={
        <SampleAction
          staticPreview={staticPreview}
          label="Web予約"
          title="診療予約"
          description="ご連絡先の入力を確認できます。実際の予約は行いません。"
          form
        />
      }
      phone={
        <SampleAction
          staticPreview={staticPreview}
          label="電話予約のご案内"
          title="電話予約"
          description="実際の電話番号は掲載していません。再利用時に医療機関の番号を設定してください。"
        />
      }
      access={<p className="hj-clinic-location">あおば駅 徒歩3分 ／ 初診の方もご相談ください</p>}
    >
      <div className="hj-clinic-hours">
        <h2>診療時間</h2>
        <table>
          <caption className="sr-only">外来診療の受付時間</caption>
          <thead>
            <tr>
              <th scope="col">受付時間</th>
              <th scope="col">月・火・木・金</th>
              <th scope="col">水・土</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">9:00–12:30</th>
              <td>○</td>
              <td>○</td>
            </tr>
            <tr>
              <th scope="row">15:00–18:00</th>
              <td>○</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="hj-clinic-foot">
        休診：日曜・祝日
        <br />
        保険証またはマイナンバーカード、
        <br />
        お薬手帳をお持ちください。
      </p>
    </HealthcareHero>
  );
}

function HealthcareHeroPreview() {
  return <Sample />;
}

export { HealthcareHero };
export { HealthcareHeroPreview as Example };
