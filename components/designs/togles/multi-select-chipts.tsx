"use client";

import { useState } from "react";

/**
 * 複数選択チップ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Option = {
  label: string;
  value: string;
};

type ChipColor = "green" | "blue" | "rose" | "amber";

type MultiSelectChipsProps = {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  color?: ChipColor;
};

const chipColorClasses: Record<
  ChipColor,
  {
    default: string;
    selected: string;
    unselected: string;
  }
> = {
  green: {
    default: "bg-green-100 text-gray-800 border-green-200 hover:bg-green-100",
    selected: "bg-green-600 text-white border-green-600 shadow-sm",
    unselected: "bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
  },
  blue: {
    default: "bg-blue-100 text-gray-800 border-blue-200 hover:bg-blue-100",
    selected: "bg-blue-600 text-white border-blue-600 shadow-sm",
    unselected: "bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
  },
  rose: {
    default: "bg-rose-100 text-gray-800 border-rose-200 hover:bg-rose-100",
    selected: "bg-rose-600 text-white border-rose-600 shadow-sm",
    unselected: "bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
  },
  amber: {
    default: "bg-amber-100 text-gray-800 border-amber-200 hover:bg-amber-100",
    selected: "bg-amber-500 text-white border-amber-500 shadow-sm",
    unselected: "bg-white text-gray-700 border-gray-300 hover:bg-gray-100",
  },
};

const MultiSelectChips = ({ options, value, onChange, color = "green" }: MultiSelectChipsProps) => {
  const toggle = (val: string) => {
    if (value.includes(val)) {
      onChange(value.filter((v) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };
  // 1つでも選ばれているか？
  const hasSelected = value.length > 0;
  const currentColorClasses = chipColorClasses[color];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isSelected = value.includes(opt.value);
        const baseClass = "px-3 py-1 rounded-full text-sm border transition ";
        let stateClass: string;
        if (!hasSelected) {
          // 何も選ばれていないとき → 全部「薄い色」
          stateClass = currentColorClasses.default;
        } else {
          // 一つでも選択されている場合
          stateClass = isSelected ? currentColorClasses.selected : currentColorClasses.unselected;
        }
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggle(opt.value)}
            className={baseClass + stateClass}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

const options = [
  { label: "デザイン", value: "design" },
  { label: "開発", value: "development" },
  { label: "マーケティング", value: "marketing" },
];

const MultiSelectChipsPreview = () => {
  const [value, setValue] = useState<string[]>([]);
  return <MultiSelectChips options={options} value={value} onChange={setValue} />;
};

export { MultiSelectChips };
export { MultiSelectChipsPreview as Example };
