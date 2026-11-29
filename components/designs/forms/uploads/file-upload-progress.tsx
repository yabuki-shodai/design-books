"use client";
import { useEffect, useState } from "react";
import { FileUpload, type FileUploadProps } from "./file-upload";
import { buttonClass, secondaryClass } from "../fields/field";
export function FileUploadProgress({ onFileSelect, ...props }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    let current = progress;
    const timer = setInterval(() => {
      current = Math.min(100, current + 10);
      setProgress(current);
      if (current === 100) {
        clearInterval(timer);
        setRunning(false);
      }
    }, 180);
    return () => clearInterval(timer);
  }, [running, progress]);
  return (
    <div className="space-y-4">
      <FileUpload
        {...props}
        disabled={props.disabled || running}
        progress={progress}
        onFileSelect={(next) => {
          setFiles(next);
          setProgress(0);
          onFileSelect?.(next);
        }}
      />
      <p className="text-xs text-neutral-600">ファイルを送信しない模擬アップロードです。</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={
            !files.length || running || props.disabled || props.readOnly || progress === 100
          }
          className={buttonClass}
          onClick={() => {
            setProgress(0);
            setRunning(true);
          }}
        >
          模擬アップロードを開始
        </button>
        {running && (
          <button type="button" className={secondaryClass} onClick={() => setRunning(false)}>
            停止
          </button>
        )}
      </div>
      <p role="status" className="text-sm text-emerald-700">
        {progress === 100 ? "模擬処理が完了しました。" : ""}
      </p>
    </div>
  );
}
