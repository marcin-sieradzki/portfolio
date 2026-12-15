/* One project card of the Work section: the dashed frame that waits for the build, the card itself, the selection
   frame, the review line, the agent cursors and the "verified" badge. Every card has this one shape.
   The markup and its numbers come from the Version E prototype.
   The whole card opens the project. Once it is built, hovering it lifts it, lights its edge and nudges the arrow
   in its corner (the wk- rules in globals.css). "View project" is the same action for the keyboard, drawn as text. */
import type { CSSProperties, MouseEvent, RefObject } from "react";
import { useT } from "@/i18n/LocaleProvider";
import { AGENTS, type AgentKey, type WorkProject } from "@/lib/works";
import type { Move, WorkUnit } from "./Work";
import { Shot } from "./cases/CaseSummary";

const POINTER = "M2.2 1.6v15.2l4-3.6 2.7 5.6 2.6-1.2-2.6-5.5 5.3-.3z";
const CHIP: CSSProperties = {
  padding: "3px 10px",
  borderRadius: "var(--perron-radius-full)",
  font: "600 11px/1.3 var(--perron-font-family-body)",
  letterSpacing: "0.88px",
  textTransform: "uppercase",
};
/* The corner a selection frame is dragged out from. */
const DRAG_FROM: Record<string, CSSProperties> = {
  dragTL: { left: "0", top: "0" },
  dragTR: { right: "0", top: "0" },
  dragBR: { right: "0", bottom: "0" },
};

/* Where a part is at this build step. */
function at(m: Move | undefined, transition: string): CSSProperties {
  return m ? { opacity: m.o, transform: m.t, clipPath: m.c, transition } : {};
}

/* An agent's pointer with its name tag, on the left or the right of the pointer. */
function Agent({ agent, side }: { agent: AgentKey; side: "left" | "right" }) {
  const t = useT();
  const a = AGENTS[agent];
  return (
    <>
      <svg
        width="16"
        height="20"
        viewBox="0 0 16 20"
        aria-hidden="true"
        style={{ position: "absolute", left: "-2px", top: "-2px", overflow: "visible" }}
      >
        <path
          d={POINTER}
          strokeWidth="1.2"
          strokeLinejoin="round"
          style={{ fill: a.color, stroke: "var(--site-color-art-paper)" }}
        />
      </svg>
      <span
        style={{
          position: "absolute",
          ...(side === "left" ? { left: "12px" } : { right: "2px" }),
          top: "16px",
          padding: "3px 7px",
          borderRadius: "var(--perron-radius-xs)",
          background: a.color,
          color: "var(--site-color-text-on-accent)",
          font: "600 11px/1.3 var(--perron-font-family-data)",
          whiteSpace: "nowrap",
        }}
      >
        {t(a.name)}
      </span>
    </>
  );
}

/* A plain arrow to the right: in the card's corner and after "View project". */
function Arrow({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flex: "none" }}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function LinkArrow() {
  return (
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
  );
}

