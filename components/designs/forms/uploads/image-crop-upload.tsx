"use client";

import { useState, useRef, useEffect, useId, type ReactNode } from "react";
import { Upload, File, X } from "lucide-react";

/**
 * 画像トリミング
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FieldProps = {
  id?: string;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

type FileUploadProps = FieldProps & {
  name?: string;
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  onFileSelect?: (files: File[]) => void;
  onFileRemove?: (file: File) => void;
  progress?: number;
  variant?: "basic" | "dropzone" | "image" | "avatar" | "attachment";
};

function useField(
  props: FieldProps & {
    "aria-describedby"?: string;
  },
) {
  const generated = useId();
  const id = props.id ?? generated;
  return {
    id,
    "aria-invalid": !!props.error,
    "aria-describedby":
      [
        props["aria-describedby"],
        props.description && `${id}-description`,
        props.error && `${id}-error`,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  };
}

function formatFileSize(size: number) {
  return size < 1024 * 1024
    ? `${Math.ceil(size / 1024)} KB`
    : `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function validateFile(file: File, accept: string, maxSize: number) {
  if (file.size > maxSize)
    return `${file.name}は${formatFileSize(maxSize)}以下のファイルを選択してください。`;
  const types = accept
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean);
  if (
    types.length &&
    !types.some((type) =>
      type.startsWith(".")
        ? file.name.toLowerCase().endsWith(type)
        : type.endsWith("/*")
          ? file.type.startsWith(type.slice(0, -1))
          : file.type === type,
    )
  )
    return `${file.name}は対応していない形式です（${accept}）。`;
  return "";
}

function Field({
  id,
  label,
  description,
  error,
  required,
  className = "",
  children,
}: FieldProps & {
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 space-y-2 ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
          {required && <span className="ml-2 text-xs font-normal text-red-700">必須</span>}
        </label>
      )}
      {description && (
        <p id={`${id}-description`} className="text-xs leading-5 text-neutral-600">
          {description}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function LocalImage({ file, avatar }: { file: File; avatar: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const next = URL.createObjectURL(file);
    if (image.current) image.current.src = next;
    return () => URL.revokeObjectURL(next);
  }, [file]);
  // Local object URLs cannot be optimized by Next Image.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={image}
      alt={`${file.name}のプレビュー`}
      className={
        avatar ? "size-20 rounded-full object-cover" : "max-h-40 max-w-full rounded object-contain"
      }
    />
  );
}

function FileUpload({
  label = "ファイル",
  description,
  error,
  required,
  className,
  accept = "",
  maxSize = 5 * 1024 * 1024,
  maxFiles,
  multiple = false,
  disabled,
  readOnly,
  onFileSelect,
  onFileRemove,
  progress,
  variant = "basic",
  ...props
}: FileUploadProps) {
  const field = useField({ ...props, description, error });
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const limit = multiple ? (maxFiles ?? 5) : 1;
  const locked = disabled || readOnly;
  function select(incoming: File[]) {
    if (locked) return;
    const next = multiple ? [...files] : [];
    for (const file of incoming) {
      const issue = validateFile(file, accept, maxSize);
      if (issue) {
        setMessage(issue);
        return;
      }
      if (
        !next.some(
          (item) =>
            item.name === file.name &&
            item.size === file.size &&
            item.lastModified === file.lastModified,
        )
      )
        next.push(file);
    }
    if (next.length > limit) {
      setMessage(`ファイルは${limit}件まで選択できます。`);
      return;
    }
    setMessage("");
    setFiles(next);
    onFileSelect?.(next);
  }
  function remove(file: File) {
    const next = files.filter((item) => item !== file);
    setFiles(next);
    setMessage("");
    onFileSelect?.(next);
    onFileRemove?.(file);
    if (input.current) input.current.value = "";
  }
  return (
    <Field {...{ label, description, required, className }} error={error || message} id={field.id}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!locked) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          select(Array.from(e.dataTransfer.files));
        }}
        className={
          variant === "basic" || variant === "attachment"
            ? "space-y-3"
            : `rounded-lg border-2 border-dashed p-5 text-center ${dragging ? "border-blue-700 bg-blue-50" : "border-neutral-300 bg-neutral-50"}`
        }
      >
        {variant !== "basic" && variant !== "attachment" && (
          <Upload aria-hidden="true" size={24} className="mx-auto mb-3 text-neutral-500" />
        )}
        <input
          {...props}
          {...field}
          aria-invalid={!!(error || message)}
          aria-describedby={[
            description && `${field.id}-description`,
            (error || message) && `${field.id}-error`,
            `${field.id}-limits`,
          ]
            .filter(Boolean)
            .join(" ")}
          type="file"
          ref={input}
          accept={accept || undefined}
          multiple={multiple}
          disabled={locked}
          required={required && !files.length}
          className="block min-h-11 w-full min-w-0 text-sm text-neutral-600 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border file:border-neutral-300 file:bg-white file:px-3 file:text-sm file:text-neutral-900 hover:file:bg-neutral-100 focus-visible:outline-2 disabled:opacity-50"
          onChange={(e) => {
            select(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        {variant !== "basic" && variant !== "attachment" && (
          <p className="mt-3 text-xs text-neutral-600">
            ここにドラッグ＆ドロップ、またはファイルを選択
          </p>
        )}
      </div>
      <p id={`${field.id}-limits`} className="text-xs leading-5 text-neutral-600">
        {accept || "すべての形式"}・1件{formatFileSize(maxSize)}まで・最大{limit}件
      </p>
      <ul className="space-y-2">
        {files.map((file) => (
          <li
            key={`${file.name}-${file.size}-${file.lastModified}`}
            className="flex min-w-0 items-center gap-3 rounded-md border border-neutral-200 p-3"
          >
            {file.type.startsWith("image/") && (variant === "image" || variant === "avatar") ? (
              <LocalImage file={file} avatar={variant === "avatar"} />
            ) : (
              <File size={20} aria-hidden="true" className="shrink-0 text-neutral-500" />
            )}
            <div className="min-w-0 flex-1">
              <p className="break-all text-sm">{file.name}</p>
              <p className="mt-1 break-all text-xs text-neutral-500">
                {formatFileSize(file.size)}・{file.type || file.name.split(".").pop() || "形式不明"}
              </p>
            </div>
            <button
              type="button"
              aria-label={`${file.name}を削除`}
              disabled={locked}
              className="rounded p-3 hover:bg-neutral-100 focus-visible:outline-2 disabled:opacity-50"
              onClick={() => remove(file)}
            >
              <X size={16} />
            </button>
          </li>
        ))}
      </ul>
      {progress !== undefined && (
        <div className="space-y-1">
          <progress
            aria-label="模擬アップロードの進捗"
            value={Math.max(0, Math.min(100, progress))}
            max={100}
            className="h-2 w-full accent-blue-700"
          />
          <p role="status" className="text-xs text-neutral-600">
            ローカル模擬処理：{Math.round(progress)}%
          </p>
        </div>
      )}
    </Field>
  );
}

type RangeSliderProps = FieldProps & {
  name?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readOnly?: boolean;
  suffix?: string;
};

function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [internal, setInternal] = useState(defaultValue);
  return [
    value === undefined ? internal : value,
    (next: T) => {
      if (value === undefined) setInternal(next);
      onChange?.(next);
    },
  ] as const;
}

function RangeSlider({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  error,
  description,
  required,
  className,
  suffix = "",
  readOnly,
  ...props
}: RangeSliderProps) {
  const field = useField({ ...props, error, description });
  const [selected, setSelected] = useControllable(value, defaultValue, onChange);
  const current = Math.max(min, Math.min(max, selected));
  return (
    <Field {...{ label, error, description, required, className }} id={field.id}>
      <div className="flex items-center gap-4">
        <input
          {...props}
          {...field}
          type="range"
          min={min}
          max={max}
          step={step}
          value={current}
          aria-readonly={readOnly}
          onChange={(e) => {
            if (!readOnly) setSelected(Number(e.target.value));
          }}
          className="h-11 min-w-0 flex-1 accent-blue-700 focus-visible:outline-2"
        />
        <output htmlFor={field.id} className="min-w-12 text-right text-sm tabular-nums">
          {current}
          {suffix}
        </output>
      </div>
      <div className="flex justify-between text-xs text-neutral-500">
        <span>
          {min}
          {suffix}
        </span>
        <span>
          {max}
          {suffix}
        </span>
      </div>
    </Field>
  );
}

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

function ImageCropUpload({ onFileSelect, ...props }: FileUploadProps) {
  const [file, setFile] = useState<File>();
  const [image, setImage] = useState<HTMLImageElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(50);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setImage(img);
    };
    img.onerror = () => {
      if (!cancelled) setMessage("画像を読み込めませんでした。別の画像を選択してください。");
    };
    img.src = url;
    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
      URL.revokeObjectURL(url);
    };
  }, [file]);
  useEffect(() => {
    const target = canvas.current;
    if (!target || !image) return;
    const context = target.getContext("2d");
    if (!context) return;
    const edge = Math.min(image.naturalWidth, image.naturalHeight) / zoom;
    const sx = ((image.naturalWidth - edge) * x) / 100;
    const sy = ((image.naturalHeight - edge) * y) / 100;
    context.clearRect(0, 0, 320, 320);
    context.drawImage(image, sx, sy, edge, edge, 0, 0, 320, 320);
  }, [image, x, y, zoom]);
  return (
    <div className="space-y-4">
      <FileUpload
        {...props}
        accept="image/jpeg,image/png,image/webp"
        onFileSelect={(files) => {
          setFile(files[0]);
          setImage(undefined);
          setZoom(1);
          setX(50);
          setY(50);
          setMessage("");
          onFileSelect?.(files);
        }}
      />
      {image && file && (
        <>
          <canvas
            ref={canvas}
            width={320}
            height={320}
            role="img"
            aria-label="切り抜き結果のプレビュー"
            className="mx-auto aspect-square w-full max-w-80 rounded border border-neutral-200"
          />
          <RangeSlider
            label="拡大率"
            min={1}
            max={4}
            step={0.1}
            value={zoom}
            onChange={setZoom}
            disabled={props.disabled || props.readOnly}
          />
          <RangeSlider
            label="横の切り抜き位置"
            value={x}
            onChange={setX}
            disabled={props.disabled || props.readOnly}
          />
          <RangeSlider
            label="縦の切り抜き位置"
            value={y}
            onChange={setY}
            disabled={props.disabled || props.readOnly}
          />
          <button
            type="button"
            disabled={props.disabled || props.readOnly}
            className={buttonClass}
            onClick={() =>
              canvas.current?.toBlob((blob) => {
                if (!blob) {
                  setMessage("切り抜きに失敗しました。");
                  return;
                }
                onFileSelect?.([
                  new globalThis.File([blob], "cropped-image.png", { type: "image/png" }),
                ]);
                setMessage("切り抜きを適用しました。画像は送信されません。");
              }, "image/png")
            }
          >
            切り抜きを適用
          </button>
        </>
      )}
      <p role="status" className="text-sm text-neutral-600">
        {message}
      </p>
    </div>
  );
}

function ImageCropUploadPreview() {
  return (
    <div className="mx-auto w-full max-w-3xl px-0 py-2 sm:px-4 sm:py-6">
      <ImageCropUpload />
    </div>
  );
}

export { ImageCropUpload };
export { ImageCropUploadPreview as Example };
