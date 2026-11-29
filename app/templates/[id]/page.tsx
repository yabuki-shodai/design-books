import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { templates } from "@/data/templates";

import { templateLoaders } from "@/components/templates/registry";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return templates.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const template = templates.find((t) => t.id === id);
  return { title: template ? `${template.name} | デザイン帳` : "ページが見つかりません" };
}
export default async function TemplatePage({ params }: Props) {
  const { id } = await params;
  const template = templates.find((t) => t.id === id);
  if (!template) notFound();
  const Template = await templateLoaders[template.id]();
  return (
    <div lang="ja">
      <Template />
    </div>
  );
}
