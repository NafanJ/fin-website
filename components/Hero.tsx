"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { MAILTO, useCopyEmail } from "@/lib/useCopyEmail";

const Title = ({ children }: { children: React.ReactNode }) => (
  <em style={{ fontStyle: "normal", color: "var(--fg)" }}>{children}</em>
);

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const { copied, onClick: copyEmail } = useCopyEmail();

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
          poster="/images/deep-rising.jpg"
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 hero-row"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
        }}
      >
        <div style={{ maxWidth: 820 }}>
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
            Editor &amp; Filmmaker
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "var(--display), sans-serif",
              fontSize: "clamp(72px, 9vw, 132px)",
              fontWeight: 400,
              lineHeight: 0.92,
              letterSpacing: "0.01em",
              marginBottom: 32,
            }}
          >
            Finola
            <br />
            <span style={{ color: "var(--accent)" }}>Couling</span>
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontSize: 16,
              fontWeight: 300,
              color: "var(--fg-mid)",
              maxWidth: 520,
              lineHeight: 1.7,
              margin: 0,
              fontFamily: "var(--sans)",
            }}
          >
            Experienced and versatile film editor, known for <Title>Maestra</Title>{" "}
            (2023), <Title>Deep Rising</Title> (2023) and{" "}
            <Title>Kenny Loggins: Conviction of the Heart</Title> (2026). Based in
            Belfast &amp; London.
          </p>
        </div>

        {/* CTA */}
        <a
          href={MAILTO}
          onClick={copyEmail}
          aria-live="polite"
          className="inline-flex items-center hero-cta"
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
            whiteSpace: "nowrap",
            flexShrink: 0,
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
          {copied ? "Email copied" : "Get in touch"}
          {copied ? (
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
              <path d="M2 5l4 4 8-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
              <path d="M1 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </a>
      </motion.div>
    </section>
  );
}
