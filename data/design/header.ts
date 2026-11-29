import { DesignCategory } from "@/data/categories";
import * as Headers from "@/components/designs/headers";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const headerDesigns: Design[] = [
  {
    id: "simple-header",
    category: DesignCategory.header,
    name: "シンプルヘッダー",
    githubUrl: `${SOURCE_URL}/headers/simple-header.tsx`,
    preview: Headers.SimpleHeader,
    fullWidth: true,
  },
  {
    id: "header-2",
    category: DesignCategory.header,
    name: "ヘッダー2",
    githubUrl: `${SOURCE_URL}/headers/header-2.tsx`,
    preview: Headers.Header2,
    fullWidth: true,
  },
  {
    id: "header-3",
    category: DesignCategory.header,
    name: "ヘッダー3",
    githubUrl: `${SOURCE_URL}/headers/header-3.tsx`,
    preview: Headers.Header3,
    fullWidth: true,
  },
  {
    id: "header-4",
    category: DesignCategory.header,
    name: "ヘッダー4",
    githubUrl: `${SOURCE_URL}/headers/header-4.tsx`,
    preview: Headers.Header4,
    fullWidth: true,
  },
];
