import type { ComponentType } from "react";
import { createElement } from "react";
import { BookOpen, ShieldCheck } from "lucide-react";
import * as Basic from "../basic-banners";
import * as Campaign from "../campaign-banners";
import * as Notice from "../announcement-banners";
import * as CTA from "../cta-banners";
import * as Shape from "../shape-banners";
import * as Seasonal from "../seasonal-banners";
import * as Dynamic from "../interactive-banners";
import { NewsletterBannerSnapshot, ProgressBannerSnapshot } from "./static-banner-snapshots";

type Sample = {
  id: string;
  name: string;
  source: string;
  preview: ComponentType;
  thumbnail: ComponentType;
};

function render<P extends object>(Component: ComponentType<P>, props: P): ComponentType {
  return function BannerPreview() {
    return (
      <div data-banner-preview className="w-full">
        {createElement(Component, props)}
      </div>
    );
  };
}

function sample<P extends object>(
  id: string,
  name: string,
  source: string,
  Component: ComponentType<P>,
  props: P,
  thumbnail?: ComponentType,
): Sample {
  const Preview = render(Component, props);
  return { id, name, source, preview: Preview, thumbnail: thumbnail ?? Preview };
}

const href = "/categories/banner";

export const bannerSamples: Sample[] = [
  // Basic banners
  sample("simple-banner", "基本", "simple-banner.tsx", Basic.SimpleBanner, {
    title: "配送方法の変更について",
    description: "来月より、一部地域のお届け日数が変わります。",
    href,
    ctaLabel: "対象地域を見る",
  }),
  sample("centered-banner", "中央配置", "centered-banner.tsx", Basic.CenteredBanner, {
    title: "地域の清掃活動に参加しませんか",
    description: "次回は土曜日の午前9時から、駅前広場で行います。",
    href,
    ctaLabel: "開催日程を見る",
  }),
  sample("split-banner", "写真と文章", "split-banner.tsx", Basic.SplitBanner, {
    title: "工場見学を受け付けています",
    description: "製造ラインの見学と、担当者への質問時間をご用意しています。",
    imageSrc: "/heroes/factory.jpg",
    imageAlt: "金属部品を加工するプレス設備",
    href,
    ctaLabel: "見学を申し込む",
  }),
  sample("outline-banner", "枠線", "outline-banner.tsx", Basic.OutlineBanner, {
    title: "登録情報をご確認ください",
    description: "連絡先に変更がある場合は、マイページから更新をお願いします。",
    href,
    ctaLabel: "登録情報を確認",
  }),
  sample("icon-banner", "アイコン付き", "icon-banner.tsx", Basic.IconBanner, {
    title: "請求書をオンラインで確認できます",
    description: "郵送を待たずに、マイページからPDFをダウンロードできます。",
    icon: <BookOpen aria-hidden="true" className="size-5" />,
    href,
    ctaLabel: "確認方法を見る",
  }),
  sample("image-banner", "画像付き", "image-banner.tsx", Basic.ImageBanner, {
    title: "木の家具を長く使うために",
    description: "季節ごとのお手入れ方法をまとめました。",
    imageSrc: "/heroes/house.jpg",
    imageAlt: "庭に面した木造住宅",
    href,
    ctaLabel: "手入れの方法",
  }),
  sample("full-image-banner", "全面写真", "full-image-banner.tsx", Basic.FullImageBanner, {
    title: "窓辺で過ごす、静かな午後",
    description: "庭を眺めながら、ゆっくりとお茶を楽しむ客室です。",
    imageSrc: "/heroes/shoji-room.jpg",
    imageAlt: "庭を望む和室",
    imagePosition: "center 55%",
    href,
    ctaLabel: "客室を見る",
  }),
  sample("gradient-banner", "グラデーション", "gradient-banner.tsx", Basic.GradientBanner, {
    title: "相談会の予約を受け付けています",
    description: "導入前の疑問を、担当者に直接ご相談いただけます。",
    colors: ["#13536a", "#26735c"],
    href,
    ctaLabel: "相談日を選ぶ",
  }),
  sample("dark-banner", "ダークカラー", "dark-banner.tsx", Basic.DarkBanner, {
    title: "安全への取り組みを公開しました",
    description: "製品の品質管理と情報保護に関する方針をご覧いただけます。",
    href,
    ctaLabel: "取り組みを見る",
  }),
  sample("minimal-banner", "ミニマル", "minimal-banner.tsx", Basic.MinimalBanner, {
    title: "ご利用ガイドを更新しました",
    description: "申請から承認までの手順を見直し、最新の画面に合わせました。",
    href,
    ctaLabel: "ガイドを読む",
  }),

  // Campaigns (the existing campaign-banner ID is retained for SaleBanner)
  sample("campaign-banner", "期間限定セール", "campaign-banner.tsx", Campaign.SaleBanner, {
    title: "季節の寝具をお得に",
    description: "対象の掛け布団とカバーを期間限定価格でご紹介。",
    amount: "20% OFF",
    period: "6月30日まで",
    href,
    ctaLabel: "対象商品を見る",
  }),
  sample("discount-banner", "割引率", "discount-banner.tsx", Campaign.DiscountBanner, {
    title: "定期便の初回お届け",
    description: "対象コースを初めてご利用の方が対象です。",
    amount: "30%",
    previousAmount: "通常 4,200円",
    href,
    ctaLabel: "コースを選ぶ",
  }),
  sample("coupon-banner", "クーポン", "coupon-banner.tsx", Campaign.CouponBanner, {
    title: "対象商品のお買い物に使えます",
    description: "ご注文手続きでコードを入力してください。",
    couponCode: "KURASHI15",
    period: "7月15日まで",
    href,
    ctaLabel: "対象商品",
  }),
  sample("limited-time-banner", "期間限定", "limited-time-banner.tsx", Campaign.LimitedTimeBanner, {
    title: "夏の体験レッスンを受付中",
    description: "初回は道具をお貸しします。運動できる服装でお越しください。",
    period: "7月1日〜8月31日",
    href,
    ctaLabel: "日程を選ぶ",
  }),
  sample(
    "countdown-banner",
    "終了カウントダウン",
    "countdown-banner.tsx",
    Dynamic.CountdownBanner,
    {
      title: "秋講座の早期申込",
      description: "受付終了後は通常料金でのご案内となります。",
      endDate: "2027-01-01T00:00:00+09:00",
      href,
      ctaLabel: "講座内容を見る",
    },
    render(Campaign.LimitedTimeBanner, {
      title: "秋講座の早期申込",
      description: "早期申込の受付は12月31日まで。",
      period: "12月31日まで",
      href,
      ctaLabel: "講座内容を見る",
    }),
  ),
  sample("new-product-banner", "新商品", "new-product-banner.tsx", Campaign.NewProductBanner, {
    title: "台所になじむ、琺瑯の保存容器",
    description: "におい移りしにくく、冷蔵庫から食卓までそのまま使えます。",
    amount: "白と青の2色",
    href,
    ctaLabel: "商品を見る",
  }),
  sample("free-trial-banner", "無料体験", "free-trial-banner.tsx", Campaign.FreeTrialBanner, {
    title: "14日間、すべての機能をお試し",
    description: "期間中に自動で課金が始まることはありません。",
    period: "申込はオンラインで約3分",
    href,
    ctaLabel: "無料で試す",
  }),
  sample("referral-banner", "友だち紹介", "referral-banner.tsx", Campaign.ReferralBanner, {
    title: "紹介した方とお友だちに特典を進呈",
    description: "専用リンクから登録すると、それぞれにポイントが付与されます。",
    amount: "各500ポイント",
    href,
    ctaLabel: "紹介方法を見る",
  }),
  sample(
    "point-reward-banner",
    "ポイント還元",
    "point-reward-banner.tsx",
    Campaign.PointRewardBanner,
    {
      title: "会員ランクに応じてポイントを還元",
      description: "対象商品を購入すると通常のポイントに加算されます。",
      amount: "5倍",
      period: "6月30日まで",
      href,
      ctaLabel: "対象商品",
    },
  ),
  sample(
    "free-shipping-banner",
    "送料無料",
    "free-shipping-banner.tsx",
    Campaign.FreeShippingBanner,
    {
      title: "期間中は送料を当店で負担します",
      description: "一部の大型商品と離島を除きます。",
      amount: "税込",
      href,
      ctaLabel: "配送条件",
    },
  ),
  sample("early-bird-banner", "早期申込特典", "early-bird-banner.tsx", Campaign.EarlyBirdBanner, {
    title: "講座の早期お申し込みで受講料を割引",
    description: "定員になり次第、受付を終了します。",
    amount: "受講料 10%引き",
    period: "8月20日",
    href,
    ctaLabel: "講座を選ぶ",
  }),
  sample(
    "seasonal-sale-banner",
    "季節限定セール",
    "seasonal-sale-banner.tsx",
    Campaign.SeasonalSaleBanner,
    {
      title: "衣替えの季節に、リネンを新しく",
      description: "寝具とカーテンの春夏コレクションを揃えました。",
      amount: "季節の特集",
      period: "6月30日まで",
      href,
      ctaLabel: "特集を見る",
    },
  ),

  // Announcements (old alert, event and notice IDs remain stable)
  sample("notice-banner", "一般のお知らせ", "notice-banner.tsx", Notice.AnnouncementBanner, {
    title: "会員ページの表示を一部変更しました",
    description: "注文履歴と領収書を同じ画面から確認できます。",
    date: "2026年6月12日",
    href,
    ctaLabel: "変更点",
  }),
  sample("news-banner", "ニュース", "news-banner.tsx", Notice.NewsBanner, {
    title: "県内3拠点で相談窓口を開設しました",
    description: "予約なしでもご利用いただけます。",
    date: "2026.06.12",
    category: "店舗情報",
    href,
    ctaLabel: "場所を確認",
  }),
  sample("release-banner", "機能リリース", "release-banner.tsx", Notice.ReleaseBanner, {
    title: "請求書の一括ダウンロードに対応しました",
    description: "月ごとの請求書をまとめて保存できます。",
    date: "6月12日",
    href,
    ctaLabel: "使い方を見る",
  }),
  sample("maintenance-banner", "メンテナンス", "maintenance-banner.tsx", Notice.MaintenanceBanner, {
    title: "一部機能を停止してメンテナンスを行います",
    description: "ログイン中の操作は開始時刻までに保存してください。",
    date: "6月28日（日）2:00〜4:00",
    href,
    ctaLabel: "対象機能",
  }),
  sample("event-banner", "イベント開催", "event-banner.tsx", Notice.EventBanner, {
    title: "はじめての木工教室を開催します",
    description: "小さな棚を作りながら、木材と道具の扱い方を学びます。",
    date: "7月18日（土）10:00",
    href,
    ctaLabel: "参加方法",
  }),
  sample("alert-banner", "重要なお知らせ", "alert-banner.tsx", Notice.ImportantNoticeBanner, {
    title: "一部の配送に遅れが発生しています",
    description: "大雨の影響により、対象地域へのお届けに通常より1〜2日かかる場合があります。",
    date: "2026年6月12日更新",
    href,
    ctaLabel: "対象地域",
  }),
  sample(
    "policy-update-banner",
    "利用規約の変更",
    "policy-update-banner.tsx",
    Notice.PolicyUpdateBanner,
    {
      title: "プライバシーポリシーを改定します",
      description: "お問い合わせ窓口の案内を更新しました。",
      date: "2026年7月1日適用",
      href,
      ctaLabel: "改定内容",
    },
  ),
  sample("anniversary-banner", "周年記念", "anniversary-banner.tsx", Notice.AnniversaryBanner, {
    title: "創業30周年を迎えました",
    description: "地域の皆さまへの感謝を込めて、記念展示を開催します。",
    date: "1996 — 2026",
    href,
    ctaLabel: "記念企画",
  }),
  sample("recruitment-banner", "採用情報", "recruitment-banner.tsx", Notice.RecruitmentBanner, {
    title: "店舗運営スタッフを募集しています",
    description: "地域のお客さまと長く関係を築く仕事です。勤務条件と仕事内容をご確認ください。",
    href,
    ctaLabel: "募集要項",
  }),
  sample(
    "press-release-banner",
    "プレスリリース",
    "press-release-banner.tsx",
    Notice.PressReleaseBanner,
    {
      title: "木材の端材を活用した新シリーズを発売",
      description: "製造工程で生じる端材を、日用品として再利用します。",
      date: "2026年6月12日",
      href,
      ctaLabel: "発表内容",
    },
  ),

  // Calls to action (the previous document and app IDs remain stable)
  sample("contact-banner", "お問い合わせ", "contact-banner.tsx", CTA.ContactBanner, {
    title: "導入前のご質問に担当者がお答えします",
    description: "利用人数や運用方法が決まっていない段階でもご相談いただけます。",
    href,
    ctaLabel: "お問い合わせ",
  }),
  sample("document-banner", "資料ダウンロード", "document-banner.tsx", CTA.DownloadBanner, {
    title: "サービス内容と料金を一冊にまとめました",
    description: "機能一覧、導入手順、サポート体制をご覧いただけます。",
    href,
    ctaLabel: "資料をダウンロード",
  }),
  sample("signup-banner", "会員登録", "signup-banner.tsx", CTA.SignupBanner, {
    title: "登録して、注文履歴をまとめて管理",
    description: "会員登録後に購入手続きを短縮できます。",
    href,
    ctaLabel: "無料で登録",
    secondaryLabel: "利用条件",
    secondaryHref: "/categories/banner",
  }),
  sample(
    "app-download-banner",
    "アプリダウンロード",
    "app-download-banner.tsx",
    CTA.AppDownloadBanner,
    {
      title: "予約確認とお知らせをアプリで",
      description: "来店前日の通知や、予約内容の変更をスマートフォンで確認できます。",
      href,
      ctaLabel: "アプリの詳細",
    },
  ),
  sample(
    "newsletter-banner",
    "メールマガジン",
    "newsletter-banner.tsx",
    Dynamic.NewsletterBanner,
    {
      title: "暮らしに役立つ情報をお届けします",
      description: "新着記事やイベント案内を月1回メールでご案内します。",
    },
    NewsletterBannerSnapshot,
  ),
  sample("reservation-banner", "予約", "reservation-banner.tsx", CTA.ReservationBanner, {
    title: "ご希望の日時を選んで来店予約",
    description: "予約の変更やキャンセルは前日まで受け付けています。",
    href,
    ctaLabel: "日時を選ぶ",
  }),
  sample("upgrade-banner", "プラン変更", "upgrade-banner.tsx", CTA.UpgradeBanner, {
    title: "利用人数が増えたらプランを見直せます",
    description: "変更前に料金と各プランの機能をご確認ください。",
    href,
    ctaLabel: "プランを比較",
  }),
  sample("membership-banner", "会員サービス", "membership-banner.tsx", CTA.MembershipBanner, {
    title: "会員限定の修理相談をご利用いただけます",
    description: "購入後のメンテナンスや部品交換についてご相談ください。",
    href,
    ctaLabel: "会員サービス",
  }),
  sample("demo-request-banner", "デモ申し込み", "demo-request-banner.tsx", CTA.DemoRequestBanner, {
    title: "実際の画面を見ながら相談できます",
    description: "担当者が基本操作と導入までの流れをご説明します。",
    href,
    ctaLabel: "デモを予約",
  }),
  sample("consultation-banner", "無料相談", "consultation-banner.tsx", CTA.ConsultationBanner, {
    title: "住まいづくりの資金計画を相談",
    description: "土地や間取りが決まる前でも、予算の考え方をご案内します。",
    href,
    ctaLabel: "相談日を選ぶ",
  }),

  // Placement and aspect-ratio examples (the existing article ID maps to InlineBanner)
  sample("horizontal-banner", "横長", "horizontal-banner.tsx", Shape.HorizontalBanner, {
    title: "法人向け窓口の受付時間が変わります",
    description: "平日の電話受付を18時まで延長します。",
    href,
    ctaLabel: "受付時間",
  }),
  sample("vertical-banner", "縦長", "vertical-banner.tsx", Shape.VerticalBanner, {
    title: "読みたい本と出会う夏",
    description: "スタッフが選んだ新刊と定番の本を集めました。",
    href,
    ctaLabel: "特集を見る",
  }),
  sample("square-banner", "正方形", "square-banner.tsx", Shape.SquareBanner, {
    title: "季節の果実を、産地から。",
    description: "収穫時期に合わせて農園から直送します。",
    href,
    ctaLabel: "入荷予定を見る",
  }),
  sample("rectangle-banner", "レクタングル", "rectangle-banner.tsx", Shape.RectangleBanner, {
    title: "小さな修理もご相談ください",
    description: "家具のがたつきや塗装の補修を承ります。",
    href,
    ctaLabel: "修理の相談",
  }),
  sample("strip-banner", "帯状", "strip-banner.tsx", Shape.StripBanner, {
    title: "配送料の改定について",
    description: "7月1日受付分より新料金を適用します。",
    href,
    ctaLabel: "詳細",
  }),
  sample(
    "floating-banner",
    "フローティング",
    "floating-banner.tsx",
    Shape.FloatingBanner,
    {
      title: "空き区画の見学を受付中",
      description: "現地で設備や周辺環境をご案内します。",
      href,
      ctaLabel: "見学予約",
      placement: "fixed",
    },
    render(Shape.FloatingBanner, {
      title: "空き区画の見学を受付中",
      description: "現地で設備や周辺環境をご案内します。",
      href,
      ctaLabel: "見学予約",
      placement: "static",
    }),
  ),
  sample(
    "sticky-top-banner",
    "上部固定",
    "sticky-top-banner.tsx",
    Shape.StickyTopBanner,
    {
      title: "棚卸しに伴う出荷休止のお知らせ",
      description: "6月28日は出荷を休止します。",
      href,
      ctaLabel: "詳細",
      placement: "fixed",
    },
    render(Shape.StickyTopBanner, {
      title: "棚卸しに伴う出荷休止のお知らせ",
      description: "6月28日は出荷を休止します。",
      href,
      ctaLabel: "詳細",
      placement: "static",
    }),
  ),
  sample(
    "sticky-bottom-banner",
    "下部固定",
    "sticky-bottom-banner.tsx",
    Shape.StickyBottomBanner,
    {
      title: "ウェブ相談の予約枠があります",
      description: "平日夜の相談もお選びいただけます。",
      href,
      ctaLabel: "予約へ",
      placement: "fixed",
    },
    render(Shape.StickyBottomBanner, {
      title: "ウェブ相談の予約枠があります",
      description: "平日夜の相談もお選びいただけます。",
      href,
      ctaLabel: "予約へ",
      placement: "static",
    }),
  ),
  sample("sidebar-banner", "サイドバー", "sidebar-banner.tsx", Shape.SidebarBanner, {
    title: "お住まいの地域の配送日数",
    description: "郵便番号から目安をお調べいただけます。",
    href,
    ctaLabel: "配送日数を調べる",
  }),
  sample("article-banner", "記事内誘導", "article-banner.tsx", Shape.InlineBanner, {
    title: "初めての方へ、注文からお届けまで",
    description: "支払い方法や返品の条件もまとめています。",
    href,
    ctaLabel: "ご利用ガイドを読む",
  }),

  // Seasonal events
  sample("new-year-banner", "正月・初売り", "new-year-banner.tsx", Seasonal.NewYearBanner, {
    title: "新しい一年の始まりに",
    description: "初売りは1月2日午前10時から。福袋は数量限定です。",
    period: "新春初売り",
    href,
    ctaLabel: "初売りを見る",
  }),
  sample("valentine-banner", "バレンタイン", "valentine-banner.tsx", Seasonal.ValentineBanner, {
    title: "気持ちを包む、冬のチョコレート",
    description: "店頭で一粒からお選びいただけます。",
    period: "2月14日まで",
    href,
    ctaLabel: "商品を見る",
  }),
  sample("spring-banner", "春・新生活", "spring-banner.tsx", Seasonal.SpringBanner, {
    title: "新生活の道具を揃える",
    description: "毎日の台所で使いやすい道具を集めました。",
    period: "春の特集",
    href,
    ctaLabel: "特集を見る",
  }),
  sample(
    "golden-week-banner",
    "ゴールデンウィーク",
    "golden-week-banner.tsx",
    Seasonal.GoldenWeekBanner,
    {
      title: "連休は工房で木工体験",
      description: "親子で参加できる半日のワークショップです。",
      period: "5月3日〜5日",
      href,
      ctaLabel: "空席を見る",
    },
  ),
  sample("summer-banner", "夏", "summer-banner.tsx", Seasonal.SummerBanner, {
    title: "夏の海辺で、ゆっくり過ごす",
    description: "海水浴場まで徒歩5分。夕食は地元の魚をご用意します。",
    period: "夏の宿泊プラン",
    href,
    ctaLabel: "プランを見る",
  }),
  sample("autumn-banner", "秋・紅葉", "autumn-banner.tsx", Seasonal.AutumnBanner, {
    title: "山の色づきを訪ねる旅",
    description: "紅葉の見ごろと、周辺の散策路をご紹介します。",
    period: "秋の観光案内",
    href,
    ctaLabel: "見どころを見る",
  }),
  sample("halloween-banner", "ハロウィン", "halloween-banner.tsx", Seasonal.HalloweenBanner, {
    title: "秋の夜の館内イベント",
    description: "仮装をしなくてもご参加いただけます。",
    period: "10月31日開催",
    href,
    ctaLabel: "イベント詳細",
  }),
  sample(
    "black-friday-banner",
    "ブラックフライデー",
    "black-friday-banner.tsx",
    Seasonal.BlackFridayBanner,
    {
      title: "対象の生活家電を特別価格で",
      description: "在庫限りのため、商品ごとに終了時期が異なります。",
      period: "11月27日〜29日",
      href,
      ctaLabel: "対象商品",
    },
  ),
  sample("christmas-banner", "クリスマス", "christmas-banner.tsx", Seasonal.ChristmasBanner, {
    title: "冬の食卓を彩る予約ケーキ",
    description: "店頭受け取りの日時を選んでご予約ください。",
    period: "クリスマス予約",
    href,
    ctaLabel: "ケーキを選ぶ",
  }),
  sample("year-end-banner", "年末", "year-end-banner.tsx", Seasonal.YearEndBanner, {
    title: "年末年始の営業日について",
    description: "12月30日から1月3日まで休業いたします。",
    period: "2026–2027",
    href,
    ctaLabel: "営業日を見る",
  }),

  // Interactive examples. Gallery thumbnails intentionally use static server components.
  sample(
    "dismissible-banner",
    "閉じる操作",
    "dismissible-banner.tsx",
    Dynamic.DismissibleBanner,
    { title: "会員ページを更新しました", description: "登録住所とお届け先を別々に保存できます。" },
    render(Notice.AnnouncementBanner, {
      title: "会員ページを更新しました",
      description: "登録住所とお届け先を別々に保存できます。",
      date: "6月12日",
      href,
      ctaLabel: "詳細を見る",
    }),
  ),
  sample(
    "expandable-banner",
    "展開表示",
    "expandable-banner.tsx",
    Dynamic.ExpandableBanner,
    {
      title: "夏季休業中のサポート窓口",
      description: "受付時間と休業中の対応についてご案内します。",
    },
    render(Basic.OutlineBanner, {
      title: "夏季休業中のサポート窓口",
      description: "休業期間とお問い合わせ方法をご案内します。",
      href,
      ctaLabel: "受付時間",
    }),
  ),
  sample(
    "marquee-banner",
    "文字スクロール",
    "marquee-banner.tsx",
    Dynamic.MarqueeBanner,
    {
      title: "オンラインストアは通常どおり営業しています",
      description: "ご注文品は3営業日以内に発送します。",
    },
    render(Shape.StripBanner, {
      title: "オンラインストアは通常どおり営業しています",
      description: "ご注文品は3営業日以内に発送します。",
      href,
      ctaLabel: "配送案内",
    }),
  ),
  sample(
    "rotating-banner",
    "お知らせ切り替え",
    "rotating-banner.tsx",
    Dynamic.RotatingBanner,
    {},
    render(Notice.NewsBanner, {
      title: "棚卸しに伴う出荷休止のお知らせ",
      description: "次のお知らせへ自動で切り替わります。",
      date: "6月28日",
      category: "お知らせ",
      href,
      ctaLabel: "詳細",
    }),
  ),
  sample(
    "animated-gradient-banner",
    "動くグラデーション",
    "animated-gradient-banner.tsx",
    Dynamic.AnimatedGradientBanner,
    {
      title: "オンライン相談のご予約",
      description: "ご都合のよい時間を選んでご相談ください。",
      href,
      ctaLabel: "予約枠を見る",
    },
    render(Basic.GradientBanner, {
      title: "オンライン相談のご予約",
      description: "ご都合のよい時間を選んでご相談ください。",
      href,
      ctaLabel: "予約枠を見る",
      colors: ["#155e75", "#0f766e"] as const,
    }),
  ),
  sample(
    "shine-banner",
    "光沢演出",
    "shine-banner.tsx",
    Dynamic.ShineBanner,
    {
      title: "夏のギフト包装を承ります",
      description: "一部商品はのし紙の種類もお選びいただけます。",
      href,
      ctaLabel: "ギフトを見る",
    },
    render(Basic.DarkBanner, {
      title: "夏のギフト包装を承ります",
      description: "一部商品はのし紙の種類もお選びいただけます。",
      href,
      ctaLabel: "ギフトを見る",
    }),
  ),
  sample(
    "slide-in-banner",
    "スライドイン",
    "slide-in-banner.tsx",
    Dynamic.SlideInBanner,
    {
      title: "移転相談会の開催日を追加しました",
      description: "土曜日の相談枠を新たにご用意しました。",
      href,
      ctaLabel: "日程を確認",
    },
    render(Basic.OutlineBanner, {
      title: "移転相談会の開催日を追加しました",
      description: "土曜日の相談枠を新たにご用意しました。",
      href,
      ctaLabel: "日程を確認",
    }),
  ),
  sample(
    "parallax-banner",
    "背景視差",
    "parallax-banner.tsx",
    Dynamic.ParallaxBanner,
    {
      title: "街並みと調和する住まい",
      description: "敷地と周辺環境に合わせた設計をご提案します。",
      imageSrc: "/heroes/architecture.jpg",
      href,
      ctaLabel: "施工事例を見る",
    },
    render(Basic.FullImageBanner, {
      title: "街並みと調和する住まい",
      description: "敷地と周辺環境に合わせた設計をご提案します。",
      imageSrc: "/heroes/architecture.jpg",
      imageAlt: "都市の建築物",
      href,
      ctaLabel: "施工事例を見る",
    }),
  ),
  sample(
    "video-banner",
    "動画背景",
    "video-banner.tsx",
    Dynamic.VideoBanner,
    {
      title: "空間の変化を映像でご紹介",
      description: "素材と光の組み合わせをご覧いただけます。",
      src: "/video/ambient-video.mp4",
      poster: "/banners/video-poster.webp",
      href,
      ctaLabel: "施工例を見る",
    },
    render(Basic.FullImageBanner, {
      title: "空間の変化を映像でご紹介",
      description: "素材と光の組み合わせをご覧いただけます。",
      imageSrc: "/banners/video-poster.webp",
      imageAlt: "青から緑へ変わる抽象的な背景映像",
      href,
      ctaLabel: "施工例を見る",
    }),
  ),
  sample(
    "interactive-banner",
    "ポインター連動",
    "interactive-banner.tsx",
    Dynamic.InteractiveBanner,
    {
      title: "製品の導入についてご相談ください",
      description: "利用規模に合わせて、担当者が構成をご案内します。",
      href,
      ctaLabel: "相談する",
    },
    render(Basic.IconBanner, {
      title: "製品の導入についてご相談ください",
      description: "利用規模に合わせて、担当者が構成をご案内します。",
      icon: <ShieldCheck aria-hidden="true" className="size-5" />,
      href,
      ctaLabel: "相談する",
    }),
  ),
  sample(
    "progress-banner",
    "進捗表示",
    "progress-banner.tsx",
    Dynamic.ProgressBanner,
    {
      title: "町の花壇を整備しています",
      description: "活動予定日までに、苗の準備を進めています。",
      progress: 68,
    },
    ProgressBannerSnapshot,
  ),
  sample(
    "copy-coupon-banner",
    "クーポンコピー",
    "copy-coupon-banner.tsx",
    Dynamic.CopyCouponBanner,
    {
      title: "初回のお買い物に使えるクーポン",
      description: "注文手続きのクーポン欄に貼り付けてください。",
      couponCode: "FIRST10",
    },
    render(Campaign.CouponBanner, {
      title: "初回のお買い物に使えるクーポン",
      description: "注文手続きでコードをご利用ください。",
      couponCode: "FIRST10",
      period: "初回限定",
      href,
      ctaLabel: "対象商品",
    }),
  ),
];
