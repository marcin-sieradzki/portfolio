"use client";
/* The header's menu button on narrow screens. Above 860px the button is hidden and the panel is display: contents,
   so the links sit in the header as before (.nav-panel in globals.css). Below it the links fold behind the button:
   a press opens them under the header, Escape or a chosen link closes them, and Escape gives focus back to the button. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useT } from "@/i18n/LocaleProvider";

export function NavMenu({ children }: { children: ReactNode }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="nav-menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={t("Menu")}
        onClick={() => setOpen((o) => !o)}
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
      </button>
      <div
        id="site-nav"
        className="nav-panel"
        data-open={open || undefined}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
    </>
  );
}
