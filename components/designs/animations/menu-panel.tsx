"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Motion } from "./motion";
export type MenuPanelProps = {
  items: { label: string; href: string }[];
  label?: string;
  className?: string;
};
export function MenuPanel({
  items,
  label = "メニュー",
  className = "",
  fullscreen = false,
}: MenuPanelProps & { fullscreen?: boolean }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else if (dialog.current?.open) {
      dialog.current.close();
      trigger.current?.focus();
    }
  }, [open]);
  return (
    <div className={className}>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex items-center gap-3 rounded border border-slate-300 bg-white px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <Menu aria-hidden="true" size={18} />
        {label}
      </button>
      <noscript>
        <nav aria-label={label}>
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-teal-800 underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </noscript>
      <dialog
        ref={dialog}
        aria-label={label}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        className={`${fullscreen ? "fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none" : "m-auto w-[min(90vw,32rem)] rounded-xl"} border-0 bg-slate-950 p-7 text-white backdrop:bg-slate-950/50`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs tracking-widest text-slate-400">NAVIGATION</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="メニューを閉じる"
            className="rounded p-2 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" size={23} />
          </button>
        </div>
        {open && (
          <Motion
            group
            effect={fullscreen ? "mask" : "up"}
            staggerDelay={100}
            className="mx-auto max-w-3xl py-12"
          >
            <nav aria-label={label}>
              <ul className="space-y-6">
                {items.map((item, i) => (
                  <li data-motion-item key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 rounded text-2xl font-medium focus-visible:outline-2 focus-visible:outline-white sm:text-4xl"
                    >
                      <span className="text-xs text-slate-400">0{i + 1}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Motion>
        )}
      </dialog>
    </div>
  );
}
