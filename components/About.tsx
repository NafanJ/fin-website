"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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
      aria-labelledby="about-heading"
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
        <h2 id="about-heading" className="flex items-center" style={{ ...label, margin: "0 0 48px", gap: 16, fontWeight: 400 }}>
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
        </h2>

        <figure style={{ margin: 0 }}>
          <blockquote
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(30px, 3.5vw, 46px)",
              fontWeight: 300,
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            “The purpose of a storyteller is not to tell you how to think, but to
            give you <span style={{ color: "var(--accent)" }}>questions to think upon.</span>”
          </blockquote>
          <figcaption style={{ fontSize: 13, lineHeight: 1.7, color: "var(--fg-mid)", fontFamily: "var(--sans)" }}>
            ― Brandon Sanderson, <cite>The Way of Kings</cite>
          </figcaption>
        </figure>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
        style={{ alignSelf: "center" }}
      >
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.85,
            color: "var(--fg-mid)",
            marginBottom: 24,
            fontFamily: "var(--sans)",
          }}
        >
          Finola Couling has over a decade of video and filmmaking experience,
          from character-driven drama, promotional content and award-winning
          documentaries, with her work screening at top film festivals across
          the world such as Sundance, Tribeca, and SXSW.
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

    </section>
  );
}
