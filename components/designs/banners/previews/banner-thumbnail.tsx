import Image from "next/image";
import type { ComponentType } from "react";
import dimensions from "./banner-thumbnail-data.json";

export function createBannerThumbnail(id: string): ComponentType {
  return function BannerThumbnail() {
    const size = dimensions[id as keyof typeof dimensions] ?? { width: 1280, height: 300 };
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src={`/banners/thumbnails/${id}.webp`}
          alt=""
          width={size.width}
          height={size.height}
          unoptimized
          className="block h-auto max-h-44 w-full object-contain"
        />
      </div>
    );
  };
}
