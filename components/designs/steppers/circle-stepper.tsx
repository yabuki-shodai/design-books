"use client";

/**
 * 円形ステッパー
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const defaultSteps = [
  {
    title: "STEP 1",
    description:
      "「ブロックチェーンとは何か？」を学習します。中央集権との違いや、なぜ改ざんしにくいのかを図解付きで理解します。",
  },
  {
    title: "STEP 2",
    description:
      "Bitcoinの仕組みを学びます。ウォレット・アドレス・秘密鍵・UTXO・マイニングなど、実際の送金フローをベースに理解します。",
  },
  {
    title: "STEP 3",
    description:
      "Ethereumとスマートコントラクトを学習します。Gas代・EVM・ERC20・DeFiなど、暗号資産が“プログラム化されたお金”である理由を理解します。",
  },
  {
    title: "STEP 4",
    description:
      "テストネットを使って実践します。ウォレット作成、テストコイン取得、送金、トランザクション確認を実際に体験します。",
  },
  {
    title: "STEP 5",
    description:
      "セキュリティと実運用を学習します。秘密鍵管理、詐欺対策、RBF、マルチシグ、ハードウェアウォレットなど実践知識を身につけます。",
  },
];

type Props = {
  steps?: {
    /**
     * ステップのタイトル
     */
    title: string;
    /**
     * ステップの説明
     */
    description: string;
  }[];
};

type Props2 = {
  direction: "left" | "right";
  color: string;
};

const Arrow = ({ direction, color }: Props2) => {
  if (direction === "left") {
    return <span className={`text-3xl font-bold ${color}`}>＜</span>;
  }
  return <span className={`text-3xl font-bold ${color}`}>＞</span>;
};

const CircleStepper = ({ steps = defaultSteps }: Props) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
      {steps.map((step, index) => (
        <div key={`${step.title}-${index}`} className="flex flex-col items-center md:flex-row">
          <div className="flex h-64 w-64 flex-col items-center rounded-full bg-gray-100 px-6 pt-10 pb-6 text-center">
            <p className="text-2xl font-medium text-orange-500">{step.title}</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">{step.description}</p>
          </div>

          {index !== steps.length - 1 ? (
            <div className="my-2 flex h-12 w-12 items-center justify-center md:mx-2 md:my-0">
              <span className="block rotate-90 md:hidden">
                <Arrow direction="right" color="text-orange-500" />
              </span>
              <span className="hidden md:block">
                <Arrow direction="right" color="text-orange-500" />
              </span>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
};

export { CircleStepper };
export { CircleStepper as Example };
