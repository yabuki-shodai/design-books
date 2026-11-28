import { ArrowRight, Download, Plus } from "lucide-react";

const buttonBaseClassName =
  "inline-flex h-10 items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition";

export const IconButton = () => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        className={`${buttonBaseClassName} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}
      >
        <Plus className="h-4 w-4" strokeWidth={2} />
        <span>新規作成</span>
      </button>
      <button
        type="button"
        className={`${buttonBaseClassName} border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100`}
      >
        <Download className="h-4 w-4" strokeWidth={2} />
        <span>ダウンロード</span>
      </button>
      <button
        type="button"
        className={`${buttonBaseClassName} border-gray-900 bg-gray-900 text-white hover:bg-black`}
      >
        <span>詳細を見る</span>
        <ArrowRight className="h-4 w-4" strokeWidth={2} />
      </button>
    </div>
  );
};
