"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const festivals = [
  { name: "Sundance", detail: "World Cinema Documentary\n2023", award: "Special Jury Award" },
  { name: "SXSW", detail: "Documentary\n2023", award: null },
  { name: "Hot Docs", detail: "Toronto\n2026", award: null },
  { name: "Sydney FF", detail: "Deep Rising\n2023", award: null },
  { name: "Guadalajara", detail: "International Film Festival\n2023", award: null },
];

export default function Festivals() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="festivals"
      ref={ref}
      className="festivals-section"
      style={{
        background: "var(--bg2)",
        paddingTop: 100,
        paddingBottom: 100,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex items-center"
        style={{
          fontSize: 10,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--accent)",
          marginBottom: 32,
          gap: 16,
          fontFamily: "var(--sans)",
        }}
      >
        Recognition
        <span style={{ display: "block", width: 60, height: 1, background: "var(--accent)", opacity: 0.5 }} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 }}
        style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(44px, 5vw, 72px)",
          fontWeight: 300,
          lineHeight: 1.08,
          marginBottom: 64,
        }}
      >
        Where the work
        <br />
        <em style={{ fontStyle: "italic", color: "var(--accent)" }}>has screened</em>.
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="festivals-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 2,
        }}
      >
        {festivals.map((f) => (
          <div
            key={f.name}
            style={{
              background: "var(--bg3)",
              padding: "40px 28px",
              textAlign: "center",
              transition: "background 0.2s",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = "#1a1a1a";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.background = "var(--bg3)";
            }}
          >
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 20,
                fontWeight: 400,
                color: "var(--fg)",
                marginBottom: 8,
              }}
            >
              {f.name}
            </div>
            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "var(--fg-dim)",
                lineHeight: 1.6,
                fontFamily: "var(--sans)",
                whiteSpace: "pre-line",
              }}
            >
              {f.detail}
            </div>
            {f.award && (
              <div
                style={{
                  fontSize: 11,
                  color: "var(--accent)",
                  marginTop: 10,
                  letterSpacing: "0.05em",
                  lineHeight: 1.5,
                  fontFamily: "var(--sans)",
                }}
              >
                {f.award}
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
