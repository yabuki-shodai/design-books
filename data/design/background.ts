import { Example as AuroraBackgroundExample } from "@/components/designs/backgrounds/aurora-background";
import { Example as DotBackgroundExample } from "@/components/designs/backgrounds/dot-background";
import { Example as FireworksBackgroundExample } from "@/components/designs/backgrounds/fireworks-background";
import { Example as FlowerBackgroundExample } from "@/components/designs/backgrounds/flower-backgorund";
import { Example as GridBackgroundExample } from "@/components/designs/backgrounds/grid-background";
import { Example as ImageBackgroundExample } from "@/components/designs/backgrounds/image-background";
import { Example as NightCityBackgroundExample } from "@/components/designs/backgrounds/night-city-background";
import { Example as NightSkyBackgroundExample } from "@/components/designs/backgrounds/night-sky-background";
import { Example as RainBackgroundExample } from "@/components/designs/backgrounds/rain-background";
import { Example as SnowBackgroundExample } from "@/components/designs/backgrounds/snow-background";
import { Example as SpotlightBackgroundExample } from "@/components/designs/backgrounds/spotlight-background";
import { Example as SunsetBackgroundExample } from "@/components/designs/backgrounds/sunset-background";
import { Example as VideoBackgroundExample } from "@/components/designs/backgrounds/video-background";
import { Example as WashiBackgroundExample } from "@/components/designs/backgrounds/washi-background";
import { Example as WaveBackgroundExample } from "@/components/designs/backgrounds/wave-background";
import { Example as WordRainBackgroundExample } from "@/components/designs/backgrounds/word-rain-background";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const backgroundDesigns: Design[] = [
  {
    id: "aurora-background",
    category: DesignCategory.background,
    name: "オーロラ背景",
    githubUrl: `${SOURCE_URL}/backgrounds/aurora-background.tsx`,
    preview: AuroraBackgroundExample,
  },
  {
    id: "dot-background",
    category: DesignCategory.background,
    name: "ドット背景",
    githubUrl: `${SOURCE_URL}/backgrounds/dot-background.tsx`,
    preview: DotBackgroundExample,
  },
  {
    id: "fireworks-background",
    category: DesignCategory.background,
    name: "花火の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/fireworks-background.tsx`,
    preview: FireworksBackgroundExample,
  },
  {
    id: "flower-background",
    category: DesignCategory.background,
    name: "花の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/flower-backgorund.tsx`,
    preview: FlowerBackgroundExample,
  },
  {
    id: "grid-background",
    category: DesignCategory.background,
    name: "グリッド背景",
    githubUrl: `${SOURCE_URL}/backgrounds/grid-background.tsx`,
    preview: GridBackgroundExample,
  },
  {
    id: "image-background",
    category: DesignCategory.background,
    name: "画像背景",
    githubUrl: `${SOURCE_URL}/backgrounds/image-background.tsx`,
    preview: ImageBackgroundExample,
  },
  {
    id: "night-city-background",
    category: DesignCategory.background,
    name: "夜の街背景",
    githubUrl: `${SOURCE_URL}/backgrounds/night-city-background.tsx`,
    preview: NightCityBackgroundExample,
  },
  {
    id: "night-sky-background",
    category: DesignCategory.background,
    name: "夜空の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/night-sky-background.tsx`,
    preview: NightSkyBackgroundExample,
  },
  {
    id: "rain-background",
    category: DesignCategory.background,
    name: "雨の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/rain-background.tsx`,
    preview: RainBackgroundExample,
  },
  {
    id: "snow-background",
    category: DesignCategory.background,
    name: "雪の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/snow-background.tsx`,
    preview: SnowBackgroundExample,
  },
  {
    id: "spotlight-background",
    category: DesignCategory.background,
    name: "スポットライト背景",
    githubUrl: `${SOURCE_URL}/backgrounds/spotlight-background.tsx`,
    preview: SpotlightBackgroundExample,
  },
  {
    id: "sunset-background",
    category: DesignCategory.background,
    name: "夕焼け背景",
    githubUrl: `${SOURCE_URL}/backgrounds/sunset-background.tsx`,
    preview: SunsetBackgroundExample,
  },
  {
    id: "video-background",
    category: DesignCategory.background,
    name: "動画背景",
    githubUrl: `${SOURCE_URL}/backgrounds/video-background.tsx`,
    preview: VideoBackgroundExample,
  },
  {
    id: "washi-background",
    category: DesignCategory.background,
    name: "和紙背景",
    githubUrl: `${SOURCE_URL}/backgrounds/washi-background.tsx`,
    preview: WashiBackgroundExample,
  },
  {
    id: "wave-background",
    category: DesignCategory.background,
    name: "波の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/wave-background.tsx`,
    preview: WaveBackgroundExample,
  },
  {
    id: "word-rain-background",
    category: DesignCategory.background,
    name: "文字の雨の背景",
    githubUrl: `${SOURCE_URL}/backgrounds/word-rain-background.tsx`,
    preview: WordRainBackgroundExample,
  },
];
