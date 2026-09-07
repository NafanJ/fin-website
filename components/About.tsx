"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const roles = [
  { name: "TX Producer", org: "DAZN", years: "2025–present" },
  { name: "Documentary Editor", org: "Red Wolf Films", years: "2022–2025" },
];

const tools = [
  "Avid Media Composer",
  "DaVinci Resolve",
  "Feature and short-form documentary",
  "Music and concert film",
  "Live and post broadcast",
];

const label: React.CSSProperties = {
  fontSize: 10,
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  color: "var(--accent)",
  fontFamily: "var(--sans)",
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="about-section"
      style={{
        background: "var(--bg2)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 80,
        alignItems: "start",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center" style={{ ...label, marginBottom: 48, gap: 16 }}>
          About
          <span
            style={{
              display: "block",
              width: 60,
              height: 1,
              background: "var(--accent)",
              opacity: 0.5,
              flexShrink: 0,
            }}
          />
        </div>

        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(44px, 5vw, 64px)",
            fontWeight: 300,
            lineHeight: 1.08,
            marginBottom: 40,
          }}
        >
          Stories that
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>resonate</em>.
        </h2>

        <p
          style={{
            fontSize: 16,
            lineHeight: 1.85,
            color: "var(--fg-mid)",
            marginBottom: 24,
            fontFamily: "var(--sans)",
          }}
        >
          Finola Couling is a Belfast-based documentary editor. Her work spans
          human drama, music and environmental film, and has screened at
          Sundance, SXSW and Hot Docs.
        </p>

        <p
          style={{
            fontSize: 16,
            lineHeight: 1.85,
            color: "var(--fg-mid)",
            marginBottom: 40,
            fontFamily: "var(--sans)",
          }}
        >
          She is currently TX Producer at DAZN, after three years cutting
          feature documentaries with Red Wolf Films.
        </p>

        <a
          href="https://www.imdb.com/name/nm14613127/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center"
          style={{
            gap: 10,
            fontSize: 12,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--fg-mid)",
            textDecoration: "none",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            paddingBottom: 4,
            fontFamily: "var(--sans)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = "var(--accent)";
            el.style.borderColor = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.color = "var(--fg-mid)";
            el.style.borderColor = "rgba(255,255,255,0.12)";
          }}
        >
          View on IMDb
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden>
            <path d="M1 4h10M7 1l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </motion.div>

      {/* Right */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div style={{ ...label, marginBottom: 28 }}>Roles</div>
        {roles.map((r) => (
          <div
            key={r.name}
            className="flex justify-between items-baseline"
            style={{
              gap: 24,
              padding: "18px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div>
              <div style={{ fontSize: 15, fontWeight: 400, color: "var(--fg)", fontFamily: "var(--sans)" }}>
                {r.name}
              </div>
              <div style={{ fontSize: 12, color: "var(--accent)", letterSpacing: "0.05em", fontFamily: "var(--sans)" }}>
                {r.org}
              </div>
            </div>
            <div style={{ fontSize: 12, color: "var(--fg-dim)", letterSpacing: "0.05em", flexShrink: 0, fontFamily: "var(--sans)" }}>
              {r.years}
            </div>
          </div>
        ))}

        <div style={{ ...label, margin: "60px 0 28px" }}>Tools</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            fontSize: 15,
            lineHeight: 1.5,
            color: "var(--fg-mid)",
            fontFamily: "var(--sans)",
          }}
        >
          {tools.map((t) => (
            <div key={t}>{t}</div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
