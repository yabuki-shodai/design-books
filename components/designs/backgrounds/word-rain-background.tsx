"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 文字の雨の背景
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BackgroundProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  emptyClassName?: string;
};

type BackgroundShellProps = BackgroundProps & {
  backgroundClassName: string;
  childrenLayer?: ReactNode;
};

const BackgroundShell = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  emptyClassName = "h-120",
  backgroundClassName,
  childrenLayer,
}: BackgroundShellProps) => {
  return (
    <div className={`${backgroundClassName} ${className}`}>
      {childrenLayer}
      {children ? (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      ) : (
        <div className={emptyClassName} />
      )}
    </div>
  );
};

const words = [
  "わくわく",
  "きらきら",
  "たのしい",
  "うれしい",
  "ハッピー",
  "にこにこ",
  "ぽかぽか",
  "るんるん",
  "ふわふわ",
  "うきうき",
  "しあわせ",
  "どきどき",
  "ほのぼの",
  "のんびり",
  "ゆったり",
  "まったり",
  "すやすや",
  "うとうと",
  "ほっこり",
  "にっこり",
  "ほんわか",
  "ふんわり",
  "ゆらゆら",
  "ひらひら",
  "さらさら",
  "そよそよ",
  "すいすい",
  "くるくる",
  "ころころ",
  "ぴかぴか",
  "つやつや",
  "ぷかぷか",
  "ぽつぽつ",
  "しとしと",
  "ときめき",
  "ありがとう",
  "おめでとう",
  "おはよう",
  "おやすみ",
  "だいすき",
  "いい天気",
  "ひなたぼっこ",
  "ひだまり",
  "こもれび",
  "そよかぜ",
  "あおぞら",
  "ほしぞら",
  "おひさま",
  "おつきさま",
  "にじいろ",
  "はなびら",
  "ゆきだるま",
  "たからもの",
  "おもいで",
  "えがお",
  "きぼう",
  "みらい",
  "ゆめ",
  "ひかり",
  "やさしさ",
];

const colors = ["#f9a8d4", "#c4b5fd", "#93c5fd", "#fde68a", "#a7f3d0", "#ffffff"];

const fallingWords = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  text: words[(index * 7) % words.length],
  left: `${5 + ((index * 37) % 85)}%`,
  delay: `-${(index * 1.37) % 12}s`,
  duration: `${8 + (index % 7) * 1.2}s`,
  opacity: 0.25 + (index % 5) * 0.13,
  size: `${12 + (index % 6) * 3}px`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 20))}px`,
  color: colors[index % colors.length],
  blur: index % 5 === 0 ? "1.5px" : "0px",
}));

const WordRainBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  return (
    <>
      <style>{`
        @keyframes word-rain-fall {
          from {
            transform: translateY(-20%);
          }

          to {
            transform: translateY(120%);
          }
        }

        @keyframes word-rain-sway {
          0%, 100% {
            transform: translateX(0);
          }

          50% {
            transform: translateX(var(--word-rain-drift));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .word-rain-track,
          .word-rain-text {
            animation-play-state: paused !important;
          }
        }
      `}</style>

      <BackgroundShell
        className={className}
        contentClassName={contentClassName}
        backgroundClassName="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#10121e]"
        childrenLayer={
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* 背景の淡い光 */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(139,92,246,0.12),transparent_60%)]" />

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(59,130,246,0.12),transparent_60%)]" />

            {/* 降ってくる文字 */}
            {fallingWords.map((word) => (
              <div
                key={word.id}
                className="word-rain-track absolute inset-y-0 w-0"
                style={{
                  left: word.left,
                  animation: `word-rain-fall ${word.duration} linear infinite`,
                  animationDelay: word.delay,
                }}
              >
                <span
                  className="word-rain-text absolute top-0 whitespace-nowrap font-medium tracking-widest"
                  style={
                    {
                      fontSize: word.size,
                      color: word.color,
                      opacity: word.opacity,
                      filter: `blur(${word.blur})`,
                      animation: "word-rain-sway 4s ease-in-out infinite",
                      animationDelay: word.delay,
                      "--word-rain-drift": word.drift,
                    } as CSSProperties
                  }
                >
                  {word.text}
                </span>
              </div>
            ))}

            {/* 上下のフェード */}
            <div className="absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-[#10121e] to-transparent" />

            <div className="absolute inset-x-0 bottom-0 h-[15%] bg-gradient-to-t from-[#10121e] to-transparent" />
          </div>
        }
      >
        {children}
      </BackgroundShell>
    </>
  );
};

export { WordRainBackground };
export { WordRainBackground as Example };