export function WorkCard({
  p,
  u,
  agents,
  boxRef,
  btnRef,
  onOpen,
  onCard,
}: {
  p: WorkProject;
  u: WorkUnit;
  agents: boolean;
  boxRef: RefObject<HTMLDivElement | null>;
  btnRef: RefObject<HTMLButtonElement | null>;
  onOpen: () => void;
  onCard: (e: MouseEvent<HTMLElement>) => void;
}) {
  const t = useT();
  const lead = AGENTS[p.lead];
  const typed = p.build.parts.h?.[0] === "type"; /* a typed title is as wide as its text, so the caret stops there */
  const down = p.sweep.dir === "down";
  const sweepColor = AGENTS[p.sweep.agent].color;
  const links = p.links ?? [];
  return (
    <div
      ref={boxRef}
      className="wk-box"
      data-built={u.okO === "1" ? "" : undefined}
      style={{ position: "relative", minWidth: "0", display: "flex", flexDirection: "column" }}
    >
      {/* the dashed frame that waits for the build */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "0",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `1px dashed ${u.wire}`,
          borderRadius: "var(--perron-radius-lg)",
          opacity: u.wireO,
          transition: "opacity 400ms ease, border-color 250ms ease",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            font: "500 12.5px/1 var(--perron-font-family-data)",
            color: "var(--perron-color-text-tertiary)",
            opacity: u.tagO,
            transition: "opacity 200ms ease",
          }}
        >
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: lead.color }} />
          {t("{agent} · queued", { agent: t(lead.name) })}
        </span>
      </div>
      <article
        className="wk-card"
        onClick={onCard}
        style={{
          position: "relative",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          boxSizing: "border-box",
          padding: "28px",
          background: "var(--perron-color-surface-raised)",
          border: "1px solid var(--perron-color-border-subtle)",
          borderRadius: "var(--perron-radius-lg)",
          flex: "1 1 auto",
          ...at(u.sh, u.tr),
        }}
      >
        {/* the arrow in the corner: the sign that the card opens, also where nothing hovers */}
        <span aria-hidden="true" style={{ position: "absolute", right: "26px", top: "26px", ...at(u.b, u.tr) }}>
          <span className="wk-arrow" style={{ display: "block", color: "var(--perron-color-text-tertiary)" }}>
            <Arrow size={18} />
          </span>
        </span>
        <span
          style={{
            paddingRight: "32px",
            font: "600 12px/1.3 var(--perron-font-family-body)",
            letterSpacing: "0.88px",
            textTransform: "uppercase",
            color: "var(--perron-color-text-secondary)",
            ...at(u.k, u.tr),
          }}
        >
          {t(p.kicker)}
        </span>
        <h3
          style={{
            fontFamily: "var(--perron-font-family-display)",
            margin: "0",
            fontSize: "24px",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
            fontWeight: "700",
            ...(typed ? { alignSelf: "flex-start" } : {}),
            ...at(u.h, typed ? u.tt : u.tr),
          }}
        >
          {t(p.name)}
        </h3>
        <p
          style={{
            margin: "0",
            fontSize: "15.5px",
            lineHeight: "1.6",
            color: "var(--perron-color-text-secondary)",
            ...at(u.p, u.tr),
          }}
        >
          {t(p.body)}
        </p>
        {/* a live project shows the real product too */}
        {p.shot ? (
          <div style={{ ...at(u.p, u.tr) }}>
            <Shot id={p.id} shot={p.shot} sizes="(max-width: 700px) 100vw, 560px" crop="2 / 1" />
          </div>
        ) : null}
        <div
          style={{
            marginTop: "auto",
            paddingTop: "10px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "6px",
            font: "500 12px/1 var(--perron-font-family-data)",
            ...at(u.c, u.tr),
          }}
        >
          {p.chips.map((chip, i) => (
            <span
              key={chip}
              style={{
                ...CHIP,
                border: i === 0 ? "1px solid transparent" : "1px dashed var(--perron-color-border-strong)",
                background: i === 0 ? "var(--perron-color-surface-inset)" : "transparent",
                color: "var(--perron-color-text-primary)",
              }}
            >
              {t(chip)}
            </span>
          ))}
        </div>
        {links.length ? (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 20px", ...at(u.x, u.tr) }}>
            {links.map((l, i) => (
              /* Links leave the site in a new tab, so a reader comparing many projects keeps this page. The first link
                 of a live project is the product itself, drawn as a button. */
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 && p.shot ? "wk-live" : undefined}
                style={
                  i === 0 && p.shot
                    ? {
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        minHeight: "44px",
                        boxSizing: "border-box",
                        margin: "8px 0 0",
                        padding: "0 16px",
                        borderRadius: "var(--perron-radius-md)",
                        background: "var(--perron-color-surface-inverse)",
                        color: "var(--perron-color-text-inverse)",
                        fontSize: "15px",
                        fontWeight: "600",
                        textDecoration: "none",
                      }
                    : {
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        minHeight: "44px",
                        boxSizing: "border-box",
                        padding: "8px 0 0",
                        fontSize: "15px",
                        fontWeight: "600",
                        textDecoration: "none",
                      }
                }
              >
                {t(l.label)} <LinkArrow />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
              </a>
            ))}
          </div>
        ) : null}
        {/* opens the project modal: a button for the keyboard, drawn as plain text so the card stays the one target */}
        <div style={{ alignSelf: "flex-start", marginTop: "6px", ...at(u.b, u.tr) }}>
          <button
            ref={btnRef}
            type="button"
            className="wk-open"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={t("View project: {name}", { name: t(p.name) })}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              minHeight: "44px",
              boxSizing: "border-box",
              margin: "0",
              padding: "0",
              border: "0",
              borderRadius: "var(--perron-radius-sm)",
              background: "transparent",
              color: "var(--perron-color-text-primary)",
              font: "600 14.5px/1 var(--perron-font-family-body)",
              cursor: "pointer",
            }}
          >
            {t("View project")} <Arrow size={15} />
          </button>
        </div>
      </article>
      {/* the lit edge and the shadow of a hovered card, faded in over the card's own border */}
      <span
        aria-hidden="true"
        className="wk-glow"
        style={{
          position: "absolute",
          inset: "0",
          boxSizing: "border-box",
          border: "1px solid var(--perron-color-border-brand)",
          borderRadius: "var(--perron-radius-lg)",
          boxShadow: "var(--perron-shadow-card)",
          opacity: "0",
          pointerEvents: "none",
        }}
      />
      {/* the selection frame the Architect drags out together with the card */}
      {p.build.drag ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            ...DRAG_FROM[p.build.shell[0]],
            zIndex: "1",
            boxSizing: "border-box",
            width: u.dg.w,
            height: u.dg.h,
            border: `1.5px solid ${AGENTS.architect.color}`,
            borderRadius: "var(--perron-radius-lg)",
            background: `color-mix(in srgb, ${AGENTS.architect.color} 12%, transparent)`,
            opacity: u.dg.o,
            transition: u.dtr,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {/* review: an agent follows a line down or across the card */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          ...(down
            ? { left: "0", right: "0", top: u.sw.p, height: "0" }
            : { top: "0", bottom: "0", left: u.sw.p, width: "0" }),
          zIndex: "2",
          opacity: u.sw.o,
          transition: u.str,
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            position: "absolute",
            ...(down
              ? { left: "0", right: "0", top: "-1px", height: "2px" }
              : { top: "0", bottom: "0", left: "-1px", width: "2px" }),
            background: sweepColor,
            boxShadow: `0 0 14px 1px ${sweepColor}`,
          }}
        />
        {agents ? (
          <span
            style={{
              position: "absolute",
              ...(down ? { right: "22px", top: "0" } : { left: "0" }),
              width: "0",
              height: "0",
            }}
          >
            <Agent agent={p.sweep.agent} side="right" />
          </span>
        ) : null}
      </div>
      {agents
        ? p.cursors.map((c, j) => {
            const cur = u.cur[j];
            return (
              <div
                key={j}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: cur.x,
                  top: cur.y,
                  zIndex: "3",
                  width: "0",
                  height: "0",
                  pointerEvents: "none",
                  opacity: cur.o,
                  transition: u.ctr,
                }}
              >
                <Agent agent={c.agent} side={c.side} />
              </div>
            );
          })
        : null}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "18px",
          top: "-11px",
          zIndex: "2",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          padding: "3px 9px 3px 7px",
          borderRadius: "var(--perron-radius-full)",
          background: "var(--perron-color-surface-default)",
          border: "1px solid var(--perron-color-status-success)",
          color: "var(--perron-color-text-success)",
          font: "600 11px/1.3 var(--perron-font-family-data)",
          opacity: u.okO,
          transform: u.okT,
          transition: "opacity 250ms ease, transform 350ms cubic-bezier(0.2, 1.4, 0.4, 1)",
          pointerEvents: "none",
        }}
      >
        <svg
          width="11"
          height="11"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 8.5l3.2 3.2L13 4.8" />
        </svg>{" "}
        {t("verified")}
      </span>
    </div>
  );
}
