import Image from "next/image";
import { SiteNav } from "../../shared/site-nav";
import { LocalForm } from "../../shared/local-form";
import { RestaurantMenu } from "./menu";
import "./men-to-dashi-ito.css";

export function RestaurantTemplate() {
  return (
    <div id="top" className={`pt-template pt-men-to-dashi-ito`}>
      <SiteNav
        brand={
          <span className="pt-restaurantLogo">
            <small>麺とだし</small>いと
          </span>
        }
        links={[
          { label: "いとのこと", href: "#story" },
          { label: "お品書き", href: "#menu" },
          { label: "店内のご案内", href: "#space" },
          { label: "店舗情報", href: "#access" },
        ]}
        action={{ label: "お席のご相談", href: "#reservation" }}
      />
      <main id="main-content">
        <section className="pt-restaurantHero">
          <Image
            src="/templates/men-to-dashi-ito/images/noodles.webp"
            alt="青ねぎ、海苔、卵黄を添えただしのまぜそば"
            width={1440}
            height={960}
            priority
          />
          <div className="pt-restaurantHeroCopy">
            <p>麺とだし　いと</p>
            <h1>
              だしの香りに、
              <br />
              心ほどける。
            </h1>
          </div>
          <p className="pt-restaurantHeroBottom">今日も、一杯をていねいに。</p>
        </section>
        <section id="story" className={`pt-section pt-restaurantStory`}>
          <h2>
            いつもの日にも、
            <br />
            ちょっと、いい時間を。
          </h2>
          <div>
            <p>
              湯気の向こうに、ふわりとだしの香り。
              <br />
              一口すすれば、素材の味わいがゆっくり広がる。
            </p>
            <p>
              鰹と昆布から引くだし、麺の歯ざわり、
              <br />
              旬の野菜の甘み。ひとつずつを大切に、
              <br />
              毎日食べたくなる一杯をつくっています。
            </p>
            <p>
              おひとりで、気の合う人と。
              <br />
              肩の力を抜いて、お過ごしください。
            </p>
          </div>
        </section>
        <section id="menu" className="pt-restaurantMenuSection">
          <div className="pt-section">
            <div className="pt-restaurantSectionTitle">
              <p>季節とともに、味わう。</p>
              <h2>お品書き</h2>
            </div>
            <div className="pt-restaurantMenuLayout">
              <Image
                src="/templates/men-to-dashi-ito/images/noodles.webp"
                alt="器いっぱいのまぜそば。卵黄と薬味を混ぜていただきます"
                width={900}
                height={1100}
                loading="lazy"
              />
              <RestaurantMenu />
            </div>
          </div>
        </section>
        <section id="space" className="pt-restaurantSpace">
          <Image
            src="/templates/men-to-dashi-ito/images/room.webp"
            alt="障子越しに庭を望む、畳敷きの落ち着いた和室"
            width={1440}
            height={960}
            loading="lazy"
          />
          <div>
            <p>店内のご案内</p>
            <h2>
              庭を眺めて、
              <br />
              ゆっくり、ひと息。
            </h2>
            <p>
              木のぬくもりと、障子から差し込む光。
              <br />
              お食事と一緒に、この場所の時間も
              <br />
              楽しんでいただけたら。
            </p>
            <p>お座敷をご希望の方は、ご相談ください。</p>
          </div>
        </section>
        <section className={`pt-section pt-restaurantNews`}>
          <h2>お知らせ</h2>
          <details>
            <summary>
              <time>2026.11.15</time> 冬のお品書きについて
            </summary>
            <p>
              温かいだしと冬野菜を使ったお食事をご用意しています。内容は店頭でご案内いたします。
            </p>
          </details>
          <details>
            <summary>
              <time>2026.11.01</time> お席のご相談について
            </summary>
            <p>
              4名様までのお席のご相談を受け付けています。お座敷をご希望の場合は、その旨をお知らせください。
            </p>
          </details>
        </section>
        <section id="access" className={`pt-section pt-restaurantAccess`}>
          <div>
            <p>店舗情報</p>
            <h2 className="pt-restaurantAccessLogo">麺とだし　いと</h2>
            <p>季節のだしと、麺と、小さなごはん。</p>
          </div>
          <dl className="pt-definitionList">
            <div>
              <dt>営業時間</dt>
              <dd>
                11:30–15:00 / 17:30–21:00
                <br />
                ラストオーダー 各30分前
              </dd>
            </div>
            <div>
              <dt>定休日</dt>
              <dd>火曜日・第2水曜日</dd>
            </div>
            <div>
              <dt>アクセス</dt>
              <dd>
                緑野駅 南口から徒歩5分
                <br />
                緑野市本町2-8-1
              </dd>
            </div>
            <div>
              <dt>お席について</dt>
              <dd>
                テーブル席・お座敷
                <br />
                店内は全席禁煙です
              </dd>
            </div>
          </dl>
        </section>
        <section id="reservation" className={`pt-section pt-contactSection`}>
          <div>
            <p>お席のご相談</p>
            <h2>ご来店を、お待ちしています。</h2>
            <p>
              お食事のご予定やお席について、
              <br />
              お気軽にご相談ください。
            </p>
          </div>
          <LocalForm mode="restaurant" />
        </section>
      </main>
      <footer className="pt-restaurantFooter">
        <a href="#top" className="pt-restaurantLogo">
          <small>麺とだし</small>いと
        </a>
        <nav aria-label="フッターナビゲーション">
          <a href="#story">いとのこと</a>
          <a href="#menu">お品書き</a>
          <a href="#access">店舗情報</a>
          <a href="#reservation">お席のご相談</a>
        </nav>
        <small>© 麺とだし いと</small>
      </footer>
    </div>
  );
}
