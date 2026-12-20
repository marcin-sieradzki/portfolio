/* Markup generated from the Version E prototype (Site-E-Face.dc.html) by scripts/dc-to-jsx. Edit it here freely: the generator was a one-off. */

import { LINKEDIN_URL, LOCALE_NAME, LOCALE_PATH, workPath, type Locale } from "@/i18n/config";
import { translator } from "@/i18n/translate";
import type { ProjectId } from "@/lib/works";
import { LangLink } from "./LangLink";
import { NavMenu } from "./NavMenu";
import { ThemeToggle } from "./ThemeToggle";

/* On the home page the links are its own sections. On a project's page (project) they lead back to the home page's
   sections, and the language switcher goes to the same project in the other language. */
export function Nav({ lang, project }: { lang: Locale; project?: ProjectId }) {
  const t = translator(lang);
  const other: Locale = lang === "en" ? "pl" : "en";
  const home = project ? LOCALE_PATH[lang] : "";
  const langHref = project ? workPath(other, project) : LOCALE_PATH[other];
  return (
    <header
      style={{
        maxWidth: "1240px",
        margin: "0 auto",
        boxSizing: "border-box",
        padding: "20px 32px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "8px 32px",
      }}
    >
      <a
        href={home + "#top"}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          minHeight: "44px",
          color: "var(--perron-color-text-primary)",
          textDecoration: "none",
          fontFamily: "var(--perron-font-family-display)",
          fontWeight: "700",
          fontSize: "18px",
          letterSpacing: "-0.01em",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "28px",
            height: "28px",
            borderRadius: "var(--perron-radius-sm)",
            background: "var(--perron-color-surface-brand)",
            color: "var(--perron-color-text-on-color-dark)",
            fontFamily: "var(--perron-font-family-body)",
            fontWeight: "700",
            fontSize: "16px",
            letterSpacing: "0.12px",
          }}
        >
          M
        </span>
        <span>Marcin Sieradzki</span>
      </a>
      <NavMenu>
        <nav
          aria-label={t("Main")}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0 28px",
            fontSize: "15px",
            fontWeight: "500",
          }}
        >
          <a
            href={home + "#work"}
            style={{ padding: "11px 0", color: "var(--perron-color-text-secondary)", textDecoration: "none" }}
          >
            {t("Work")}
          </a>
          <a
            href={home + "#experience"}
            style={{ padding: "11px 0", color: "var(--perron-color-text-secondary)", textDecoration: "none" }}
          >
            {t("Experience")}
          </a>
          <a
            href={home + "#about"}
            style={{ padding: "11px 0", color: "var(--perron-color-text-secondary)", textDecoration: "none" }}
          >
            {t("About")}
          </a>
          {/* The language switcher: the other language's page, named in that language (WCAG 3.1.2). */}
          <LangLink
            href={langHref}
            lang={other}
            className="nav-lang"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "11px 0",
              color: "var(--perron-color-text-secondary)",
              textDecoration: "none",
            }}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <circle cx="8" cy="8" r="6.3" />
              <path d="M1.7 8h12.6M8 1.7c1.8 1.9 2.6 4 2.6 6.3S9.8 12.4 8 14.3C6.2 12.4 5.4 10.3 5.4 8S6.2 3.6 8 1.7z" />
            </svg>
            {LOCALE_NAME[other]}
          </LangLink>
          {/* His GitHub profile, an icon button beside the theme toggle and styled like it (.nav-icon in globals.css). */}
          <a
            href="https://github.com/marcin-sieradzki"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-icon"
            aria-label={t("GitHub profile (opens in a new tab)")}
            title="GitHub"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
          {/* His LinkedIn profile, the same icon button. */}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-icon"
            aria-label={t("LinkedIn profile (opens in a new tab)")}
            title="LinkedIn"
          >
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
              <path d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85zm4.94 12.24V6.17H2.54v7.22zm-1.2-8.2c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.32 1.25zm4.9 8.2V9.36c0-.22.02-.43.08-.58.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.86h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.19v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.22 0 7.22z" />
            </svg>
          </a>
          <ThemeToggle />
          <a
            href={home + "#contact"}
            style={{
              display: "flex",
              alignItems: "center",
              minHeight: "44px",
              boxSizing: "border-box",
              padding: "0 16px",
              border: "1px solid var(--perron-color-border-control)",
              borderRadius: "var(--perron-radius-md)",
              color: "var(--perron-color-text-primary)",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            {t("Get in touch")}
          </a>
        </nav>
      </NavMenu>
    </header>
  );
}
