"use client";

import { useState, type ReactNode } from "react";
import { Maximize2 } from "lucide-react";
import { PreviewViewer } from "./preview-viewer";

type Props = {
  id: string;
  name: string;
  githubUrl: string;
  cssUrls?: string[];
  children: ReactNode;
  previewSize?: "default" | "large";
};

export function DesignCard({
  id,
  name,
  githubUrl,
  cssUrls = [],
  children,
  previewSize = "default",
}: Props) {
  const [open, setOpen] = useState(false);
  const previewHeight = previewSize === "large" ? "h-[36rem]" : "h-56";

  return (
    <>
      <article className="min-w-0 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <div
          className={`relative flex ${previewHeight} items-center justify-center overflow-hidden bg-neutral-50 p-6`}
        >
          <div inert className="pointer-events-none w-full">
            {children}
          </div>

          <button
            type="button"
            aria-label={`${name}のプレビューを開く`}
            onClick={() => setOpen(true)}
            className="absolute inset-0 cursor-pointer focus-visible:outline-2"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 p-4">
          <h2 className="text-sm font-medium">{name}</h2>

          <div className="flex items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-500 hover:text-neutral-900"
            >
              GitHub
            </a>

            {cssUrls.map((url, index) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-neutral-500 hover:text-neutral-900"
              >
                CSS{cssUrls.length > 1 ? ` ${index + 1}` : ""}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="
                inline-flex cursor-pointer items-center gap-2
                rounded-md border border-neutral-200
                px-3 py-2 text-xs
                transition-colors hover:bg-neutral-50
              "
            >
              <Maximize2 size={14} strokeWidth={1.5} />
              プレビュー
            </button>
          </div>
        </div>
      </article>

      {open && (
        <PreviewViewer
          id={id}
          name={name}
          githubUrl={githubUrl}
          cssUrls={cssUrls}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
