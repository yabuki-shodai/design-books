import { DesignCategory } from "@/data/categories";
import { bannerSamples } from "@/components/designs/banners/previews/banner-previews";
import { createBannerThumbnail } from "@/components/designs/banners/previews/banner-thumbnail";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const bannerDesigns: Design[] = bannerSamples.map(({ id, name, source, preview }) => ({
  id,
  category: DesignCategory.banner,
  name,
  githubUrl: `${SOURCE_URL}/banners/${source}`,
  preview,
  thumbnail: createBannerThumbnail(id),
  fullWidth: true,
}));
