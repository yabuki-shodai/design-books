"use client";

import { useState } from "react";
import { MultiSelectChips } from "./multi-select-chipts";

const options = [
  { label: "デザイン", value: "design" },
  { label: "開発", value: "development" },
  { label: "マーケティング", value: "marketing" },
];

export const MultiSelectChipsPreview = () => {
  const [value, setValue] = useState<string[]>([]);

  return <MultiSelectChips options={options} value={value} onChange={setValue} />;
};
