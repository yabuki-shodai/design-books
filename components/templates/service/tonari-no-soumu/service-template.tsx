import Image from "next/image";
import { FaqAccordion } from "@/components/designs/accordions/faq-accordion";
import { SiteNav } from "../../shared/site-nav";
import { LocalForm } from "../../shared/local-form";
import "./tonari-no-soumu.css";

export function ServiceTemplate() {
  return (
    <div id="top" className={`pt-template pt-tonari-no-soumu`}>
      <SiteNav
        brand={
          <span className="pt-serviceBrand">
            となりの総務<span>小さな会社の業務サポート</span>
          </span>
        }
        links={[
          { label: "できること", href: "#features" },
          { label: "ご利用の流れ", href: "#flow" },
          { label: "料金", href: "#pricing" },
          { label: "よくある質問", href: "#faq" },
        ]}
        action={{ label: "相談してみる", href: "#contact" }}
      />
      <main id="main-content">
        <section className="pt-serviceHero">
          <div className="pt-serviceHeroTitle">
            <p>請求書の整理から、毎月の事務まで。</p>
            <h1>
              「誰かに頼みたい」に、
              <br />
              <em>となりで応える。</em>
            </h1>
            <p>
              専任の担当者を採用するほどではない。
              <br />
              でも、ひとりで抱えるには少し多い。
              <br />
              そんな会社の総務・事務を、必要な分だけお手伝いします。
            </p>
            <a href="#contact" className="pt-button">
              業務について相談する
            </a>
            <a href="#pricing" className="pt-textLink">
              料金を見る
            </a>
          </div>
          <div className="pt-serviceDesk">
            <div className="pt-deskHeading">今月のお手伝い</div>
            <div>
              <span className="pt-checkmark">✓</span>
              <p>
                請求書の整理<small>月末の書類を、ひとまとめに。</small>
              </p>
              <span>完了</span>
            </div>
            <div>
              <span className="pt-checkmark">✓</span>
              <p>
                勤怠データの確認<small>抜け漏れを、ひとつずつ確認。</small>
              </p>
              <span>完了</span>
            </div>
            <div>
              <span className="pt-deskPending">・</span>
              <p>
                備品の発注リスト作成<small>来月の準備も、早めに。</small>
              </p>
              <span>対応中</span>
            </div>
            <p className="pt-deskNote">やることが整うと、本業に集中できる。</p>
          </div>
        </section>
        <section className="pt-serviceProblem">
          <div className="pt-section">
            <h2>つい後回しになる仕事、ありませんか。</h2>
            <ul>
              <li>月末になると、事務作業で手がいっぱい。</li>
              <li>担当者しかわからない業務が増えている。</li>
              <li>必要なときだけ、誰かの手を借りたい。</li>
            </ul>
            <p>その仕事、一緒に整理するところから始めます。</p>
          </div>
        </section>
        <section id="features" className={`pt-section pt-serviceFeatures`}>
          <p className="pt-eyebrow">となりの総務にできること</p>
          <h2>
            日々の「こまった」を、
            <br />
            いつもの「おまかせ」に。
          </h2>
          <div className="pt-serviceFeatureRows">
            {[
              [
                "書類・データを整える",
                "請求書や領収書の整理、データ入力、書類のファイリング。散らばりがちな情報を、使いやすい状態に整えます。",
                "請求書整理 / データ入力 / 書類管理",
              ],
              [
                "毎月の業務を支える",
                "勤怠データの取りまとめ、備品管理、郵送物の準備。繰り返し発生する仕事を、決まった手順で進めます。",
                "勤怠集計 / 備品管理 / 発送準備",
              ],
              [
                "続けられる仕組みをつくる",
                "作業の手順書やチェックリストを作成。担当者が変わっても引き継げるよう、業務の見える化をお手伝いします。",
                "手順書作成 / 業務整理 / 引き継ぎ支援",
              ],
            ].map(([title, text, detail]) => (
              <article key={title}>
                <h3>{title}</h3>
                <div>
                  <p>{text}</p>
                  <p className="pt-featureDetail">{detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="pt-serviceScope">
            税務申告・法律相談など、資格が必要な専門業務は対象外です。
          </p>
        </section>
        <section id="cases" className="pt-serviceCase">
          <div className="pt-section">
            <Image
              src="/templates/tonari-no-soumu/images/meeting.webp"
              alt="机に資料を広げて、業務の進め方を相談する人たち"
              width={1200}
              height={900}
              loading="lazy"
            />
            <div>
              <p className="pt-eyebrow">導入イメージ</p>
              <h2>
                月末の事務を整理して、
                <br />
                次の仕事へ。
              </h2>
              <p>少人数の設計事務所の場合</p>
              <p>
                日々届く請求書を共有フォルダへ。担当スタッフが整理し、確認が必要なものを一覧にまとめます。月末は一覧を確認する流れに整えます。
              </p>
              <p>ご依頼の例：請求書整理・経費データ入力・書類管理</p>
            </div>
          </div>
        </section>
        <section id="flow" className={`pt-section pt-serviceFlow`}>
          <h2>ご利用の流れ</h2>
          <ol>
            <li>
              <span>ご相談</span>
              <p>困っていることをお聞かせください。業務内容と作業量を整理します。</p>
            </li>
            <li>
              <span>進め方のご提案</span>
              <p>お手伝いする範囲と連絡方法、料金をご案内します。</p>
            </li>
            <li>
              <span>お手伝い開始</span>
              <p>担当者が業務を進め、定期的に内容を振り返ります。</p>
            </li>
          </ol>
        </section>
        <section id="pricing" className="pt-servicePricing">
          <div className="pt-section">
            <div>
              <p className="pt-eyebrow">料金</p>
              <h2>
                必要な時間に合わせて、
                <br />
                無理なく始める。
              </h2>
              <p>月ごとの作業時間に応じたプランです。</p>
            </div>
            <div className="pt-priceTable">
              <div>
                <h3>月10時間</h3>
                <p>
                  <strong>33,000</strong>円 / 月（税込）
                </p>
                <p>書類整理など、ひとつの業務から。</p>
              </div>
              <div>
                <h3>月20時間</h3>
                <p>
                  <strong>60,500</strong>円 / 月（税込）
                </p>
                <p>毎月の定型業務をまとめて。</p>
              </div>
              <p>初期費用なし。超過作業は事前にご相談し、別途お見積もりします。</p>
              <a href="#contact" className="pt-button">
                自社に合うプランを相談する
              </a>
            </div>
          </div>
        </section>
        <section id="faq" className={`pt-section pt-serviceFaq`}>
          <h2>よくある質問</h2>
          <FaqAccordion
            items={[
              {
                id: "start",
                title: "依頼する業務が決まっていなくても相談できますか？",
                content: "はい。普段の業務をお聞きしながら、お手伝いできる範囲を一緒に整理します。",
              },
              {
                id: "remote",
                title: "遠方の会社でも利用できますか？",
                content:
                  "オンラインでの打ち合わせとデータ共有を基本としているため、全国からご相談いただけます。訪問が必要な業務は個別にご相談ください。",
              },
              {
                id: "security",
                title: "書類やデータはどのように共有しますか？",
                content:
                  "ご契約前に、情報の取り扱いと共有方法を確認します。業務に必要な範囲にアクセスを限定し、合意した方法でやり取りします。",
              },
            ]}
          />
        </section>
        <section id="contact" className={`pt-section pt-contactSection`}>
          <div>
            <p className="pt-eyebrow">お問い合わせ</p>
            <h2>
              その仕事、
              <br />
              一緒に考えましょう。
            </h2>
            <p>
              まだ、うまく説明できなくても大丈夫。
              <br />
              気になっていることをお聞かせください。
            </p>
          </div>
          <LocalForm />
        </section>
      </main>
      <footer className="pt-serviceFooter">
        <strong>となりの総務</strong>
        <p>小さな会社の、となりに。</p>
        <nav aria-label="フッターナビゲーション">
          <a href="#features">できること</a>
          <a href="#flow">ご利用の流れ</a>
          <a href="#pricing">料金</a>
          <a href="#faq">よくある質問</a>
          <a href="#contact">お問い合わせ</a>
        </nav>
        <small>© となりの総務</small>
      </footer>
    </div>
  );
}
