"use client";

import { useState } from "react";

/**
 * 設定グループスイッチ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Setting = {
  id: "email" | "browser" | "auto-update";
  label: string;
  description: string;
  enabled: boolean;
};

const initialSettings: Setting[] = [
  {
    id: "email",
    label: "メール通知",
    description: "申込状況の変更をメールで受け取ります。",
    enabled: true,
  },
  {
    id: "browser",
    label: "ブラウザ通知",
    description: "管理画面を開いているときに通知します。",
    enabled: false,
  },
  {
    id: "auto-update",
    label: "自動更新",
    description: "一覧画面を30秒ごとに再読み込みします。",
    enabled: true,
  },
];

const SettingsSwitchGroup = () => {
  const [settings, setSettings] = useState(initialSettings);
  const toggleSetting = (id: Setting["id"]) => {
    setSettings((current) =>
      current.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting,
      ),
    );
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {settings.map((setting, index) => (
        <div
          key={setting.id}
          className={`flex items-center justify-between gap-4 px-4 py-4 ${index === 0 ? "" : "border-t border-gray-100"}`}
        >
          <div>
            <p className="text-sm font-medium text-gray-900">{setting.label}</p>
            <p className="mt-1 text-sm text-gray-500">{setting.description}</p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={setting.enabled}
            onClick={() => toggleSetting(setting.id)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${setting.enabled ? "bg-green-600" : "bg-gray-300"}`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${setting.enabled ? "translate-x-6" : "translate-x-1"}`}
            />
          </button>
        </div>
      ))}
    </div>
  );
};

export { SettingsSwitchGroup };
export { SettingsSwitchGroup as Example };
