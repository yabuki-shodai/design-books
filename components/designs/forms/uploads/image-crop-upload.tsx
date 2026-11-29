"use client";
import { useEffect, useRef, useState } from "react";
import { FileUpload, type FileUploadProps } from "./file-upload";
import { RangeSlider } from "../selections/range-slider";
import { buttonClass } from "../fields/field";
export function ImageCropUpload({ onFileSelect, ...props }: FileUploadProps) {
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
