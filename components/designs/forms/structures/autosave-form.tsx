"use client";
import { useEffect, useId, useState } from "react";
import { TextInput } from "../fields/text-input";
import { AutoResizeTextarea } from "../fields/auto-resize-textarea";
import { secondaryClass } from "../fields/field";
export function AutosaveForm() {
  const id = useId();
  const [draft, setDraft] = useState({ title: "", body: "" });
  const [status, setStatus] = useState("未保存");
  const [fail, setFail] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!draft.title && !draft.body) return;
    const wait = setTimeout(() => setStatus("保存中…"), 650);
    const save = setTimeout(
      () =>
        setStatus(
          fail ? "保存に失敗しました。再試行してください。" : "保存済み（このプレビュー内のみ）",
        ),
      1100,
    );
    return () => {
      clearTimeout(wait);
      clearTimeout(save);
    };
  }, [draft, fail, revision]);
  return (
    <form onSubmit={(e) => e.preventDefault()} className="mx-auto w-full max-w-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
        <h2 className="text-xl font-semibold">記事の下書き</h2>
        <p role="status" className="text-xs text-neutral-600">
          {status}
        </p>
      </div>
      <TextInput
        id={`${id}-title`}
        label="タイトル"
        value={draft.title}
        onChange={(e) => {
          setDraft({ ...draft, title: e.target.value });
          setStatus("変更あり");
        }}
      />
      <AutoResizeTextarea
        id={`${id}-body`}
        label="本文"
        value={draft.body}
        onChange={(e) => {
          setDraft({ ...draft, body: e.target.value });
          setStatus("変更あり");
        }}
      />
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={fail}
          onChange={(e) => setFail(e.target.checked)}
          className="size-4 accent-blue-700"
        />
        保存失敗を試す
      </label>
      {status.startsWith("保存に失敗") && (
        <button
          type="button"
          className={secondaryClass}
          onClick={() => {
            setFail(false);
            setRevision((v) => v + 1);
            setStatus("再試行中…");
          }}
        >
          再試行
        </button>
      )}
      <p className="text-xs text-neutral-600">
        自動保存の模擬処理です。再読み込みすると内容は消えます。
      </p>
    </form>
  );
}
