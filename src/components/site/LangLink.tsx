"use client";

/* The language switcher's link. It carries the address's #fragment over, so an open project (/#market-view) or a
   section stays in view in the other language. The prerendered href works without JavaScript. */
import type { CSSProperties, MouseEvent, ReactNode } from "react";

export function LangLink({
  href,
  lang,
  className,
  style,
  children,
}: {
  href: string;
  lang: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (!hash || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.location.assign(href + hash);
  };
  return (
    <a href={href} hrefLang={lang} lang={lang} className={className} style={style} onClick={go}>
      {children}
    </a>
  );
}
