"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Tablet, Smartphone, RefreshCw, ExternalLink, X } from "lucide-react";

const devices = [
  { name: "PC", width: 1280, icon: Monitor },
  { name: "タブレット", width: 768, icon: Tablet },
  { name: "スマートフォン", width: 375, icon: Smartphone },
];

type Props = {
  id: string;
  name: string;
  githubUrl: string;
  cssUrls?: string[];
  onClose: () => void;
};

export function PreviewViewer({ id, name, githubUrl, cssUrls = [], onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [width, setWidth] = useState(1280);
  const [revision, setRevision] = useState(0);

  const src = `/preview/${id}`;

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${name}のプレビュー`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
        fixed inset-0 m-auto
        h-[92dvh] w-[96vw]
        max-h-none max-w-[1600px]
        overflow-hidden rounded-xl
        border border-neutral-200 bg-white
        p-0 text-neutral-900
        backdrop:bg-black/40
      "
    >
      <div className="flex h-full flex-col">
        {/* ヘッダー */}
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4">
          <h2 className="text-sm font-medium">{name}</h2>

          <div className="flex items-center gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-neutral-900"
            >
              GitHub
            </a>

            {cssUrls.map((url, index) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 hover:text-neutral-900"
              >
                CSS{cssUrls.length > 1 ? ` ${index + 1}` : ""}
              </a>
            ))}

            <button
              type="button"
              onClick={onClose}
              aria-label="閉じる"
              className="cursor-pointer rounded-md p-2 hover:bg-neutral-100"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* ツールバー */}
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-4 py-2">
          <span className="hidden w-20 text-xs tabular-nums text-neutral-500 sm:block">
            {width}px
          </span>

          <div className="flex items-center gap-1 rounded-md bg-neutral-100 p-1">
            {devices.map(({ name, width: value, icon: Icon }) => (
              <button
                key={value}
                type="button"
                title={name}
                aria-label={name}
                aria-pressed={width === value}
                onClick={() => setWidth(value)}
                className={`
                  cursor-pointer rounded px-3 py-2
                  transition-colors
                  ${
                    width === value
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-neutral-400 hover:text-neutral-700"
                  }
                `}
              >
                <Icon size={19} strokeWidth={1.5} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="再読み込み"
              title="再読み込み"
              onClick={() => setRevision((v) => v + 1)}
              className="cursor-pointer rounded-md p-2 hover:bg-neutral-100"
            >
              <RefreshCw size={17} strokeWidth={1.5} />
            </button>

            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="別タブで開く"
              title="別タブで開く"
              className="rounded-md p-2 hover:bg-neutral-100"
            >
              <ExternalLink size={17} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* プレビュー */}
        <div className="min-h-0 flex-1 overflow-auto bg-neutral-100 p-4 sm:p-6">
          <div
            className="mx-auto h-full overflow-hidden rounded-sm border border-neutral-200 bg-white"
            style={{ width }}
          >
            <iframe
              key={revision}
              src={src}
              title={name}
              className="block h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
