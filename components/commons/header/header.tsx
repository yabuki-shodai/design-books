import Link from "next/link";
import { BookOpenText } from "lucide-react";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-neutral-200 bg-transparent shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <BookOpenText className="size-6 text-neutral-900" />

            <span className="text-xl font-bold tracking-tight text-neutral-900">デザイン帳</span>
          </Link>

          <nav aria-label="メインナビゲーション" className="flex items-center gap-3 sm:gap-6">
            <Link href="/templates" className="text-sm text-neutral-600 hover:text-black">
              ページテンプレート
            </Link>
            <Link
              href="/about"
              className="hidden text-sm text-neutral-600 transition-colors hover:text-black sm:block"
            >
              このサイトについて
            </Link>

            <a
              href="https://github.com/yabuki-shodai/design-books"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-10 items-center justify-center text-neutral-800 transition-colors hover:bg-neutral-100"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
