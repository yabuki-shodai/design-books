import {
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Image as ImageIcon,
  Plus,
  Search,
  Star,
  Upload,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

const box =
  "flex min-h-9 min-w-0 items-center gap-2 rounded border border-neutral-300 bg-white px-3 text-xs text-neutral-600";
function Track({ dual = false }: { dual?: boolean }) {
  return (
    <div className="relative my-4 h-1 rounded bg-neutral-200">
      <span className={`absolute h-1 bg-blue-700 ${dual ? "left-1/4 w-1/2" : "left-0 w-3/5"}`} />
      <span className="absolute top-1/2 left-3/5 size-3 -translate-y-1/2 rounded-full border-2 border-blue-700 bg-white" />
      {dual && (
        <span className="absolute top-1/2 left-1/4 size-3 -translate-y-1/2 rounded-full border-2 border-blue-700 bg-white" />
      )}
    </div>
  );
}
function InputSnapshot({ sample, label }: { sample: string; label: string }) {
  if (sample === "floating-label-input")
    return (
      <div className="rounded border border-neutral-400 bg-white px-3 py-2">
        <p className="text-[10px] text-blue-700">{label}</p>
        <p className="mt-1 text-xs">name@example.com</p>
      </div>
    );
  if (sample === "tag-input")
    return (
      <div className={`${box} flex-wrap gap-1 py-2`}>
        {["デザイン", "開発"].map((tag) => (
          <span key={tag} className="flex items-center gap-2 rounded bg-neutral-100 px-2 py-1">
            {tag}
            <X size={10} />
          </span>
        ))}
        <span className="text-neutral-400">タグを入力</span>
      </div>
    );
  if (sample === "color-input")
    return (
      <div className={box}>
        <span className="size-5 rounded bg-blue-600" />
        #2563eb
      </div>
    );
  if (sample.includes("textarea"))
    return (
      <div
        className={`${box} ${sample === "auto-resize-textarea" ? "min-h-20 border-b-2" : "min-h-16"} items-start py-2 leading-5`}
      >
        作業内容を記録します。
        <br />
        {sample === "auto-resize-textarea"
          ? "入力に合わせて高さが変わります。"
          : "お問い合わせ内容をご記入ください。"}
      </div>
    );
  const content: Record<string, ReactNode> = {
    "icon-input": (
      <>
        <Search size={14} />
        商品名・商品コード
      </>
    ),
    "number-input": (
      <>
        <span className="flex-1">3</span>
        <span>名　↕</span>
      </>
    ),
    "currency-input": (
      <>
        <span>¥</span>
        <span className="flex-1 text-right tabular-nums">120,000</span>
      </>
    ),
    "phone-input": "090-1234-5678",
    "postal-code-input": "100-0001",
    "date-input": (
      <>
        <span className="flex-1">2030/12/20</span>
        <CalendarDays size={14} />
      </>
    ),
    "time-input": (
      <>
        <span className="flex-1">10:30</span>
        <Clock size={14} />
      </>
    ),
    "masked-input": "1234-5678",
    "character-limit-input": "デザインを日々の仕事に。",
  };
  return (
    <div>
      <div className={box}>
        {content[sample] ?? <span className="text-neutral-400">入力してください</span>}
      </div>
      {sample === "character-limit-input" && (
        <p className="mt-1 text-right text-[10px] text-neutral-500">12 / 40文字</p>
      )}
    </div>
  );
}
function SelectionSnapshot({ sample, fields }: { sample: string; fields: readonly string[] }) {
  if (sample === "rating-input")
    return (
      <div className="flex gap-1 py-3 text-amber-600">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} size={24} fill={n <= 4 ? "currentColor" : "none"} />
        ))}
      </div>
    );
  if (sample.includes("range-slider"))
    return (
      <>
        <Track dual={sample === "dual-range-slider"} />
        <div className="flex justify-between text-xs text-neutral-500">
          <span>{sample === "dual-range-slider" ? "20万円" : "0%"}</span>
          <span>{sample === "dual-range-slider" ? "80万円" : "100%"}</span>
        </div>
      </>
    );
  if (sample === "tree-select")
    return (
      <div className="space-y-2 text-xs">
        <p>⌄ 営業本部</p>
        <div className="ml-2 space-y-2 border-l border-neutral-300 pl-4">
          <p className="flex gap-2">
            <Check size={13} className="text-blue-700" />
            東日本営業部
          </p>
          <p className="text-neutral-500">□ 西日本営業部</p>
        </div>
        <p>› 開発本部</p>
      </div>
    );
  if (["select-input", "searchable-select", "combobox"].includes(sample))
    return (
      <div className="space-y-1">
        <div className={box}>
          {sample !== "select-input" && <Search size={13} />}
          <span className="flex-1">{sample === "combobox" ? "画面設計" : "デザイン"}</span>
          <ChevronDown size={13} />
        </div>
        {sample !== "select-input" && (
          <div className="rounded border border-neutral-200 bg-white px-3 py-2 text-xs leading-6">
            <p className="text-blue-700">デザイン</p>
            <p>開発</p>
          </div>
        )}
      </div>
    );
  if (sample === "segmented-control")
    return (
      <div className="flex rounded bg-neutral-200 p-1 text-xs">
        {["デザイン", "開発", "運用"].map((v, i) => (
          <span
            key={v}
            className={`flex-1 rounded py-2 text-center ${i === 0 ? "bg-white font-medium" : "text-neutral-500"}`}
          >
            {v}
          </span>
        ))}
      </div>
    );
  const card = sample !== "radio-group";
  const multiple = sample === "card-checkbox-group";
  return (
    <div className={card ? "grid grid-cols-2 gap-2" : "space-y-3"}>
      {fields.map((field, i) => (
        <div
          key={field}
          className={`flex items-center gap-2 text-xs ${card ? `min-h-16 rounded-md border p-3 ${i === 0 ? "border-blue-600 bg-blue-50" : "border-neutral-300 bg-white"}` : ""}`}
        >
          <span
            className={`flex size-3.5 shrink-0 items-center justify-center border ${multiple ? "rounded-sm" : "rounded-full"} ${i === 0 ? "border-blue-700 text-blue-700" : "border-neutral-400"}`}
          >
            {i === 0 &&
              (multiple ? (
                <Check size={10} />
              ) : (
                <span className="size-1.5 rounded-full bg-blue-700" />
              ))}
          </span>
          {field}
        </div>
      ))}
    </div>
  );
}
function UploadSnapshot({ sample }: { sample: string }) {
  if (sample === "file-upload")
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded border border-neutral-300 bg-white px-3 py-2">
            ファイルを選択
          </span>
          <span className="text-neutral-500">選択されていません</span>
        </div>
        <div className={`${box} gap-2`}>
          <FileText size={16} />
          sample.pdf<span className="ml-auto text-[10px]">120 KB</span>
        </div>
      </div>
    );
  if (sample === "file-upload-progress")
    return (
      <div className="space-y-3">
        <div className={box}>
          <FileText size={16} />
          sample.pdf<span className="ml-auto">60%</span>
        </div>
        <Track />
        <p className="text-[10px] text-neutral-500">ローカル模擬アップロード</p>
      </div>
    );
  if (sample === "image-upload" || sample === "image-crop-upload")
    return (
      <div className="flex items-center gap-4">
        <div
          className={`relative flex size-24 items-center justify-center rounded bg-neutral-200 ${sample === "image-crop-upload" ? "outline-2 outline-dashed outline-offset-[-10px] outline-neutral-500" : ""}`}
        >
          <ImageIcon size={30} className="text-neutral-500" />
        </div>
        <div className="flex-1 space-y-3 text-xs">
          <p>sample-image.png</p>
          {sample === "image-crop-upload" ? (
            <>
              <Track />
              <p className="text-[10px] text-neutral-500">切り抜き位置・拡大率</p>
            </>
          ) : (
            <p className="text-neutral-500">画像プレビュー</p>
          )}
        </div>
      </div>
    );
  return (
    <div className="flex flex-col items-center gap-2 rounded-md border-2 border-dashed border-neutral-300 px-4 py-4 text-xs text-neutral-600">
      <Upload size={22} />
      <span>ファイルをドロップ</span>
      <span className="rounded border border-neutral-300 bg-white px-3 py-2">ファイルを選択</span>
      <span className="text-[10px]">複数選択・最大5件</span>
    </div>
  );
}
export function FormThumbnail({
  title,
  fields,
  sample,
  kind = "input",
  layout = "stack",
}: {
  title: string;
  fields: readonly string[];
  sample: string;
  kind?: "input" | "selection" | "upload" | "structure" | "purpose";
  layout?: "stack" | "columns" | "underline";
}) {
  const steps = sample === "multi-step-form" || sample === "wizard-form";
  const accordion = sample === "accordion-form";
  const horizontal = sample === "horizontal-form";
  const passwords = sample.includes("password");
  const grid = layout === "columns" || sample === "date-range-input";
  return (
    <div
      data-form-thumbnail
      data-form-sample={sample}
      aria-hidden="true"
      className="mx-auto w-full max-w-lg space-y-3 text-neutral-800"
    >
      <div className="flex items-center justify-between gap-2 border-b border-neutral-200 pb-2">
        <p className="text-sm font-semibold">{title}</p>
        {sample === "autosave-form" && (
          <span className="text-[10px] text-emerald-700">保存済み</span>
        )}
        {sample === "editable-form" && <span className="text-xs underline">編集する</span>}
      </div>
      {steps && (
        <div className="flex gap-2 text-[10px]">
          {["基本情報", sample === "wizard-form" ? "利用区分" : "利用目的", "確認"].map((s, i) => (
            <span
              key={s}
              className={`flex-1 border-t-2 pt-2 ${i === 0 ? "border-blue-700 text-blue-700" : "border-neutral-200 text-neutral-500"}`}
            >
              {i + 1}. {s}
            </span>
          ))}
        </div>
      )}
      {kind === "upload" ? (
        <UploadSnapshot sample={sample} />
      ) : kind === "selection" ? (
        <SelectionSnapshot {...{ sample, fields }} />
      ) : sample === "two-factor-form" ? (
        <div className="space-y-3">
          <p className="text-xs text-neutral-600">6桁の認証コード</p>
          <div className="flex gap-2">
            {"123456".split("").map((n) => (
              <span
                key={n}
                className="flex size-8 items-center justify-center rounded border border-neutral-300 bg-white text-sm"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      ) : accordion ? (
        <div className="space-y-2">
          {fields.map((f, i) => (
            <div key={f} className="rounded border border-neutral-300 bg-white px-3 py-2 text-xs">
              <div className="flex justify-between">
                {f}
                <ChevronDown size={13} />
              </div>
              {i === 0 && <div className="mt-2 h-6 rounded border border-neutral-200" />}
            </div>
          ))}
        </div>
      ) : (
        <div className={grid ? "grid grid-cols-2 gap-3" : "space-y-3"}>
          {fields.slice(0, steps ? 1 : 3).map((field, i) => (
            <div
              key={field}
              className={
                horizontal ? "grid grid-cols-[5rem_1fr] items-center gap-3" : "min-w-0 space-y-1.5"
              }
            >
              <p className="truncate text-xs text-neutral-600">{field}</p>
              {sample === "editable-form" ? (
                <p className="text-xs">{i === 0 ? "山田 花子" : "hanako@example.com"}</p>
              ) : passwords ? (
                <div className={box}>••••••••••••</div>
              ) : sample === "dynamic-field-form" ? (
                <div className="flex items-center gap-2">
                  <div className={`${box} flex-1`}>name@example.com</div>
                  <Plus size={16} />
                </div>
              ) : sample === "inline-form" ? (
                <div className="flex gap-2">
                  <div className={`${box} flex-1`}>name@example.com</div>
                  <span className="rounded bg-neutral-900 px-3 py-2 text-xs text-white">登録</span>
                </div>
              ) : sample === "date-range-input" ? (
                <div className={box}>
                  <span className="flex-1">2030/12/{i === 0 ? "20" : "25"}</span>
                  <CalendarDays size={13} />
                </div>
              ) : kind === "input" ? (
                <InputSnapshot {...{ sample, label: field }} />
              ) : (
                <div
                  className={`${box} ${layout === "underline" ? "rounded-none border-0 border-b bg-transparent" : ""}`}
                >
                  {/パスワード|支払い/.test(field) ? (
                    "••••••••"
                  ) : /金額|価格|予算/.test(field) ? (
                    "¥ 12,000"
                  ) : /満足度|評価|参加方法|権限|区分/.test(field) ? (
                    <>
                      <span className="size-2 rounded-full bg-blue-700" />
                      選択済み
                    </>
                  ) : (
                    <span className="text-neutral-400">
                      {field.includes("内容") || field.includes("レビュー")
                        ? "ご記入ください"
                        : "入力してください"}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {(kind === "purpose" || kind === "structure") &&
        !["inline-form", "editable-form", "autosave-form"].includes(sample) && (
          <div className="inline-block rounded bg-neutral-900 px-4 py-2 text-xs text-white">
            {steps ? "次へ" : "内容を確認"}
          </div>
        )}
    </div>
  );
}
