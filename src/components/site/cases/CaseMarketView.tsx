/* Markup generated from the Version E prototype (Site-E-Face.dc.html) by scripts/dc-to-jsx. Edit it here freely: the generator was a one-off. */

import { useT } from "@/i18n/LocaleProvider";
import { CaseSummary } from "./CaseSummary";
export function CaseMarketView() {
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
                "A trading screen for BTC-USD. Candles and volume on a chart drawn by hand, a live price line and a crosshair; an order book whose levels flash as their size changes; a Replay bar set to 20x; and a strip below where the Web Worker hands the main thread one update per frame.",
              )}
              style={{ display: "block", width: "100%", height: "100%" }}
            >
              <defs>
                <linearGradient id="mv-live" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" style={{ stopColor: "var(--site-color-accent-blue)" }} />
                  <stop offset="0.5" style={{ stopColor: "var(--site-color-accent-purple)" }} />
                  <stop offset="1" style={{ stopColor: "var(--site-color-accent-pink)" }} />
                </linearGradient>
              </defs>
              <g aria-hidden="true">
                <rect
                  x="16"
                  y="14"
                  width="1008"
                  height="352"
                  rx="12"
                  strokeWidth="1"
                  style={{ fill: "var(--site-color-art-paper)", stroke: "var(--site-color-art-line-subtle)" }}
                />
                <rect x="28" y="24" width="86" height="26" rx="6" style={{ fill: "var(--site-color-art-inset)" }} />
                <text
                  x="71"
                  y="41.5"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  BTC-USD
                </text>
                <circle
                  cx="134"
                  cy="37"
                  r="4.5"
                  className="mv"
                  style={{
                    fill: "var(--site-color-accent-green)",
                    transformBox: "fill-box",
                    transformOrigin: "50% 50%",
                    animation: "ping 1.8s ease-out infinite",
                  }}
                />
                <circle cx="134" cy="37" r="4.5" style={{ fill: "var(--site-color-accent-green)" }} />
                <text
                  x="146"
                  y="41"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                >
                  {t("Live")}
                </text>
                <text
                  x="440"
                  y="41"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  1s
                </text>
                <text
                  x="484"
                  y="41"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  5s
                </text>
                <text
                  x="528"
                  y="41"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  30s
                </text>
                <rect
                  x="552"
                  y="25"
                  width="40"
                  height="24"
                  rx="5"
                  strokeWidth="1"
                  style={{ fill: "var(--site-color-art-inset)", stroke: "var(--site-color-art-line)" }}
                />
                <text
                  x="572"
                  y="41"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  1m
                </text>
                <text
                  x="716"
                  y="41"
                  textAnchor="middle"
                  fontFamily="Schibsted Grotesk, system-ui, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  {t("Order book")}
                </text>
                <text
                  x="838"
                  y="41"
                  textAnchor="middle"
                  fontFamily="Schibsted Grotesk, system-ui, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Trades")}
                </text>
                <text
                  x="930"
                  y="41"
                  textAnchor="middle"
                  fontFamily="Schibsted Grotesk, system-ui, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Depth")}
                </text>
                <rect x="668" y="52" width="96" height="2.5" fill="none" style={{ fill: "url(#mv-live)" }} />
                <path
                  d="M656 56H1012"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M16 56H1024"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M656 56V366"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M28 82H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M28 122H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M28 162H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M28 202H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M120 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.7"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M240 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.7"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M360 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.7"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M480 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.7"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M600 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                  opacity="0.7"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M620 64V262"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <rect x="626" y="79" width="22" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
                <rect x="626" y="119" width="22" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
                <rect x="626" y="159" width="22" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
                <rect x="626" y="199" width="22" height="6" rx="3" style={{ fill: "var(--site-color-art-shape)" }} />
                <path
                  d="M41 103.5V120.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="36" y="106" width="10" height="8.4" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="36"
                  y="246.8"
                  width="10"
                  height="9.2"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M57 108.9V133.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="52"
                  y="114.4"
                  width="10"
                  height="14.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="52"
                  y="238.1"
                  width="10"
                  height="17.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M73 123.4V145.1"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="68"
                  y="128.8"
                  width="10"
                  height="14.7"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="68"
                  y="232.7"
                  width="10"
                  height="23.3"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M89 141.6V151.3"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="84"
                  y="143.4"
                  width="10"
                  height="5.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="84"
                  y="242.3"
                  width="10"
                  height="13.7"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M105 141.4V157.5"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="100" y="149.2" width="10" height="6" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="100"
                  y="244.8"
                  width="10"
                  height="11.2"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M121 149.0V174.8"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="116"
                  y="155.2"
                  width="10"
                  height="10.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="116"
                  y="237.4"
                  width="10"
                  height="18.6"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M137 161.5V177.4"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="132" y="166" width="10" height="2.4" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="132"
                  y="242.5"
                  width="10"
                  height="13.5"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M153 160.3V186.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="148"
                  y="168.4"
                  width="10"
                  height="15"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="148"
                  y="245.2"
                  width="10"
                  height="10.8"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M169 181.1V199.7"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="164"
                  y="183.3"
                  width="10"
                  height="12.6"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="164"
                  y="233.4"
                  width="10"
                  height="22.6"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M185 190.0V201.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="180"
                  y="192.7"
                  width="10"
                  height="3.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="180"
                  y="241.1"
                  width="10"
                  height="14.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M201 188.4V199.3"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="196" y="192.7" width="10" height="2" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="196"
                  y="239.8"
                  width="10"
                  height="16.2"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M217 191.8V211.1"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="212"
                  y="193.6"
                  width="10"
                  height="14.6"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="212"
                  y="234.8"
                  width="10"
                  height="21.2"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M233 193.4V212.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="228"
                  y="198.1"
                  width="10"
                  height="10.1"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="228"
                  y="246.5"
                  width="10"
                  height="9.5"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M249 185.4V201.8"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="244"
                  y="190.3"
                  width="10"
                  height="7.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="244"
                  y="246.4"
                  width="10"
                  height="9.6"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M265 170.7V193.6"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="260"
                  y="177.5"
                  width="10"
                  height="12.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="260"
                  y="244.6"
                  width="10"
                  height="11.4"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M281 164.5V185.8"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="276"
                  y="170"
                  width="10"
                  height="7.6"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="276"
                  y="243.1"
                  width="10"
                  height="12.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M297 155.2V179.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="292"
                  y="158.8"
                  width="10"
                  height="11.2"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="292"
                  y="245.1"
                  width="10"
                  height="10.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M313 154.1V169.3"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="308"
                  y="158.8"
                  width="10"
                  height="3.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="308"
                  y="251.1"
                  width="10"
                  height="4.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M329 156.8V166.1"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="324" y="162" width="10" height="2.5" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="324"
                  y="249.1"
                  width="10"
                  height="6.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M345 147.3V170.3"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="340"
                  y="154.7"
                  width="10"
                  height="9.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="340"
                  y="249.7"
                  width="10"
                  height="6.3"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M361 136.2V161.5"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="356"
                  y="140"
                  width="10"
                  height="14.7"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="356"
                  y="241.2"
                  width="10"
                  height="14.8"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M377 126.1V144.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect x="372" y="132" width="10" height="8" rx="1" style={{ fill: "var(--site-color-accent-green)" }} />
                <rect
                  x="372"
                  y="251.3"
                  width="10"
                  height="4.7"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M393 109.3V137.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="388"
                  y="118.1"
                  width="10"
                  height="13.8"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="388"
                  y="246"
                  width="10"
                  height="10"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M409 106.6V125.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="404"
                  y="108.4"
                  width="10"
                  height="9.7"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="404"
                  y="249.9"
                  width="10"
                  height="6.1"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M425 90.0V116.2"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="420"
                  y="99.2"
                  width="10"
                  height="9.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="420"
                  y="250.6"
                  width="10"
                  height="5.4"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M441 94.1V105.8"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="436"
                  y="98.5"
                  width="10"
                  height="2"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="436"
                  y="246.9"
                  width="10"
                  height="9.1"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M457 93.5V111.4"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="452"
                  y="98.5"
                  width="10"
                  height="10.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="452"
                  y="251.6"
                  width="10"
                  height="4.4"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M473 107.0V124.1"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="468" y="108.7" width="10" height="8" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="468"
                  y="239.8"
                  width="10"
                  height="16.2"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M489 113.5V128.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="484"
                  y="116.8"
                  width="10"
                  height="7.7"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="484"
                  y="243.4"
                  width="10"
                  height="12.6"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M505 112.7V129.3"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="500"
                  y="114.6"
                  width="10"
                  height="9.9"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="500"
                  y="249.9"
                  width="10"
                  height="6.1"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M521 104.1V122.4"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="516"
                  y="112.4"
                  width="10"
                  height="2.2"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="516"
                  y="248.5"
                  width="10"
                  height="7.5"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M537 99.2V117.0"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="532"
                  y="102.7"
                  width="10"
                  height="9.7"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="532"
                  y="247.1"
                  width="10"
                  height="8.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <path
                  d="M553 94.4V113.9"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="548"
                  y="102.7"
                  width="10"
                  height="2.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="548"
                  y="246.9"
                  width="10"
                  height="9.1"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M569 102.3V115.4"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect x="564" y="105" width="10" height="7.2" rx="1" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="564"
                  y="250.3"
                  width="10"
                  height="5.7"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M585 107.1V123.5"
                  fill="none"
                  strokeWidth="1.2"
                  style={{ stroke: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="580"
                  y="112.2"
                  width="10"
                  height="5.3"
                  rx="1"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="580"
                  y="240.1"
                  width="10"
                  height="15.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <g
                  className="mv"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "50% 100%",
                    animation: "csCandle 2.4s ease-in-out infinite alternate",
                  }}
                >
                  <path
                    d="M601 116.2V126.7"
                    fill="none"
                    strokeWidth="1.2"
                    style={{ stroke: "var(--site-color-accent-red)" }}
                  />
                  <rect
                    x="596"
                    y="117.5"
                    width="10"
                    height="4.6"
                    rx="1"
                    style={{ fill: "var(--site-color-accent-red)" }}
                  />
                </g>
                <rect
                  x="596"
                  y="238.1"
                  width="10"
                  height="17.9"
                  opacity="0.45"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <path
                  d="M28 228H612"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <path
                  d="M28 122.1H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  style={{ stroke: "var(--site-color-accent-pink)" }}
                />
                <rect
                  x="616"
                  y="113.1"
                  width="36"
                  height="18"
                  rx="4"
                  style={{ fill: "var(--site-color-accent-pink)" }}
                />
                <rect
                  x="622"
                  y="120.1"
                  width="24"
                  height="4"
                  rx="2"
                  opacity="0.8"
                  style={{ fill: "var(--site-color-text-on-accent)" }}
                />
                <circle
                  cx="601"
                  cy="122.1"
                  r="4"
                  className="mv"
                  style={{
                    fill: "var(--site-color-accent-pink)",
                    transformBox: "fill-box",
                    transformOrigin: "50% 50%",
                    animation: "ping 1.6s ease-out infinite",
                  }}
                />
                <path
                  d="M361 64V262"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                  style={{ stroke: "var(--site-color-art-ink-muted)" }}
                />
                <path
                  d="M28 126.2H612"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                  style={{ stroke: "var(--site-color-art-ink-muted)" }}
                />
                <rect x="333" y="264" width="56" height="16" rx="4" style={{ fill: "var(--site-color-art-ink)" }} />
                <rect
                  x="343"
                  y="270"
                  width="36"
                  height="4"
                  rx="2"
                  opacity="0.9"
                  style={{ fill: "var(--site-color-art-paper)" }}
                />
                <text
                  x="36"
                  y="78"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  O
                </text>
                <rect
                  x="48"
                  y="72"
                  width="34"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-shape-strong)" }}
                />
                <text
                  x="94"
                  y="78"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  H
                </text>
                <rect
                  x="106"
                  y="72"
                  width="34"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-shape-strong)" }}
                />
                <text
                  x="152"
                  y="78"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  L
                </text>
                <rect
                  x="164"
                  y="72"
                  width="34"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-shape-strong)" }}
                />
                <text
                  x="210"
                  y="78"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  C
                </text>
                <rect
                  x="222"
                  y="72"
                  width="34"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-shape-strong)" }}
                />
                <rect
                  x="150"
                  y="286"
                  width="420"
                  height="32"
                  rx="16"
                  strokeWidth="1"
                  style={{ fill: "var(--site-color-art-raised)", stroke: "var(--site-color-art-line)" }}
                />
                <path d="M170 295.5v13l10-6.5z" style={{ fill: "var(--site-color-art-ink)" }} />
                <text
                  x="190"
                  y="306"
                  fontFamily="Schibsted Grotesk, system-ui, sans-serif"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  {t("Replay")}
                </text>
                <text
                  x="279"
                  y="306"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  1x
                </text>
                <text
                  x="315"
                  y="306"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  5x
                </text>
                <rect x="334" y="292" width="34" height="20" rx="10" fill="none" style={{ fill: "url(#mv-live)" }} />
                <text
                  x="351"
                  y="306"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-text-on-accent)" }}
                >
                  20x
                </text>
                <rect
                  x="380"
                  y="300.5"
                  width="168"
                  height="3"
                  rx="1.5"
                  style={{ fill: "var(--site-color-art-inset)" }}
                />
                <g className="mv" style={{ "--cs-d": "150px", animation: "csShift 6s linear infinite" }}>
                  <rect x="380" y="300.5" width="6" height="3" fill="none" style={{ fill: "url(#mv-live)" }} />
                  <circle cx="386" cy="302" r="5.5" style={{ fill: "var(--site-color-art-ink)" }} />
                </g>
                <path
                  d="M16 330H656"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <rect x="28" y="338" width="176" height="20" rx="5" style={{ fill: "var(--site-color-art-inset)" }} />
                <text
                  x="38"
                  y="352"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  Web Worker
                </text>
                <circle cx="190" cy="348" r="3" style={{ fill: "var(--site-color-accent-blue)" }} />
                <path
                  d="M212 348H424"
                  fill="none"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  className="mv"
                  style={{ stroke: "var(--site-color-accent-blue)", animation: "csFlow 1.2s linear infinite" }}
                />
                <path d="M424 343.5l7 4.5-7 4.5z" style={{ fill: "var(--site-color-accent-blue)" }} />
                <text
                  x="318"
                  y="341"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                >
                  {t("one update per frame")}
                </text>
                <rect x="438" y="338" width="206" height="20" rx="5" style={{ fill: "var(--site-color-art-inset)" }} />
                <text
                  x="448"
                  y="352"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="10.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink)" }}
                >
                  {t("Main thread paints")}
                </text>
                <text
                  x="672"
                  y="76"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Price")}
                </text>
                <text
                  x="1000"
                  y="76"
                  textAnchor="end"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Size")}
                </text>
                <rect
                  x="938"
                  y="86"
                  width="66"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect x="672" y="90" width="56" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="958"
                  y="90"
                  width="42"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="860"
                  y="100"
                  width="144"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="668"
                  y="100"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{ fill: "var(--site-color-accent-red)", animation: "csFlash 3.2s ease-out 1.03s infinite" }}
                />
                <rect x="672" y="104" width="56" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="964"
                  y="104"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="911"
                  y="114"
                  width="93"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect x="672" y="118" width="52" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="970"
                  y="118"
                  width="30"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="806"
                  y="128"
                  width="198"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect x="672" y="132" width="52" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="964"
                  y="132"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="884"
                  y="142"
                  width="120"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="668"
                  y="142"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{ fill: "var(--site-color-accent-red)", animation: "csFlash 3.2s ease-out 0.52s infinite" }}
                />
                <rect x="672" y="146" width="60" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="964"
                  y="146"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="950"
                  y="156"
                  width="54"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect x="672" y="160" width="56" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="970"
                  y="160"
                  width="30"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="968"
                  y="170"
                  width="36"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-red)" }}
                />
                <rect
                  x="668"
                  y="170"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{
                    fill: "var(--site-color-accent-red)",
                    animation: "csFlash 3.2s ease-out 1.6800000000000002s infinite",
                  }}
                />
                <rect x="672" y="174" width="60" height="5" rx="2.5" style={{ fill: "var(--site-color-accent-red)" }} />
                <rect
                  x="976"
                  y="174"
                  width="24"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <path
                  d="M668 186H1004"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <rect x="672" y="193" width="70" height="8" rx="3" style={{ fill: "var(--site-color-accent-pink)" }} />
                <text
                  x="1000"
                  y="201"
                  textAnchor="end"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Spread")}
                </text>
                <path
                  d="M668 208H1004"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <rect
                  x="962"
                  y="212"
                  width="42"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="668"
                  y="212"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{ fill: "var(--site-color-accent-green)", animation: "csFlash 3.2s ease-out 0.5s infinite" }}
                />
                <rect
                  x="672"
                  y="216"
                  width="52"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="964"
                  y="216"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="923"
                  y="226"
                  width="81"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="672"
                  y="230"
                  width="52"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="976"
                  y="230"
                  width="24"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="848"
                  y="240"
                  width="156"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="672"
                  y="244"
                  width="60"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="964"
                  y="244"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="899"
                  y="254"
                  width="105"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="668"
                  y="254"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{
                    fill: "var(--site-color-accent-green)",
                    animation: "csFlash 3.2s ease-out 1.6099999999999999s infinite",
                  }}
                />
                <rect
                  x="672"
                  y="258"
                  width="60"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="976"
                  y="258"
                  width="24"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="791"
                  y="268"
                  width="213"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="672"
                  y="272"
                  width="60"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="964"
                  y="272"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="872"
                  y="282"
                  width="132"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="668"
                  y="282"
                  width="336"
                  height="12"
                  opacity="0"
                  className="mv"
                  style={{ fill: "var(--site-color-accent-green)", animation: "csFlash 3.2s ease-out 2.35s infinite" }}
                />
                <rect
                  x="672"
                  y="286"
                  width="60"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="964"
                  y="286"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <rect
                  x="746"
                  y="296"
                  width="258"
                  height="12"
                  opacity="0.16"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="672"
                  y="300"
                  width="52"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-accent-green)" }}
                />
                <rect
                  x="964"
                  y="300"
                  width="36"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <path
                  d="M656 330H1024"
                  fill="none"
                  strokeWidth="1"
                  style={{ stroke: "var(--site-color-art-line-subtle)" }}
                />
                <text
                  x="672"
                  y="352"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  FPS
                </text>
                <rect
                  x="698"
                  y="345"
                  width="18"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <text
                  x="728"
                  y="352"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("Frame")}
                </text>
                <rect
                  x="768"
                  y="345"
                  width="18"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <text
                  x="798"
                  y="352"
                  fontFamily="JetBrains Mono, ui-monospace, Menlo, monospace"
                  fontSize="9.5"
                  fontWeight="600"
                  style={{ fill: "var(--site-color-art-ink-muted)" }}
                >
                  {t("msgs/s")}
                </text>
                <rect
                  x="846"
                  y="345"
                  width="18"
                  height="5"
                  rx="2.5"
                  style={{ fill: "var(--site-color-art-ink-soft)" }}
                />
                <path
                  d="M900.0 343.1 L905.4 345.2 L910.8 343.0 L916.2 347.0 L921.6 348.0 L927.0 342.7 L932.4 341.1 L937.8 342.3 L943.2 342.7 L948.6 342.6 L954.0 343.3 L959.4 348.0 L964.8 345.3 L970.2 346.8 L975.6 349.7 L981.0 349.7 L986.4 347.5 L991.8 347.7 L997.2 343.8 L1002.6 341.4"
                  fill="none"
                  strokeWidth="1.3"
                  style={{ stroke: "var(--site-color-accent-green)" }}
                />
              </g>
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
              background: "var(--site-color-accent-red)",
            }}
          />
          <span>
            {t(
              "A trading screen: candles drawn on canvas, an order book that flashes as levels change, and Replay at 20x. The worker sends one update per frame, and the main thread only paints.",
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
            <span>{t("Own time \u00b7 2026")}</span>
            <span
              style={{
                padding: "3px 10px",
                borderRadius: "var(--perron-radius-full)",
                font: "600 11px/1.3 var(--perron-font-family-body)",
                letterSpacing: "0.88px",
                textTransform: "uppercase",
                border: "1px solid transparent",
                background: "var(--perron-color-surface-success)",
                color: "var(--perron-color-text-success)",
              }}
            >
              {t("Live")}
            </span>
          </div>
          <h2
            id="case-title-market-view"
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
            {t("Live market view")}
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
            {t("A trading screen that stays smooth while the market changes many times a second.")}
          </p>
        </header>
        <CaseSummary id="market-view" />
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
                  "A live crypto market view, built to show rendering performance in a trading UI. A candlestick chart drawn by hand on canvas, with pan, zoom, crosshair and volume; an order book, trades and a depth chart on Coinbase's public feed; Replay of the last 5 minutes at 1x, 5x and 20x; and a status bar with FPS, frame time and messages per second. Dark and light, WCAG 2.2 AA. Built solo with coding agents.",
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
                {t("How it stays smooth")}
              </h3>
              <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column" }}>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-red)",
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
                      {t("The market lives in a Web Worker")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "The socket, the parsing and the market state run off the main thread. The main thread only paints.",
                      )}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-red)",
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
                      {t("One pull per frame")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "Once per animation frame the view asks the worker what changed and gets just that, so a burst of messages becomes one paint, never a queue.",
                      )}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-red)",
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
                      {t("Painted outside React")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "Painters write straight into two stacked canvases and into the order book cells that changed. React renders only the shell around them.",
                      )}
                    </span>
                  </div>
                </li>
                <li style={{ position: "relative", display: "flex", gap: "16px", paddingBottom: "20" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "6px",
                      top: "14px",
                      bottom: "-8px",
                      width: "2px",
                      background: "var(--site-color-accent-red)",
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
                      {t("Replay on the same code")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "Replay plays the recorded events through a second market state, the same code as live, while live keeps running underneath.",
                      )}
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
                      {t("Measured, not guessed")}
                    </strong>
                    <span style={{ fontSize: "15px", lineHeight: "1.55", color: "var(--perron-color-text-secondary)" }}>
                      {t(
                        "Stress mode plays a recording at up to 50x its message rate, with a switch that puts each of these changes back to its before.",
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
            <dl
              style={{
                margin: "0",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(124px, 100%), 1fr))",
                gap: "20px 20px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "flex-end", gap: "5px" }}>
                <dt style={{ fontSize: "13.5px", lineHeight: "1.4", color: "var(--perron-color-text-secondary)" }}>
                  {t("chart libraries")}
                </dt>
                <dd
                  style={{
                    margin: "0",
                    font: "600 26px/1.15 var(--perron-font-family-body)",
                    letterSpacing: "-0.78px",
                  }}
                >
                  0
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "flex-end", gap: "5px" }}>
                <dt style={{ fontSize: "13.5px", lineHeight: "1.4", color: "var(--perron-color-text-secondary)" }}>
                  {t("markets")}
                </dt>
                <dd
                  style={{
                    margin: "0",
                    font: "600 26px/1.15 var(--perron-font-family-body)",
                    letterSpacing: "-0.78px",
                  }}
                >
                  2
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "flex-end", gap: "5px" }}>
                <dt style={{ fontSize: "13.5px", lineHeight: "1.4", color: "var(--perron-color-text-secondary)" }}>
                  {t("stress load")}
                </dt>
                <dd
                  style={{
                    margin: "0",
                    font: "600 26px/1.15 var(--perron-font-family-body)",
                    letterSpacing: "-0.78px",
                  }}
                >
                  50x
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column-reverse", justifyContent: "flex-end", gap: "5px" }}>
                <dt style={{ fontSize: "13.5px", lineHeight: "1.4", color: "var(--perron-color-text-secondary)" }}>
                  {t("architecture decisions")}
                </dt>
                <dd
                  style={{
                    margin: "0",
                    font: "600 26px/1.15 var(--perron-font-family-body)",
                    letterSpacing: "-0.78px",
                  }}
                >
                  16
                </dd>
              </div>
            </dl>
            <dl
              style={{
                margin: "0",
                paddingTop: "22px",
                borderTop: "1px solid var(--perron-color-border-subtle)",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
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
                  {t("Own time")}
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
                <dd style={{ margin: "0", fontSize: "15.5px", lineHeight: "1.4", fontWeight: "600" }}>2026</dd>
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
                  {t("Solo, with coding agents")}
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
                Canvas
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
                Web Worker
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
                WebSocket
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
                TypeScript
              </li>
            </ul>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                margin: "-8px 0 -10px",
                fontSize: "15.5px",
                fontWeight: "600",
              }}
            >
              <a
                href="https://market.marcinsieradzki.com"
                style={{ display: "flex", alignItems: "center", gap: "6px", padding: "11px 0", textDecoration: "none" }}
              >
                {t("Open the market view")}{" "}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </a>
              <a
                href="https://github.com/marcin-sieradzki/live-market-view"
                style={{ display: "flex", alignItems: "center", gap: "6px", padding: "11px 0", textDecoration: "none" }}
              >
                GitHub{" "}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
