import type { ComponentType } from "react";
import type { CategorySlug } from "@/data/categories";

export type Design = {
  id: string;
  category: CategorySlug;
  name: string;
  githubUrl: string;
  cssUrls?: string[];
  preview: ComponentType;
  thumbnail?: ComponentType;
  fullWidth?: boolean;
};

export const SOURCE_URL =
  "https://github.com/yabuki-shodai/design-books/blob/main/components/designs";
