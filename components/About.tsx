"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const roles = [
  { name: "TX Producer", org: "DAZN", years: "2025–present" },
  { name: "Documentary Editor", org: "Red Wolf Films", years: "2022–2025" },
];

const skills = [
  { title: "Documentary Edit", sub: "Feature & short-form" },
  { title: "Narrative Structure", sub: "Character arc, pacing" },
  { title: "Broadcast Production", sub: "Live & post, TX" },
  { title: "Music Documentary", sub: "Concert, portrait" },
  { title: "Avid Media Composer", sub: "DaVinci Resolve" },
  { title: "Festival Strategy", sub: "Sundance, SXSW, Hot Docs" },
];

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
        <div
          className="flex items-center"
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 64,
            gap: 16,
            fontFamily: "var(--sans)",
          }}
        >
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
            fontSize: "clamp(44px, 5vw, 72px)",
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
            marginBottom: 32,
            fontFamily: "var(--sans)",
          }}
        >
          Finola Couling is a Belfast-based documentary editor and broadcast
          producer with a passion for telling stories that matter. Her editorial
          work spans human drama, music, and environmental documentary — always
          seeking the emotional truth beneath the surface.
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
          Currently serving as TX Producer at DAZN, Finola brings a rigorous
          eye for pacing, rhythm, and narrative to everything she touches —
          skills honed through years in the cutting room on award-circuit
          documentaries.
        </p>

        <blockquote
          style={{
            borderLeft: "2px solid var(--accent)",
            padding: "0 0 0 24px",
            fontFamily: "var(--serif)",
            fontSize: 22,
            fontStyle: "italic",
            fontWeight: 300,
            lineHeight: 1.5,
            color: "var(--fg)",
            margin: "0 0 40px",
          }}
        >
          &ldquo;The edit is where a film finds its soul.&rdquo;
        </blockquote>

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
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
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
        {/* Roles */}
        <div style={{ marginBottom: 60 }}>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 28,
              fontFamily: "var(--sans)",
            }}
          >
            Current &amp; Recent Roles
          </div>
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
        </div>

        {/* Skills */}
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 28,
            fontFamily: "var(--sans)",
          }}
        >
          Craft &amp; Expertise
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 2,
          }}
        >
          {skills.map((s) => (
            <div
              key={s.title}
              style={{
                background: "var(--bg3)",
                padding: "20px 24px",
                fontSize: 13,
                color: "var(--fg-mid)",
                letterSpacing: "0.04em",
                transition: "all 0.2s",
                border: "1px solid transparent",
                fontFamily: "var(--sans)",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.color = "var(--fg)";
                el.style.borderColor = "rgba(201,169,110,0.2)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.color = "var(--fg-mid)";
                el.style.borderColor = "transparent";
              }}
            >
              <strong style={{ display: "block", color: "var(--fg)", fontWeight: 400, marginBottom: 4, fontSize: 14 }}>
                {s.title}
              </strong>
              {s.sub}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
