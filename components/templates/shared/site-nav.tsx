"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";

export function SiteNav({
  brand,
  links,
  action,
  variant = "",
}: {
  brand: ReactNode;
  links: { label: string; href: string }[];
  action: { label: string; href: string };
  variant?: string;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  return (
    <header className={`pt-siteHeader ${variant}`}>
      <a className="pt-brand" href="#top" aria-label="ページの先頭へ">
        {brand}
      </a>
      <button
        className="pt-menuToggle"
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? "閉じる" : "メニュー"}
        <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      <nav
        id="site-navigation"
        aria-label="メインナビゲーション"
        className={`pt-siteNav ${open ? "pt-navOpen" : ""}`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            toggleRef.current?.focus();
          }
        }}
      >
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="pt-navAction" href={action.href} onClick={() => setOpen(false)}>
          {action.label}
        </a>
      </nav>
    </header>
  );
}
