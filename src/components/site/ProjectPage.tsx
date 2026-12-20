/* One project on a page of its own (/work/<id>, /pl/work/<id>): a link that can be sent in an application and opens
   straight on that project, with its own title and share preview. The body is the same case the home page shows in
   its modal, with links to the next projects and to Contact under it. */
import type { Metadata } from "next";
import { LOCALE_PATH, LOCALES, OG_IMAGE, OG_LOCALE, SITE_URL, workPath, type Locale } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { translator } from "@/i18n/translate";
import { PROJECTS, type ProjectId } from "@/lib/works";
import { CaseStatic } from "./cases/CaseStatic";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

export function projectParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

function project(id: string) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) throw new Error("No project " + id);
  return p;
}

export function projectMetadata(lang: Locale, id: string): Metadata {
  const t = translator(lang);
  const p = project(id);
  const title = `${t(p.name)} · Marcin Sieradzki`;
  const description = t(p.description);
  const image = { url: OG_IMAGE[lang], width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: {
      canonical: workPath(lang, p.id),
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l, workPath(l, p.id)])),
        "x-default": workPath("en", p.id),
      },
    },
    openGraph: {
      type: "article",
      url: workPath(lang, p.id),
      title,
      description,
      locale: OG_LOCALE[lang],
      siteName: "Marcin Sieradzki",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/* Structured data (schema.org) for the project's page: the page, the project as a creative work by Marcin, and a
   breadcrumb back to the home page. Only what the page already says. The Person is the home page's (same @id). */
function ProjectJsonLd({ lang, id }: { lang: Locale; id: ProjectId }) {
  const t = translator(lang);
  const p = project(id);
  const url = SITE_URL + workPath(lang, p.id);
  const home = SITE_URL + (LOCALE_PATH[lang] === "/" ? "/" : LOCALE_PATH[lang]);
  const person = `${SITE_URL}/#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: `${t(p.name)} · Marcin Sieradzki`,
        description: t(p.description),
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": person },
        mainEntity: { "@id": `${url}#project` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: t(p.name),
        description: t(p.body),
        url,
        inLanguage: lang,
        creator: { "@id": person },
        keywords: p.chips.map((c) => t(c)).join(", "),
        ...(p.links ? { sameAs: p.links.map((l) => l.href) } : {}),
      },
      { "@type": "Person", "@id": person, name: "Marcin Sieradzki", url: SITE_URL + "/" },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Marcin Sieradzki", item: home },
          { "@type": "ListItem", position: 2, name: t(p.name), item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      /* Escape < so the JSON can never close the script tag. */
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const LINK = {
  display: "flex",
  alignItems: "center",
  minHeight: "44px",
  fontWeight: "600",
  textDecoration: "none",
} as const;

export function ProjectPage({ lang, id }: { lang: Locale; id: ProjectId }) {
  const t = translator(lang);
  const p = project(id);
  const at = PROJECTS.indexOf(p);
  const n = PROJECTS.length;
  const prev = PROJECTS[(at + n - 1) % n];
  const next = PROJECTS[(at + 1) % n];
  const home = LOCALE_PATH[lang];
  return (
    <LocaleProvider lang={lang}>
      <div
        style={{
          background: "var(--perron-color-surface-default)",
          color: "var(--perron-color-text-primary)",
          fontFamily: "var(--perron-font-family-body)",
          fontSize: "16px",
          lineHeight: "1.5",
          WebkitFontSmoothing: "antialiased",
          overflow: "clip",
        }}
      >
        <ProjectJsonLd lang={lang} id={id} />
        <Nav lang={lang} project={id} />
        <main
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "24px clamp(16px, 4vw, 32px) 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <a href={home + "#work"} style={{ ...LINK, alignSelf: "flex-start", fontSize: "15px" }}>
            {t("← All projects")}
          </a>
          {/* The case's own title is an h2, as in the modal. The page's h1 names the project for the outline and search. */}
          <h1 className="sr-only">{t(p.name)}</h1>
          <div
            style={{
              overflow: "hidden",
              background: "var(--perron-color-surface-raised)",
              border: "1px solid var(--perron-color-border-subtle)",
              borderRadius: "var(--perron-radius-lg)",
            }}
          >
            <CaseStatic id={id} />
          </div>
          <nav
            aria-label={t("More projects")}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "8px 24px",
              fontSize: "15.5px",
            }}
          >
            <a href={workPath(lang, prev.id)} style={LINK}>
              {t("← {name}", { name: t(prev.name) })}
            </a>
            <a href={home + "#contact"} style={LINK}>
              {t("Get in touch")}
            </a>
            <a href={workPath(lang, next.id)} style={LINK}>
              {t("{name} →", { name: t(next.name) })}
            </a>
          </nav>
        </main>
        <Footer lang={lang} />
      </div>
    </LocaleProvider>
  );
}
