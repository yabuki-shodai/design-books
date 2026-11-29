import Image from "next/image";
import Link from "next/link";
import type { PageTemplate } from "@/data/templates";

export function TemplateCard({ template: t }: { template: PageTemplate }) {
  return (
    <article className="overflow-hidden border border-neutral-200 bg-white">
      <Link
        href={`/templates/${t.id}`}
        prefetch={false}
        aria-label={`${t.name}の詳細を見る`}
        className="block w-full bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-black"
      >
        <Image
          src={t.thumbnail}
          alt={`${t.name}のデザイン`}
          width={900}
          height={675}
          sizes="(max-width: 767px) 100vw, 550px"
          loading="lazy"
          unoptimized
          className="aspect-4/3 w-full object-cover object-top"
        />
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 p-5">
        <div>
          <h3 className="font-medium">{t.name}</h3>
          <p className="mt-1 text-sm text-neutral-500">{t.industry}</p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <a
            href={t.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 hover:underline"
          >
            GitHub
          </a>
          <Link
            href={`/templates/${t.id}`}
            prefetch={false}
            className="border border-neutral-300 px-4 py-2 hover:bg-neutral-50"
          >
            詳細を見る
          </Link>
          <a
            href={`/templates/${t.id}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.name}を別タブで開く`}
            className="text-neutral-600 hover:underline"
          >
            別タブ
          </a>
        </div>
      </div>
    </article>
  );
}
