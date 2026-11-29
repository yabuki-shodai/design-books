import Image from "next/image";
import { SiteNav } from "../../shared/site-nav";
import { LocalForm } from "../../shared/local-form";
import "./tsumugi-kikaku.css";

export function CorporateTemplate() {
  return (
    <div id="top" className={`pt-template pt-tsumugi-kikaku`}>
      <SiteNav
        brand={
          <>
            <span className="pt-corporateMark" aria-hidden="true">
              紬
            </span>
            <span>紬企画株式会社</span>
          </>
        }
        links={[
          { label: "私たちについて", href: "#about" },
          { label: "事業紹介", href: "#business" },
          { label: "お知らせ", href: "#news" },
          { label: "採用情報", href: "#recruit" },
        ]}
        action={{ label: "お問い合わせ", href: "#contact" }}
      />
      <main id="main-content">
        <section className="pt-corporateHero" aria-labelledby="corporate-heading">
          <div className="pt-corporateHeadline">
            <p>地域と企業の、これからをつくる。</p>
            <h1 id="corporate-heading">
              人をつなぐ。
              <br />
              まちの可能性を、
              <br />
              ひらく。
            </h1>
            <a href="#business" className="pt-textLink">
              私たちの事業を知る
            </a>
          </div>
          <Image
            src="/templates/tsumugi-kikaku/images/building.webp"
            alt="空に向かって立ち上がる、明るい外壁のオフィスビル"
            width={1440}
            height={960}
            priority
            className="pt-corporateHeroImage"
          />
        </section>
        <section id="news" className={`pt-section pt-newsStrip`}>
          <h2>お知らせ</h2>
          <div className="pt-newsList">
            {[
              ["2026.11.20", "企業情報", "冬季休業期間のご案内"],
              ["2026.11.05", "事業活動", "地域の事業者と、これからの働く場所を考える"],
              ["2026.10.15", "採用情報", "企画・運営スタッフの募集について"],
            ].map(([date, type, title]) => (
              <details key={date}>
                <summary>
                  <time>{date}</time>
                  <span>{type}</span>
                  <strong>{title}</strong>
                </summary>
                <p>
                  {title.includes("休業")
                    ? "12月29日から1月4日まで休業いたします。期間中のお問い合わせは、1月5日以降に順次対応いたします。"
                    : title.includes("募集")
                      ? "地域の課題に向き合う企画・運営の仲間を募集しています。下記の採用情報をご確認ください。"
                      : "地域の事業者と意見を交わし、働く場所の課題や、今後必要になる環境について考えました。"}
                </p>
              </details>
            ))}
          </div>
        </section>
        <section id="about" className={`pt-section pt-corporateAbout`}>
          <div>
            <p className="pt-eyebrow">私たちについて</p>
            <h2>
              一つひとつの対話から、
              <br />
              次の風景が生まれる。
            </h2>
          </div>
          <div>
            <p>
              仕事のこと、暮らしのこと、まちのこと。
              <br />
              その場所にいる人の声に、まず耳を傾ける。
            </p>
            <p>
              紬企画は、企業と地域の間に立ち、場所づくりから事業の運営までを一緒に考える会社です。目の前の課題を丁寧にほどき、長く続く仕組みへと育てていきます。
            </p>
          </div>
        </section>
        <section id="business" className="pt-corporateBusiness">
          <div className="pt-section">
            <p className="pt-eyebrow">事業紹介</p>
            <h2>
              つくる。
              <br />
              その先まで、ともに。
            </h2>
            <div className="pt-businessLayout">
              <Image
                src="/templates/tsumugi-kikaku/images/team.webp"
                alt="オフィスで資料を見ながら意見を交わす企画チーム"
                width={1000}
                height={800}
                loading="lazy"
              />
              <div>
                {[
                  [
                    "地域・事業企画",
                    "地域の資源と企業の強みを見つめ直し、新たな事業のかたちを考えます。",
                  ],
                  [
                    "空間・拠点づくり",
                    "働く人、訪れる人の動線から考える、居心地のよい場所づくり。",
                  ],
                  ["運営・伴走支援", "立ち上げて終わりにせず、日々の運営を通して事業を育てます。"],
                ].map(([title, text]) => (
                  <article key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="company" className={`pt-section pt-companySection`}>
          <div>
            <p className="pt-eyebrow">会社概要</p>
            <h2>
              地域に根ざし、
              <br />
              未来へつなぐ。
            </h2>
          </div>
          <dl className="pt-definitionList">
            <div>
              <dt>会社名</dt>
              <dd>紬企画株式会社</dd>
            </div>
            <div>
              <dt>事業内容</dt>
              <dd>地域・事業企画、空間企画、運営支援</dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>緑野市本町1-6-2</dd>
            </div>
            <div>
              <dt>ご相談窓口</dt>
              <dd>下記お問い合わせフォーム</dd>
            </div>
          </dl>
        </section>
        <section id="recruit" className="pt-recruitBand">
          <div>
            <p>採用情報</p>
            <h2>
              まちのこれからを、
              <br />
              自分の仕事に。
            </h2>
            <p>
              企画・運営スタッフを募集しています。
              <br />
              地域に向き合う仕事に関心のある方へ。
            </p>
            <a className="pt-button" href="#contact">
              採用について相談する
            </a>
          </div>
          <Image
            src="/templates/tsumugi-kikaku/images/team.webp"
            alt="資料を囲み、一緒に仕事を進めるメンバー"
            width={1000}
            height={800}
            loading="lazy"
          />
        </section>
        <section id="contact" className={`pt-section pt-contactSection`}>
          <div>
            <p className="pt-eyebrow">お問い合わせ</p>
            <h2>
              まずは、
              <br />
              お話ししませんか。
            </h2>
            <p>
              事業のご相談、協業、採用について。
              <br />
              お聞かせいただくことから始めます。
            </p>
          </div>
          <LocalForm />
        </section>
      </main>
      <footer className="pt-corporateFooter">
        <strong>紬企画株式会社</strong>
        <nav aria-label="フッターナビゲーション">
          <a href="#about">私たちについて</a>
          <a href="#business">事業紹介</a>
          <a href="#company">会社概要</a>
          <a href="#contact">お問い合わせ</a>
        </nav>
        <small>© 紬企画株式会社</small>
      </footer>
    </div>
  );
}
