import { Example as SimpleHeaderExample } from "@/components/designs/headers/simple-header";
import { Example as Header2Example } from "@/components/designs/headers/header-2";
import { Example as Header3Example } from "@/components/designs/headers/header-3";
import { Example as Header4Example } from "@/components/designs/headers/header-4";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const headerDesigns: Design[] = [
  {
    id: "simple-header",
    category: DesignCategory.header,
    name: "シンプルヘッダー",
    githubUrl: `${SOURCE_URL}/headers/simple-header.tsx`,
    preview: SimpleHeaderExample,
    fullWidth: true,
  },
  {
    id: "header-2",
    category: DesignCategory.header,
    name: "ヘッダー2",
    githubUrl: `${SOURCE_URL}/headers/header-2.tsx`,
    preview: Header2Example,
    fullWidth: true,
  },
  {
    id: "header-3",
    category: DesignCategory.header,
    name: "ヘッダー3",
    githubUrl: `${SOURCE_URL}/headers/header-3.tsx`,
    preview: Header3Example,
    fullWidth: true,
  },
  {
    id: "header-4",
    category: DesignCategory.header,
    name: "ヘッダー4",
    githubUrl: `${SOURCE_URL}/headers/header-4.tsx`,
    preview: Header4Example,
    fullWidth: true,
  },
];
