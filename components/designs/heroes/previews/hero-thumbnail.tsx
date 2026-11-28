import Image from "next/image";
import thumbnails from "./thumbnail-data.json";
export function HeroThumbnail({ id }: { id: keyof typeof thumbnails }) {
  const size = thumbnails[id];
  return (
    <div style={{ height: 176, display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Image
        src={`/heroes/thumbnails/${id}.webp`}
        alt="ヒーローの静止プレビュー"
        width={size.width}
        height={size.height}
        unoptimized
        style={{
          width: "auto",
          height: "auto",
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}
