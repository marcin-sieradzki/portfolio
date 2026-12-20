/* Markup generated from the Version E prototype (Site-E-Face.dc.html) by scripts/dc-to-jsx. Edit it here freely: the generator was a one-off. */

import { useT } from "@/i18n/LocaleProvider";
import { CaseSummary } from "./CaseSummary";
export function CaseVendorMasterData() {
  const t = useT();
  return (
    <article style={{ display: "flex", flexDirection: "column" }}>
      <figure style={{ margin: "0", flex: "none" }}>
        {/* On a narrow screen the drawing keeps a readable size and scrolls sideways. */}
        <div
          className="cs-stage"
          tabIndex={0}
          style={{
            position: "relative",
            overflowX: "auto",
            overflowY: "hidden",
            overscrollBehaviorX: "contain",
            backgroundColor: "var(--perron-color-surface-default)",
          }}
        >
          <div
            style={{
              width: "max(100%, 760px)",
              aspectRatio: "1040 / 380",
              backgroundImage: "radial-gradient(var(--perron-color-border-subtle) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <svg
              viewBox="0 0 1040 380"
              preserveAspectRatio="xMidYMid slice"
              role="img"
              aria-label={t(
                "A quay at night. A crane lifts a pink container off a ship. In the middle a vendor record shows form fields for Denmark: two are marked as changed and one is dashed because the ruleset leaves it out. On the right a gate with two lamps, maker and checker, opens its barrier to the master data once both are green.",
              )}
              style={{ display: "block", width: "100%", height: "100%" }}
            >
              <rect x="0" y="296" width="132" height="84" style={{ fill: "var(--perron-color-map-water)" }} />
              <path
                d="M-20 250H96L84 304H-20Z"
                strokeWidth="1.5"
                strokeLinejoin="round"
                style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-shape)" }}
              />
              <rect
                x="8"
                y="226"
                width="40"
                height="22"
                rx="1.5"
                opacity="0.9"
                style={{ fill: "var(--site-color-accent-blue)" }}
              />
              <rect
                x="50"
                y="226"
                width="40"
                height="22"
                rx="1.5"
                style={{ fill: "var(--site-color-art-shape-strong)" }}
              />
              <rect
                x="8"
                y="202"
                width="40"
                height="22"
                rx="1.5"
                opacity="0.9"
                style={{ fill: "var(--site-color-accent-yellow)" }}
              />
              <path
                d="M-80 304q20 -5 40 0t40 0q20 -5 40 0t40 0q20 -5 40 0t40 0"
                fill="none"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="mv"
                style={{ stroke: "var(--site-color-art-sea-wave)", animation: "csDrift 5s linear infinite" }}
              />
              <rect x="132" y="316" width="908" height="64" style={{ fill: "var(--site-color-art-paper-deep)" }} />
              <path
                d="M132 316H1040M132 316V380"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-shape)" }}
              />
              <path
                d="M160 316l-12 12M184 316l-12 12M208 316l-12 12M232 316l-12 12M256 316l-12 12M280 316l-12 12M304 316l-12 12M328 316l-12 12M352 316l-12 12M376 316l-12 12M400 316l-12 12M424 316l-12 12M448 316l-12 12M472 316l-12 12M496 316l-12 12M520 316l-12 12M544 316l-12 12M568 316l-12 12M592 316l-12 12M616 316l-12 12M640 316l-12 12M664 316l-12 12M688 316l-12 12M712 316l-12 12M736 316l-12 12M760 316l-12 12M784 316l-12 12M808 316l-12 12M832 316l-12 12M856 316l-12 12M880 316l-12 12M904 316l-12 12M928 316l-12 12M952 316l-12 12M976 316l-12 12M1000 316l-12 12M1024 316l-12 12M1048 316l-12 12"
                fill="none"
                strokeWidth="1"
                style={{ stroke: "var(--site-color-art-line-subtle)" }}
              />
              <g>
                <path
                  d="M168 316V112M256 316V112M168 284H256M168 232L256 284M256 232L168 284M168 232H256"
                  fill="none"
                  strokeWidth="5"
                  strokeLinejoin="round"
                  style={{ stroke: "var(--site-color-art-shape)" }}
                />
                <path
                  d="M40 112H336"
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="round"
                  style={{ stroke: "var(--site-color-art-shape-strong)" }}
                />
                <path
                  d="M212 56L60 112M212 56L330 112M212 56V112"
                  fill="none"
                  strokeWidth="2"
                  style={{ stroke: "var(--site-color-art-shape)" }}
                />
                <rect
                  x="262"
                  y="116"
                  width="26"
                  height="20"
                  rx="3"
                  strokeWidth="1.5"
                  style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-shape-strong)" }}
                />
                <rect
                  x="267"
                  y="121"
                  width="9"
                  height="7"
                  rx="1"
                  opacity="0.8"
                  style={{ fill: "var(--perron-color-text-info)" }}
                />
                <rect
                  x="152"
                  y="308"
                  width="32"
                  height="8"
                  rx="2"
                  strokeWidth="1.5"
                  style={{ fill: "var(--site-color-art-line)", stroke: "var(--site-color-art-shape-strong)" }}
                />
                <rect
                  x="240"
                  y="308"
                  width="32"
                  height="8"
                  rx="2"
                  strokeWidth="1.5"
                  style={{ fill: "var(--site-color-art-line)", stroke: "var(--site-color-art-shape-strong)" }}
                />
                <circle
                  cx="212"
                  cy="54"
                  r="2.6"
                  className="mv"
                  style={{ fill: "var(--site-color-accent-red)", animation: "csPulse 2.4s ease-in-out infinite" }}
                />
                <rect
                  x="292"
                  y="107"
                  width="28"
                  height="8"
                  rx="2"
                  strokeWidth="1.5"
                  style={{ fill: "var(--site-color-art-line)", stroke: "var(--site-color-art-shape-strong)" }}
                />
              </g>
              <g className="mv" style={{ animation: "csHoist 3.4s ease-in-out infinite alternate" }}>
                <path
                  d="M298 115V178M314 115V178"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-art-shape-strong)" }}
                />
                <rect
                  x="288"
                  y="176"
                  width="36"
                  height="5"
                  rx="1.5"
                  style={{ fill: "var(--site-color-art-shape-strong)" }}
                />
                <rect x="274" y="182" width="64" height="30" rx="2" style={{ fill: "var(--site-color-accent-pink)" }} />
                <path
                  d="M284 186v22M293 186v22M302 186v22M311 186v22M320 186v22M329 186v22"
                  fill="none"
                  strokeWidth="1"
                  opacity="0.25"
                  style={{ stroke: "var(--site-color-art-paper)" }}
                />
              </g>
              <text
                x="376"
                y="66"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="10.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                {t("ruleset engine · fields per country and entity")}
              </text>
              <rect
                x="376"
                y="78"
                width="330"
                height="226"
                rx="10"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-raised)", stroke: "var(--site-color-art-shape)" }}
              />
              <path d="M376 114H706" fill="none" strokeWidth="1.5" style={{ stroke: "var(--site-color-art-line)" }} />
              <text
                x="392"
                y="101"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="11"
                fontWeight="600"
                style={{ fill: "var(--site-color-art-ink)" }}
              >
                {t("vendor record")}
              </text>
              <rect
                x="588"
                y="87"
                width="30"
                height="19"
                rx="9.5"
                strokeWidth="1.5"
                style={{
                  fill: "color-mix(in srgb, var(--site-color-accent-pink) 14%, transparent)",
                  stroke: "var(--site-color-accent-pink)",
                }}
              />
              <text
                x="603"
                y="100.4"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="9.5"
                fontWeight="600"
                style={{ fill: "var(--site-color-accent-pink)" }}
              >
                DK
              </text>
              <rect
                x="624"
                y="87"
                width="30"
                height="19"
                rx="9.5"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-line)" }}
              />
              <text
                x="639"
                y="100.4"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="9.5"
                fontWeight="600"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                IN
              </text>
              <rect
                x="660"
                y="87"
                width="30"
                height="19"
                rx="9.5"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-line)" }}
              />
              <text
                x="675"
                y="100.4"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="9.5"
                fontWeight="600"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                US
              </text>
              <rect x="402" y="133" width="64" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
              <rect
                x="486"
                y="128"
                width="204"
                height="16"
                rx="4"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-paper)", stroke: "var(--site-color-art-line)" }}
              />
              <rect x="494" y="133" width="86" height="6" rx="3" style={{ fill: "var(--site-color-art-ink-muted)" }} />
              <rect x="402" y="158" width="64" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
              <rect
                x="486"
                y="153"
                width="204"
                height="16"
                rx="4"
                strokeWidth="1.5"
                style={{
                  fill: "color-mix(in srgb, var(--site-color-accent-pink) 12%, transparent)",
                  stroke: "var(--site-color-accent-pink)",
                }}
              />
              <rect x="494" y="158" width="46" height="6" rx="3" style={{ fill: "var(--site-color-art-ink-muted)" }} />
              <path
                d="M492 161L542 161"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-ink-soft)" }}
              />
              <path
                d="M550 161h10m-3.5-3.5l3.5 3.5-3.5 3.5"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--site-color-accent-pink)" }}
              />
              <rect x="570" y="158" width="58" height="6" rx="3" style={{ fill: "var(--site-color-accent-pink)" }} />
              <circle cx="392" cy="161" r="3" style={{ fill: "var(--site-color-accent-pink)" }} />
              <rect x="402" y="183" width="46" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
              <rect
                x="486"
                y="178"
                width="204"
                height="16"
                rx="4"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-paper)", stroke: "var(--site-color-art-line)" }}
              />
              <rect x="494" y="183" width="54" height="6" rx="3" style={{ fill: "var(--site-color-art-ink-muted)" }} />
              <rect
                x="402"
                y="208"
                width="58"
                height="6"
                rx="3"
                fill="none"
                strokeWidth="1"
                strokeDasharray="3 3"
                style={{ stroke: "var(--site-color-art-shape)" }}
              />
              <rect
                x="486"
                y="203"
                width="204"
                height="16"
                rx="4"
                fill="none"
                strokeWidth="1"
                strokeDasharray="4 4"
                style={{ stroke: "var(--site-color-art-shape)" }}
              />
              <rect x="402" y="233" width="64" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
              <rect
                x="486"
                y="228"
                width="204"
                height="16"
                rx="4"
                strokeWidth="1.5"
                style={{
                  fill: "color-mix(in srgb, var(--site-color-accent-pink) 12%, transparent)",
                  stroke: "var(--site-color-accent-pink)",
                }}
              />
              <rect x="494" y="233" width="46" height="6" rx="3" style={{ fill: "var(--site-color-art-ink-muted)" }} />
              <path
                d="M492 236L542 236"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-ink-soft)" }}
              />
              <path
                d="M550 236h10m-3.5-3.5l3.5 3.5-3.5 3.5"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--site-color-accent-pink)" }}
              />
              <rect x="570" y="233" width="58" height="6" rx="3" style={{ fill: "var(--site-color-accent-pink)" }} />
              <circle cx="392" cy="236" r="3" style={{ fill: "var(--site-color-accent-pink)" }} />
              <rect x="402" y="258" width="64" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
              <rect
                x="486"
                y="253"
                width="204"
                height="16"
                rx="4"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-paper)", stroke: "var(--site-color-art-line)" }}
              />
              <rect x="494" y="258" width="86" height="6" rx="3" style={{ fill: "var(--site-color-art-ink-muted)" }} />
              <rect
                x="392"
                y="273"
                width="122"
                height="20"
                rx="10"
                style={{ fill: "color-mix(in srgb, var(--site-color-accent-pink) 14%, transparent)" }}
              />
              <text
                x="453"
                y="286.6"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="9.5"
                fontWeight="600"
                style={{ fill: "var(--site-color-accent-pink)" }}
              >
                {t("delta · 2 changed")}
              </text>
              <text
                x="690"
                y="286.6"
                textAnchor="end"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="9.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-muted)" }}
              >
                {t("dashed: not in this ruleset")}
              </text>
              <path
                d="M716 190H744"
                fill="none"
                strokeWidth="2.5"
                strokeDasharray="3 9"
                strokeLinecap="round"
                className="mv"
                style={{ stroke: "var(--site-color-accent-pink)", animation: "csFlow 1.4s linear infinite" }}
              />
              <path
                d="M742 183l8 7-8 7"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--site-color-accent-pink)" }}
              />
              <path
                d="M346 196H362"
                fill="none"
                strokeWidth="2.5"
                strokeDasharray="3 9"
                strokeLinecap="round"
                className="mv"
                style={{ stroke: "var(--site-color-accent-pink)", animation: "csFlow 1.4s linear infinite" }}
              />
              <path
                d="M360 189l8 7-8 7"
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--site-color-accent-pink)" }}
              />
              <text
                x="764"
                y="120"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="10.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                {t("maker-checker approval")}
              </text>
              <rect
                x="772"
                y="176"
                width="12"
                height="140"
                rx="2"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <circle
                cx="778"
                cy="158"
                r="16"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-raised)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <circle
                cx="778"
                cy="158"
                r="10.5"
                strokeWidth="1.5"
                style={{
                  fill: "color-mix(in srgb, var(--site-color-accent-green) 16%, transparent)",
                  stroke: "var(--site-color-accent-green)",
                }}
              />
              <path
                d="M773.6 158l3 3 5.6-6.2"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: "var(--site-color-accent-green)" }}
              />
              <text
                x="778"
                y="336"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="10.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                maker
              </text>
              <rect
                x="852"
                y="176"
                width="12"
                height="140"
                rx="2"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <circle
                cx="858"
                cy="158"
                r="16"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-raised)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <g className="mv" style={{ animation: "csLamp 6s ease-in-out infinite" }}>
                <circle
                  cx="858"
                  cy="158"
                  r="10.5"
                  strokeWidth="1.5"
                  style={{
                    fill: "color-mix(in srgb, var(--site-color-accent-green) 16%, transparent)",
                    stroke: "var(--site-color-accent-green)",
                  }}
                />
                <path
                  d="M853.6 158l3 3 5.6-6.2"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
              </g>
              <text
                x="858"
                y="336"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="10.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                checker
              </text>
              <g transform="translate(864 240)">
                <g className="mv" style={{ transformOrigin: "0 0", animation: "csGate 6s ease-in-out infinite" }}>
                  <rect x="0" y="-4" width="96" height="8" rx="2" style={{ fill: "var(--site-color-art-ink)" }} />
                  <rect x="14" y="-4" width="10" height="8" style={{ fill: "var(--site-color-accent-pink)" }} />
                  <rect x="36" y="-4" width="10" height="8" style={{ fill: "var(--site-color-accent-pink)" }} />
                  <rect x="58" y="-4" width="10" height="8" style={{ fill: "var(--site-color-accent-pink)" }} />
                  <rect x="80" y="-4" width="10" height="8" style={{ fill: "var(--site-color-accent-pink)" }} />
                </g>
              </g>
              <circle cx="864" cy="240" r="5" style={{ fill: "var(--site-color-art-shape-strong)" }} />
              <path
                d="M962 256v52a26 9 0 0 0 52 0v-52"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-raised)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <ellipse
                cx="988"
                cy="256"
                rx="26"
                ry="9"
                strokeWidth="1.5"
                style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-shape-strong)" }}
              />
              <path
                d="M962 274a26 9 0 0 0 52 0M962 292a26 9 0 0 0 52 0"
                fill="none"
                strokeWidth="1.5"
                style={{ stroke: "var(--site-color-art-shape)" }}
              />
              <text
                x="988"
                y="336"
                textAnchor="middle"
                fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                fontSize="10.5"
                fontWeight="500"
                style={{ fill: "var(--site-color-art-ink-soft)" }}
              >
                {t("master data")}
              </text>
            </svg>
          </div>
        </div>
        <figcaption
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            boxSizing: "border-box",
            padding: "12px clamp(20px, 4vw, 40px)",
            paddingRight: "clamp(20px, 4vw, 40px)",
            borderTop: "1px solid var(--perron-color-border-subtle)",
            borderBottom: "1px solid var(--perron-color-border-subtle)",
            font: "500 12.5px/1.55 var(--perron-font-family-data)",
            color: "var(--perron-color-text-secondary)",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              flex: "none",
              width: "8px",
              height: "8px",
              marginTop: "6px",
              borderRadius: "50%",
              background: "var(--site-color-accent-pink)",
            }}
          />
          <span>
            {t(
              "A quay. The ruleset decides which fields a vendor record has, the delta marks what changed, and the gate opens once maker and checker have both signed.",
            )}
            <span className="cs-swipe"> {t("Swipe sideways to see all of it.")}</span>
          </span>
        </figcaption>
      </figure>
      <div
        style={{
          boxSizing: "border-box",
          padding: "clamp(24px, 4vw, 40px)",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <header style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "10px 14px",
              font: "600 12px/1.3 var(--perron-font-family-body)",
              letterSpacing: "0.88px",
              textTransform: "uppercase",
              color: "var(--perron-color-text-secondary)",
            }}
          >
            <span>{t("Maersk · 2021 to 2024")}</span>
          </div>
          <h2
            id="case-title-vendor"
            style={{
              fontFamily: "var(--perron-font-family-display)",
              margin: "0",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: "1.04",
              letterSpacing: "-0.03em",
              fontWeight: "700",
              textWrap: "balance",
            }}
          >
            Vendor Management
          </h2>
          <p
            style={{
              margin: "0",
              maxWidth: "760px",
              fontSize: "clamp(18px, 2vw, 21px)",
              lineHeight: "1.35",
              color: "var(--perron-color-text-primary)",
              textWrap: "balance",
            }}
          >
            {t("The rules decide the form. The delta shows what changed.")}
          </p>
        </header>
        <CaseSummary id="vendor" />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px 56px" }}>
          <div style={{ flex: "3 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
            <section style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <h3
                style={{
                  margin: "0",
                  font: "600 12px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  color: "var(--perron-color-text-secondary)",
                }}
              >
                {t("What it is")}
              </h3>
              <p
                style={{
                  margin: "0",
                  fontSize: "16.5px",
                  lineHeight: "1.6",
                  color: "var(--perron-color-text-secondary)",
                }}
              >
                {t(
                  "The app for Maersk's supplier records. I led its product development and built it full stack: the PostgreSQL migrations, the .NET APIs and the UI, on top of a ruleset engine that decides at runtime, per country and entity, which fields exist and how they validate. A delta engine shows approvers exactly what changed.",
                )}
              </p>
            </section>
            <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3
                style={{
                  margin: "0",
                  font: "600 12px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  color: "var(--perron-color-text-secondary)",
                }}
              >
                {t("How it works")}
              </h3>
              <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column" }}>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20px" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-pink)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      flex: "none",
                      width: "14px",
                      height: "14px",
                      marginTop: "5px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "var(--perron-color-surface-raised)",
                      border: "3px solid var(--perron-color-text-primary)",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                    <strong style={{ fontSize: "15.5px", lineHeight: "1.45", fontWeight: "700" }}>
                      {t("Ruleset engine")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t("Decides at runtime, per country and entity, which fields exist and how they validate.")}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20px" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-pink)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      flex: "none",
                      width: "14px",
                      height: "14px",
                      marginTop: "5px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "var(--perron-color-surface-raised)",
                      border: "3px solid var(--perron-color-text-primary)",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                    <strong style={{ fontSize: "15.5px", lineHeight: "1.45", fontWeight: "700" }}>
                      {t("Delta engine")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t("Shows approvers exactly what changed.")}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20px" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-pink)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      flex: "none",
                      width: "14px",
                      height: "14px",
                      marginTop: "5px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "var(--perron-color-surface-raised)",
                      border: "3px solid var(--perron-color-text-primary)",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                    <strong style={{ fontSize: "15.5px", lineHeight: "1.45", fontWeight: "700" }}>
                      {t("Maker-checker approvals")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t("One person makes a change, and a second person approves it.")}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "0" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "relative",
                      flex: "none",
                      width: "14px",
                      height: "14px",
                      marginTop: "5px",
                      boxSizing: "border-box",
                      borderRadius: "50%",
                      background: "var(--perron-color-surface-raised)",
                      border: "3px solid var(--perron-color-text-primary)",
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "0" }}>
                    <strong style={{ fontSize: "15.5px", lineHeight: "1.45", fontWeight: "700" }}>
                      {t("My part")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "I led the product development: I worked out with the business what the app had to do and turned it into requirements. Then I built it full stack: the PostgreSQL migrations, the RESTful .NET APIs, the ruleset UI and the approval workflow.",
                      )}
                    </span>
                  </div>
                </li>
              </ol>
            </section>
          </div>
          <aside
            aria-label={t("Project facts")}
            style={{
              flex: "2 1 300px",
              minWidth: "0",
              boxSizing: "border-box",
              padding: "24px",
              background: "var(--perron-color-surface-default)",
              border: "1px solid var(--perron-color-border-subtle)",
              borderRadius: "var(--perron-radius-lg)",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
            }}
          >
            <dl style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <dt
                  style={{
                    font: "600 12px/1.3 var(--perron-font-family-body)",
                    letterSpacing: "0.88px",
                    textTransform: "uppercase",
                    color: "var(--perron-color-text-secondary)",
                  }}
                >
                  {t("Where")}
                </dt>
                <dd style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.4", fontWeight: "600" }}>
                  A.P. Moller - Maersk
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <dt
                  style={{
                    font: "600 12px/1.3 var(--perron-font-family-body)",
                    letterSpacing: "0.88px",
                    textTransform: "uppercase",
                    color: "var(--perron-color-text-secondary)",
                  }}
                >
                  {t("When")}
                </dt>
                <dd style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.4", fontWeight: "600" }}>
                  {t("Nov 2021 to Dec 2024")}
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <dt
                  style={{
                    font: "600 12px/1.3 var(--perron-font-family-body)",
                    letterSpacing: "0.88px",
                    textTransform: "uppercase",
                    color: "var(--perron-color-text-secondary)",
                  }}
                >
                  {t("Role")}
                </dt>
                <dd style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.4", fontWeight: "600" }}>
                  Senior Software Engineer
                </dd>
              </div>
            </dl>
            <ul
              aria-label={t("Keywords")}
              style={{
                margin: "0",
                padding: "22px 0 0",
                borderTop: "1px solid var(--perron-color-border-subtle)",
                listStyle: "none",
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
              }}
            >
              <li
                style={{
                  padding: "3px 10px",
                  borderRadius: "var(--perron-radius-full)",
                  font: "600 11px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  border: "1px dashed var(--perron-color-border-strong)",
                  color: "var(--perron-color-text-primary)",
                }}
              >
                PostgreSQL
              </li>
              <li
                style={{
                  padding: "3px 10px",
                  borderRadius: "var(--perron-radius-full)",
                  font: "600 11px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  border: "1px dashed var(--perron-color-border-strong)",
                  color: "var(--perron-color-text-primary)",
                }}
              >
                {t(".NET APIs")}
              </li>
              <li
                style={{
                  padding: "3px 10px",
                  borderRadius: "var(--perron-radius-full)",
                  font: "600 11px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  border: "1px dashed var(--perron-color-border-strong)",
                  color: "var(--perron-color-text-primary)",
                }}
              >
                {t("RESTful APIs")}
              </li>
              <li
                style={{
                  padding: "3px 10px",
                  borderRadius: "var(--perron-radius-full)",
                  font: "600 11px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  border: "1px dashed var(--perron-color-border-strong)",
                  color: "var(--perron-color-text-primary)",
                }}
              >
                {t("Ruleset engine")}
              </li>
              <li
                style={{
                  padding: "3px 10px",
                  borderRadius: "var(--perron-radius-full)",
                  font: "600 11px/1.3 var(--perron-font-family-body)",
                  letterSpacing: "0.88px",
                  textTransform: "uppercase",
                  border: "1px dashed var(--perron-color-border-strong)",
                  color: "var(--perron-color-text-primary)",
                }}
              >
                Maker-checker
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </article>
  );
}
