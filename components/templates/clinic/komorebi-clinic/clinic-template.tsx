import Image from "next/image";
import { SiteNav } from "../../shared/site-nav";
import { LocalForm } from "../../shared/local-form";
import "./komorebi-clinic.css";

export function ClinicTemplate() {
  return (
    <div id="top" className={`pt-template pt-komorebi-clinic`}>
      <div className="pt-clinicTopline">
        内科・生活習慣病のご相談 <span>診療は予約優先です</span>
      </div>
      <SiteNav
        brand={
          <span className="pt-clinicBrand">
            <span aria-hidden="true">＋</span> こもれび内科
          </span>
        }
        links={[
          { label: "診療案内", href: "#care" },
          { label: "医師紹介", href: "#doctor" },
          { label: "初めての方へ", href: "#first" },
          { label: "アクセス", href: "#access" },
        ]}
        action={{ label: "診療予約", href: "#reservation" }}
      />
      <main id="main-content">
        <section className="pt-clinicHero">
          <Image
            src="/templates/komorebi-clinic/images/waiting.webp"
            alt="木の肘掛けと緑色の椅子が並ぶ、明るい医療施設の待合スペース"
            width={1600}
            height={1200}
            priority
          />
          <div>
            <p>いつもの毎日に、身近なかかりつけ医を。</p>
            <h1>
              小さな不安も、
              <br />
              話せる場所に。
            </h1>
            <p>
              からだのことを、気軽に相談できる。
              <br />
              一人ひとりの暮らしに寄り添う診療を。
            </p>
          </div>
        </section>
        <section className={`pt-section pt-clinicSchedule`} id="hours">
          <div>
            <h2>診療時間</h2>
            <p>受付は診療終了の30分前まで</p>
            <table>
              <caption className="pt-srOnly">曜日別の診療時間</caption>
              <thead>
                <tr>
                  <th scope="col">診療時間</th>
                  {["月", "火", "水", "木", "金", "土", "日"].map((d) => (
                    <th scope="col" key={d}>
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">9:00–12:30</th>
                  {[true, true, false, true, true, true, false].map((yes, i) => (
                    <td key={i}>
                      <span aria-label={yes ? "診療あり" : "休診"}>{yes ? "○" : "—"}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">14:30–18:00</th>
                  {[true, true, false, true, true, false, false].map((yes, i) => (
                    <td key={i}>
                      <span aria-label={yes ? "診療あり" : "休診"}>{yes ? "○" : "—"}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p>休診日：水曜・日曜・祝日、土曜午後</p>
          </div>
          <div className="pt-clinicQuick">
            <h2>受診をお考えの方へ</h2>
            <a href="#reservation" className="pt-button">
              診療を予約する
            </a>
            <a href="#first" className="pt-textLink">
              初診時の持ち物・受診の流れ
            </a>
            <p>
              発熱・せきなどの症状がある方は、
              <br />
              予約時に症状をお知らせください。
            </p>
          </div>
        </section>
        <section className={`pt-section pt-clinicNews`}>
          <h2>お知らせ</h2>
          <details>
            <summary>
              <time>2026.11.16</time> 年末年始の診療について
            </summary>
            <p>12月29日から1月4日は休診いたします。定期受診のご予定はお早めにご確認ください。</p>
          </details>
          <details>
            <summary>
              <time>2026.10.01</time> ご来院時のお願い
            </summary>
            <p>マイナ保険証または資格確認書、お薬手帳をお持ちください。</p>
          </details>
        </section>
        <section id="care" className="pt-clinicCare">
          <div className="pt-section">
            <p className="pt-eyebrow">診療案内</p>
            <h2>
              気になることから、
              <br />
              ご相談ください。
            </h2>
            <div className="pt-careGrid">
              {[
                ["内科", "発熱、せき、頭痛、腹痛など、日常の体調の変化について診察します。"],
                [
                  "生活習慣病",
                  "血圧や血糖値、コレステロールなど、健診で気になった数値のご相談に対応します。",
                ],
                [
                  "健康診断・予防接種",
                  "健診や予防接種の内容、日程については、事前にお問い合わせください。",
                ],
              ].map(([title, text]) => (
                <article key={title}>
                  <span className="pt-careIcon" aria-hidden="true">
                    ＋
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#reservation">この診療について相談する</a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="doctor" className={`pt-section pt-doctorSection`}>
          <div className="pt-doctorName">
            <p>院長</p>
            <h2>森田 直子</h2>
            <p>内科担当</p>
          </div>
          <div>
            <p className="pt-eyebrow">医師紹介</p>
            <h2>
              話を聞くことから、
              <br />
              診療をはじめます。
            </h2>
            <p>
              症状だけでなく、普段の暮らしや気になっていることもお聞かせください。検査や治療の選択肢をわかりやすくお伝えし、無理なく続けられる方法を一緒に考えます。
            </p>
            <p>体調に変化があったとき、最初に思い浮かべていただける場所を目指しています。</p>
          </div>
        </section>
        <section id="first" className={`pt-section pt-firstVisit`}>
          <h2>初めて受診される方へ</h2>
          <ol>
            <li>
              <h3>ご予約</h3>
              <p>ご希望の日と診療内容を、下のフォームでご確認いただけます。</p>
            </li>
            <li>
              <h3>ご来院・受付</h3>
              <p>マイナ保険証または資格確認書、お薬手帳をお持ちください。</p>
            </li>
            <li>
              <h3>問診・診察</h3>
              <p>いつから、どのような症状があるか、わかる範囲でお聞かせください。</p>
            </li>
          </ol>
        </section>
        <section id="access" className="pt-clinicAccess">
          <div className="pt-section">
            <div>
              <p className="pt-eyebrow">アクセス</p>
              <h2>こもれび内科</h2>
              <p>
                緑野駅 東口から徒歩3分
                <br />
                緑野市桜町1-2-3 桜町メディカル1階
              </p>
              <p>
                ベビーカーや車いすをご利用の方は、
                <br />
                来院時のサポートについてご相談ください。
              </p>
            </div>
            <div className="pt-accessInfo">
              <h3>診療・来院のご案内</h3>
              <dl className="pt-definitionList">
                <div>
                  <dt>診療科</dt>
                  <dd>内科</dd>
                </div>
                <div>
                  <dt>受付</dt>
                  <dd>診療終了の30分前まで</dd>
                </div>
                <div>
                  <dt>休診</dt>
                  <dd>水曜・日曜・祝日、土曜午後</dd>
                </div>
              </dl>
              <a href="#hours" className="pt-textLink">
                診療時間を確認する
              </a>
            </div>
          </div>
        </section>
        <section id="reservation" className={`pt-section pt-contactSection`}>
          <div>
            <p className="pt-eyebrow">診療予約</p>
            <h2>ご希望の診療をお選びください。</h2>
            <p>
              気になる症状や受診についてのご質問も
              <br />
              こちらで入力できます。
            </p>
          </div>
          <LocalForm mode="clinic" />
        </section>
      </main>
      <footer className="pt-clinicFooter">
        <strong>＋ こもれび内科</strong>
        <nav aria-label="フッターナビゲーション">
          <a href="#care">診療案内</a>
          <a href="#hours">診療時間</a>
          <a href="#first">初めての方へ</a>
          <a href="#reservation">診療予約</a>
        </nav>
        <small>© こもれび内科</small>
      </footer>
    </div>
  );
}
