import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, FolderOpen, ArrowLeft } from "lucide-react";

import { Header } from "@/components/commons/header/header";
import { DesignCard } from "@/components/commons/design-card";
import { designs } from "@/data/designs";
import { categories } from "@/data/categories";
import { GridBackground } from "@/components/designs/backgrounds";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

const wideCategories = ["header", "footer", "carousel", "table", "layout", "hero", "banner"];

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const items = designs.filter((item) => item.category === slug);

  const Icon = category.icon;
  const isWide = wideCategories.includes(slug);

  return (
    <>
      <Header />
      <GridBackground>
        <main className="mx-auto w-full max-w-6xl px-6 pb-10 pt-30">
          <nav
            aria-label="パンくずリスト"
            className="flex items-center gap-2 text-sm text-neutral-500"
          >
            <Link href="/" className="hover:text-neutral-900">
              トップ
            </Link>

            <ChevronRight size={14} />

            <span className="text-neutral-900">{category.name}</span>
          </nav>

          <div className="mb-8 mt-7 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon size={28} strokeWidth={1.5} />

              <h1 className="text-2xl font-semibold">{category.name}</h1>
            </div>

            <span className="text-sm text-neutral-500">{items.length}件</span>
          </div>

          {items.length === 0 ? (
            <div className="flex min-h-[360px] w-full flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-white">
                <FolderOpen size={28} strokeWidth={1.5} className="text-neutral-500" />
              </div>

              <h2 className="text-base font-medium text-neutral-800">まだデザインがありません</h2>

              <p className="mt-2 text-sm text-neutral-500">
                このカテゴリにはデザインが登録されていません。
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
                カテゴリ一覧に戻る
              </Link>
            </div>
          ) : (
            <section
              className={`grid gap-5 ${
                isWide ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {items.map((design) => {
                const Preview = design.thumbnail ?? design.preview;

                return (
                  <DesignCard
                    key={design.id}
                    id={design.id}
                    name={design.name}
                    githubUrl={design.githubUrl}
                    cssUrls={design.cssUrls}
                    previewSize={design.category === "layout" ? "large" : "default"}
                  >
                    <Preview />
                  </DesignCard>
                );
              })}
            </section>
          )}
        </main>
      </GridBackground>
    </>
  );
}
