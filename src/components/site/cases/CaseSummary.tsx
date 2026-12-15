/* The top of every project, under its title: three short lines (my part, what came of it, what it is built with),
   so a reader who opens many projects at once knows in a few seconds what I did there. A live project also shows a
   screenshot of the real product. The text is in PROJECTS (src/lib/works.ts). */
import { useT } from "@/i18n/LocaleProvider";
import { PROJECTS, type ProjectId } from "@/lib/works";

export function CaseSummary({ id }: { id: ProjectId }) {
  const t = useT();
  const p = PROJECTS.find((x) => x.id === id)!;
  const rows = [
    ["role", t("My part")],
    ["result", t("Result")],
    ["stack", t("Built with")],
  ] as const;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <dl
        aria-label={t("Summary")}
        style={{
          margin: "0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
          gap: "1px",
          overflow: "hidden",
          background: "var(--perron-color-border-subtle)",
          border: "1px solid var(--perron-color-border-subtle)",
          borderRadius: "var(--perron-radius-lg)",
        }}
      >
        {rows.map(([key, label]) => (
          <div
            key={key}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              padding: "16px 18px",
              background: "var(--perron-color-surface-raised)",
            }}
          >
            <dt
              style={{
                font: "600 12px/1.3 var(--perron-font-family-body)",
                letterSpacing: "0.88px",
                textTransform: "uppercase",
                color: "var(--perron-color-text-secondary)",
              }}
            >
              {label}
            </dt>
            <dd
              style={{
                margin: "0",
                fontSize: "16.5px",
                lineHeight: "1.45",
                fontWeight: "600",
                color: "var(--perron-color-text-primary)",
              }}
            >
              {t(p.summary[key])}
            </dd>
          </div>
        ))}
      </dl>
      {p.shot ? <Shot id={id} shot={p.shot} /> : null}
    </div>
  );
}

/* A screenshot of the live product, in two sizes. It is below the fold of every page, so it loads lazily. */
export function Shot({
  id,
  shot,
  sizes = "(max-width: 900px) 100vw, 900px",
  crop,
}: {
  id: ProjectId;
  shot: { alt: string; w: number; h: number };
  sizes?: string;
  crop?: string /* an aspect ratio to cut the top of the screenshot to, where the full height would be too tall */;
}) {
  const t = useT();
  return (
    // Static export: next/image would ship the file unoptimised anyway, so a plain img with srcset does the same job.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/work/${id}-800.webp`}
      srcSet={`/work/${id}-800.webp 800w, /work/${id}-1600.webp 1600w`}
      sizes={sizes}
      width={shot.w}
      height={shot.h}
      alt={t(shot.alt)}
      loading="lazy"
      decoding="async"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        ...(crop ? { aspectRatio: crop, objectFit: "cover", objectPosition: "left top" } : {}),
        border: "1px solid var(--perron-color-border-subtle)",
        borderRadius: "var(--perron-radius-lg)",
        background: "var(--perron-color-surface-inset)",
      }}
    />
  );
}
