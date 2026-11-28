import {
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  House,
  LayoutGrid,
  Search,
  Settings,
  Signal,
  Wifi,
  BatteryFull,
} from "lucide-react";

const tasks = ["企画内容の確認", "デザインの共有", "次回の打ち合わせ"];

export function DeviceDesktopScreen() {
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

export function DeviceMobileScreen() {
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
