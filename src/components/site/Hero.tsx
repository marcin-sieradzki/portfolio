/* Markup generated from the Version E prototype (Site-E-Face.dc.html) by scripts/dc-to-jsx. Edit it here freely: the generator was a one-off. */
import type { Locale } from "@/i18n/config";
import { translator } from "@/i18n/translate";
import { Portrait } from "./Portrait";

export function Hero({ lang }: { lang: Locale }) {
  const t = translator(lang);
  return (
    <section
      id="top"
      style={{
        position: "relative",
        borderTop: "1px solid var(--perron-color-border-subtle)",
        borderBottom: "1px solid var(--perron-color-border-subtle)",
        backgroundColor: "var(--perron-color-surface-default)",
        backgroundImage: "radial-gradient(var(--perron-color-border-subtle) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "72px 32px 64px",
          display: "flex",
          flexDirection: "column",
          gap: "64px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "56px" }}>
          <div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
            <p
              style={{
                margin: "0",
                font: "600 12px/1.3 var(--perron-font-family-body)",
                letterSpacing: "0.88px",
                textTransform: "uppercase",
                color: "var(--perron-color-text-secondary)",
              }}
            >
              Lead Software Engineer · Apps · Design systems · AI-native
            </p>
            <h1
              style={{
                fontFamily: "var(--perron-font-family-display)",
                margin: "0",
                fontSize: "clamp(38px, 5vw, 68px)",
                lineHeight: "1.02",
                letterSpacing: "-0.03em",
                fontWeight: "700",
              }}
            >
              <span style={{ display: "block" }}>{t("Hi, I'm Marcin.")}</span>
              <span style={{ display: "block" }}>{t("I build apps")}</span>
              <span style={{ display: "block", color: "var(--perron-color-text-success)" }}>
                <span style={{ position: "relative", display: "inline-block" }}>
                  {t("and design systems.")}
                  <span
                    aria-hidden="true"
                    className="mv"
                    style={{
                      display: "inline-block",
                      width: "0.07em",
                      height: "0.8em",
                      marginLeft: "0.08em",
                      background: "var(--perron-color-status-success)",
                      verticalAlign: "-0.05em",
                      animation: "blink 1.1s steps(1) infinite",
                    }}
                  />
                </span>
              </span>
            </h1>
            <p
              style={{
                margin: "0",
                maxWidth: "580px",
                fontSize: "19px",
                lineHeight: "1.55",
                color: "var(--perron-color-text-secondary)",
              }}
            >
              {t(
                "I'm a lead software engineer in Copenhagen. I build apps and the design systems behind them, and I work AI-native, with coding agents, checks and evals in how I ship.",
              )}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href="#work"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "44px",
                  boxSizing: "border-box",
                  padding: "0 20px",
                  border: "1px solid transparent",
                  borderRadius: "var(--perron-radius-md)",
                  background: "var(--perron-color-surface-inverse)",
                  color: "var(--perron-color-text-inverse)",
                  fontWeight: "600",
                  fontSize: "15px",
                  textDecoration: "none",
                }}
              >
                {t("See the work")}{" "}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a
                href="#contact"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  minHeight: "44px",
                  boxSizing: "border-box",
                  padding: "0 20px",
                  border: "1px solid var(--perron-color-border-control)",
                  borderRadius: "var(--perron-radius-md)",
                  background: "transparent",
                  color: "var(--perron-color-text-primary)",
                  fontWeight: "600",
                  fontSize: "15px",
                  textDecoration: "none",
                }}
              >
                {t("Get in touch")}
              </a>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                paddingTop: "24px",
                borderTop: "1px solid var(--perron-color-border-strong)",
              }}
            >
              <span
                style={{
                  font: "600 12px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  color: "var(--perron-color-text-secondary)",
                }}
              >
                {t("7 years at")}
              </span>
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  gap: "6px 36px",
                  fontFamily: "var(--perron-font-family-display)",
                  fontSize: "24px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.02em",
                  fontWeight: "700",
                }}
              >
                <li>Grundfos</li>
                <li>Maersk</li>
                <li>Wunderman Nordic</li>
              </ul>
            </div>
          </div>
          <div style={{ flex: "0 1 500px", minWidth: "min(300px, 100%)", display: "flex", justifyContent: "center" }}>
            {/* CONCEPT:START */}
            <Portrait />
            {/* CONCEPT:END */}
          </div>
        </div>
        {/* STATS. Each term comes before its figure in the markup, as a list needs; column-reverse shows the figure on top. */}
        <dl
          style={{
            margin: "0",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
            gap: "32px 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "flex-end",
              gap: "10px",
              paddingTop: "20px",
              borderTop: "1px solid var(--perron-color-border-strong)",
            }}
          >
            <dt style={{ fontSize: "14.5px", lineHeight: "1.45", color: "var(--perron-color-text-secondary)" }}>
              {t("years shipping production systems for large organisations")}
            </dt>
            <dd
              style={{
                margin: "0",
                font: "600 48px/1 var(--perron-font-family-data)",
                letterSpacing: "-1.92px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              7
            </dd>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "flex-end",
              gap: "10px",
              paddingTop: "20px",
              borderTop: "1px solid var(--perron-color-border-strong)",
            }}
          >
            <dt style={{ fontSize: "14.5px", lineHeight: "1.45", color: "var(--perron-color-text-secondary)" }}>
              {t("visits a day on Schedules, one of the most visited pages on Maersk.com")}
            </dt>
            <dd
              style={{
                margin: "0",
                font: "600 48px/1 var(--perron-font-family-data)",
                letterSpacing: "-1.92px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {t("~1M")}
            </dd>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "flex-end",
              gap: "10px",
              paddingTop: "20px",
              borderTop: "1px solid var(--perron-color-border-strong)",
            }}
          >
            <dt style={{ fontSize: "14.5px", lineHeight: "1.45", color: "var(--perron-color-text-secondary)" }}>
              {t("React components in the Grundfos design system, built from zero and used in 80% of repositories")}
            </dt>
            <dd
              style={{
                margin: "0",
                font: "600 48px/1 var(--perron-font-family-data)",
                letterSpacing: "-1.92px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              65
            </dd>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column-reverse",
              justifyContent: "flex-end",
              gap: "10px",
              paddingTop: "20px",
              borderTop: "1px solid var(--perron-color-border-strong)",
            }}
          >
            <dt style={{ fontSize: "14.5px", lineHeight: "1.45", color: "var(--perron-color-text-secondary)" }}>
              {t("prototypes made by designers in GDS Studio, the AI prototyping app I came up with")}
            </dt>
            <dd
              style={{
                margin: "0",
                font: "600 48px/1 var(--perron-font-family-data)",
                letterSpacing: "-1.92px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              ~500
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
