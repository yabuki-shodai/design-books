"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import {
  ChartNoAxesCombined,
  Check,
  Signal,
  Wifi,
  BatteryFull,
  Search,
  ChevronRight,
  House,
  LayoutGrid,
  Settings,
} from "lucide-react";
import "./device-mockup-animation.css";

/**
 * PCとスマートフォン
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: device-mockup-animation.css を同じ階層に配置。
 */

type MotionProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  easing?: string;
  distance?: number;
  scale?: number;
  threshold?: number;
  once?: boolean;
  repeat?: boolean;
  disabled?: boolean;
  staggerDelay?: number;
  style?: CSSProperties;
};

type MotionEffect =
  | "layer"
  | "backgroundZoom"
  | "fade"
  | "up"
  | "left"
  | "right"
  | "zoom"
  | "mask"
  | "blur"
  | "scale"
  | "line"
  | "pan"
  | "float"
  | "draw"
  | "curtain"
  | "circle"
  | "gray"
  | "overlay"
  | "sweep"
  | "rotate"
  | "pulse"
  | "marquee"
  | "morph"
  | "crossfade";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.
function Motion({
  children,
  className = "",
  effect = "up",
  duration = 850,
  delay = 0,
  easing = "cubic-bezier(.22,1,.36,1)",
  distance = 28,
  scale = 0.92,
  threshold = 0.12,
  once = true,
  repeat = false,
  disabled = false,
  staggerDelay = 110,
  style,
  group = false,
}: MotionProps & {
  effect?: MotionEffect;
  group?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || root.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let started = false,
      inView = false;
    const clear = () => {
      root.removeAttribute("data-motion-ready");
      started = false;
    };
    const update = () => {
      if (media.matches) {
        clear();
        return;
      }
      if (inView && document.visibilityState === "visible") {
        if (!started) {
          if (group)
            root
              .querySelectorAll<HTMLElement | SVGElement>("[data-motion-item]")
              .forEach((node, index) => {
                node.style.setProperty("--motion-index", String(index));
                if (node.dataset.motionEffect)
                  node.style.setProperty(
                    "--motion-name",
                    `design-animation-${node.dataset.motionEffect}`,
                  );
              });
          root.dataset.motionReady = "true";
          started = true;
        }
        root.style.setProperty("--motion-state", "running");
      } else {
        root.style.setProperty("--motion-state", "paused");
        if (!inView && !once && !repeat) clear();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: Math.min(1, Math.max(0, threshold)) },
    );
    observer.observe(root);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      clear();
    };
  }, [
    effect,
    duration,
    delay,
    easing,
    distance,
    scale,
    threshold,
    once,
    repeat,
    disabled,
    staggerDelay,
    group,
  ]);
  return (
    <div
      ref={ref}
      data-motion-group={group}
      className={`animation-motion ${className}`}
      style={
        {
          "--motion-name": `design-animation-${effect}`,
          "--motion-duration": `${Math.max(100, duration)}ms`,
          "--motion-delay": `${Math.max(0, delay)}ms`,
          "--motion-easing": easing,
          "--motion-distance": `${distance}px`,
          "--motion-scale": scale,
          "--motion-stagger": `${staggerDelay}ms`,
          "--motion-iterations": repeat ? "infinite" : 1,
          "--motion-direction":
            repeat && !["marquee", "crossfade", "sweep"].includes(effect) ? "alternate" : "normal",
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

function DeviceMockupAnimation({
  desktop,
  mobile,
  className = "",
  ...props
}: Omit<MotionProps, "children"> & {
  desktop: ReactNode;
  mobile: ReactNode;
}) {
  return (
    <div className={`animation-device-mockup ${className}`}>
      <Motion {...props} group effect="up" staggerDelay={300} className="animation-device-stage">
        <div data-motion-item className="animation-desktop-frame">
          <div className="animation-desktop-viewport">{desktop}</div>
          <div aria-hidden="true" className="animation-desktop-chin">
            <span />
          </div>
        </div>
        <div data-motion-item className="animation-phone-frame">
          <span aria-hidden="true" className="animation-phone-camera" />
          <div className="animation-phone-viewport">{mobile}</div>
        </div>
      </Motion>
    </div>
  );
}

function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
    </div>
  );
}

const tasks = ["企画内容の確認", "デザインの共有", "次回の打ち合わせ"];

function DeviceDesktopScreen() {
  return (
    <div className="animation-desktop-demo">
      <header className="animation-desktop-demo-header">
        <span>SAMPLE WORKS</span>
        <span>デモ画面</span>
      </header>
      <div className="animation-desktop-demo-layout">
        <aside className="animation-desktop-demo-sidebar">
          <p>概要</p>
          <p>プロジェクト</p>
          <p>レポート</p>
          <p>設定</p>
        </aside>
        <div className="animation-desktop-demo-main">
          <div className="animation-desktop-demo-title">
            <h3>チームの状況</h3>
            <ChartNoAxesCombined aria-hidden="true" />
          </div>
          <div className="animation-desktop-demo-metrics">
            {[
              { label: "進行中", value: "12" },
              { label: "完了", value: "38" },
              { label: "達成率", value: "86%" },
            ].map((item) => (
              <div key={item.label}>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
          <div className="animation-desktop-demo-tasks">
            {tasks.map((task, index) => (
              <div key={task}>
                <Check aria-hidden="true" />
                <span>{task}</span>
                <span>0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DeviceMobileScreen() {
  return (
    <div className="animation-mobile-demo">
      <div className="animation-mobile-status" aria-hidden="true">
        <span>9:41</span>
        <span>
          <Signal />
          <Wifi />
          <BatteryFull />
        </span>
      </div>
      <header className="animation-mobile-header">
        <div>
          <p>SAMPLE WORKS</p>
          <h3>プロジェクト</h3>
        </div>
        <span aria-hidden="true" className="animation-mobile-avatar">
          S
        </span>
      </header>
      <div className="animation-mobile-body">
        <div className="animation-mobile-search">
          <Search aria-hidden="true" />
          <span>プロジェクトを検索</span>
        </div>
        <div className="animation-mobile-summary">
          <span>進行中のプロジェクト</span>
          <p>
            <strong>12</strong>
            <span>件</span>
          </p>
          <span className="animation-mobile-summary-note">チームの状況を確認しましょう</span>
        </div>
        <h4>今日のタスク</h4>
        <ul className="animation-mobile-tasks">
          {tasks.map((task, index) => (
            <li key={task}>
              <span aria-hidden="true" className="animation-mobile-task-check">
                {index === 0 ? <Check /> : null}
              </span>
              <div>
                <p>{task}</p>
                <span>{index === 0 ? "完了" : "進行中"} · チーム共有</span>
              </div>
              <ChevronRight aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
      <footer
        className="animation-mobile-navigation"
        aria-label="アプリナビゲーションの表示サンプル"
      >
        {[
          { Icon: House, label: "ホーム" },
          { Icon: LayoutGrid, label: "案件", selected: true },
          { Icon: Settings, label: "設定" },
        ].map(({ Icon, label, selected }) => (
          <div key={label} data-selected={selected}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </footer>
    </div>
  );
}

function DeviceMockupAnimationPreview() {
  return (
    <PreviewFrame wide>
      <DeviceMockupAnimation desktop={<DeviceDesktopScreen />} mobile={<DeviceMobileScreen />} />
    </PreviewFrame>
  );
}

export { DeviceMockupAnimation };
export { DeviceMockupAnimationPreview as Example };
