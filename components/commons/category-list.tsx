import Link from "next/link";
import { categories } from "@/data/categories";

export function CategoryList() {
  return (
    <section aria-label="カテゴリ一覧" className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {categories.map(({ slug, name, icon: Icon }) => (
        <Link
          key={slug}
          href={`/categories/${slug}`}
          className="
            flex h-36 flex-col items-center justify-center
            gap-4 rounded-lg border border-neutral-200
            bg-white text-neutral-800
            transition-colors duration-150
            hover:border-neutral-400
            hover:bg-neutral-50
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-neutral-900
          "
        >
          <Icon size={32} strokeWidth={1.5} aria-hidden="true" />

          <span className="text-sm font-medium">{name}</span>
        </Link>
      ))}
    </section>
  );
}
