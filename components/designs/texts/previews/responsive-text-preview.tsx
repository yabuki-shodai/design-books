"use client";
import { useId, useState } from "react";
import { ResponsiveText } from "../responsive-text";
import { TextPreviewFrame } from "./text-preview-frame";
export function ResponsiveTextPreview() {
  const [width, setWidth] = useState(100);
  const id = useId();
  return (
    <TextPreviewFrame wide>
      <label
        htmlFor={id}
        className="mb-3 flex items-center justify-between gap-3 text-sm text-slate-700"
      >
        プレビューの横幅<output htmlFor={id}>{width}%</output>
      </label>
      <input
        id={id}
        type="range"
        min="35"
        max="100"
        value={width}
        onChange={(event) => setWidth(Number(event.target.value))}
        className="mb-6 w-full accent-teal-700"
      />
      <div
        className="rounded-lg border border-dashed border-slate-300 p-4"
        style={{ width: `${width}%` }}
      >
        <ResponsiveText>
          余白から、
          <br />
          伝わるデザイン。
        </ResponsiveText>
      </div>
    </TextPreviewFrame>
  );
}
