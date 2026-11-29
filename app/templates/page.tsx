import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/commons/header/header";
import { Footer } from "@/components/commons/footer";
import { TemplateCard } from "@/components/commons/template-card";
import { TemplateCategoryNav } from "@/components/commons/template-category-nav";
import { templates, templateCategories } from "@/data/templates";
import { GridBackground } from "@/components/designs/backgrounds";

export const metadata: Metadata = { title: "ページテンプレート | デザイン帳" };

export default function TemplatesPage() {
  return (
    <>
      <Header />
      <GridBackground>
        <main
          lang="ja"
          className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20 pt-30 text-neutral-900"
        >
          <nav aria-label="パンくずリスト" className="mb-7 text-sm text-neutral-600">
            <Link href="/">トップ</Link>
            <span className="mx-3" aria-hidden="true">
              /
            </span>
            ページテンプレート
          </nav>
          <div className="mb-12 flex flex-col gap-6 border-b border-neutral-200 xl:flex-row xl:items-end xl:justify-between xl:gap-8">
            <h1 className="text-3xl font-semibold tracking-tight xl:shrink-0 xl:pb-4">
              ページテンプレート
            </h1>
            <TemplateCategoryNav
              categories={templateCategories.filter((category) =>
                templates.some((template) => template.category === category.id),
              )}
            />
          </div>
          {templateCategories.map((category) => {
            const items = templates.filter((t) => t.category === category.id);
            return (
              items.length > 0 && (
                <section id={category.id} key={category.id} className="mb-14 scroll-mt-28">
                  <h2 className="mb-5 text-lg font-semibold">{category.name}</h2>
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                    {items.map((t) => (
                      <TemplateCard key={t.id} template={t} />
                    ))}
                  </div>
                </section>
              )
            );
          })}
        </main>
      </GridBackground>

      <Footer />
    </>
  );
}
