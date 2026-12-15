/* The top of every project, under its title: three short lines (my part, what came of it, what it is built with),
   so a reader who opens many projects at once knows in a few seconds what I did there. The text is in PROJECTS
   (src/lib/works.ts). */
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
  );
}
