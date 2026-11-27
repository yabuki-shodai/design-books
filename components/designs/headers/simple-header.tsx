"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Contact"];

export function SimpleHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          className="text-xl font-semibold tracking-tight"
        >
          Logo.
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              {name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="cursor-pointer rounded-md p-2 hover:bg-neutral-100 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-neutral-200 px-6 py-3 md:hidden">
          {links.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-neutral-700"
            >
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}