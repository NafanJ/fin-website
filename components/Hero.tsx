"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { num: "3+", label: "Feature Credits" },
  { num: "5", label: "Festival Circuits" },
  { num: "1", label: "Jury Award" },
];

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      bgRef.current?.classList.add("hero-bg-loaded");
    }, 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative flex flex-col justify-end overflow-hidden hero-section"
      style={{ height: "100vh", minHeight: 700, paddingTop: 0, paddingBottom: 80 }}
    >
      {/* Background video */}
      <div
        ref={bgRef}
        className="absolute inset-0 overflow-hidden"
        style={{ transform: "scale(1.04)", transition: "transform 8s ease-out" }}
      >
        <style>{`.hero-bg-loaded { transform: scale(1) !important; }`}</style>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.28) saturate(0.6)" }}
          aria-hidden
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0.5) 35%, rgba(8,8,8,0) 65%)",
        }}
        aria-hidden
      />

      {/* Content — bottom left */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10"
        style={{ maxWidth: 900 }}
      >
        {/* Eyebrow */}
        <div
          className="flex items-center"
          style={{
            gap: 16,
            marginBottom: 24,
            fontSize: 11,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--accent)",
            fontFamily: "var(--sans)",
          }}
        >
          <span
            style={{ display: "block", width: 40, height: 1, background: "var(--accent)", flexShrink: 0 }}
          />
          Documentary Editor &amp; Filmmaker
        </div>

        {/* Name */}
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(72px, 9vw, 140px)",
            fontWeight: 300,
            lineHeight: 0.92,
            letterSpacing: "-0.01em",
            marginBottom: 32,
          }}
        >
          Finola
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Couling</em>
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: 16,
            fontWeight: 300,
            color: "var(--fg-mid)",
            maxWidth: 520,
            lineHeight: 1.7,
            marginBottom: 48,
            fontFamily: "var(--sans)",
          }}
        >
          Shaping stories that demand to be felt. From the depths of the ocean
          to the heights of the concert stage.
        </p>

        {/* CTA */}
        <a
          href="#work"
          className="inline-flex items-center group"
          style={{
            gap: 12,
            color: "var(--fg)",
            textDecoration: "none",
            fontSize: 12,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontFamily: "var(--sans)",
            border: "1px solid rgba(255,255,255,0.2)",
            padding: "14px 28px",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.borderColor = "var(--accent)";
            el.style.color = "var(--accent)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.borderColor = "rgba(255,255,255,0.2)";
            el.style.color = "var(--fg)";
          }}
        >
          Selected Work
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" style={{ transition: "transform 0.3s" }}>
            <path d="M1 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </motion.div>

      {/* Stats — bottom right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute z-10 flex flex-col hero-stats"
        style={{ right: 60, bottom: 80, gap: 32, textAlign: "right" }}
      >
        {stats.map((s) => (
          <div key={s.label}>
            <div
              style={{
                fontFamily: "var(--serif)",
                fontSize: 42,
                fontWeight: 300,
                lineHeight: 1,
                color: "var(--fg)",
              }}
            >
              {s.num}
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--fg-dim)",
                marginTop: 4,
                fontFamily: "var(--sans)",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      <div
        className="absolute z-10 flex flex-col items-center"
        style={{ bottom: 32, left: "50%", transform: "translateX(-50%)", gap: 8, opacity: 0.4 }}
      >
        <div
          style={{
            width: 1,
            height: 48,
            background: "linear-gradient(to bottom, var(--fg), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
        <style>{`
          @keyframes scrollPulse {
            0%, 100% { opacity: 0.3; transform: scaleY(1); }
            50% { opacity: 1; transform: scaleY(0.7); }
          }
        `}</style>
      </div>
    </section>
  );
}
