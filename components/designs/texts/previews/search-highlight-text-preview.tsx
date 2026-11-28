"use client";
import { useId, useState } from "react";
import { SearchHighlightText } from "../search-highlight-text";
import { TextPreviewFrame } from "./text-preview-frame";
export function SearchHighlightTextPreview() {
  const [query, setQuery] = useState("余白");
  const id = useId();
  return (
    <TextPreviewFrame>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
        検索キーワード
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-5 w-full rounded-md border border-slate-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-teal-700"
      />
      <SearchHighlightText
        query={query}
        text="余白は、情報を整理するための大切な要素です。文字の周りに余白をつくると、文章を落ち着いて読み進められます。"
      />
    </TextPreviewFrame>
  );
}
