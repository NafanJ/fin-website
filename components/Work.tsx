"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { films } from "@/lib/films";
import type { Film } from "@/lib/films";

const streamingMap: Record<string, string> = {
  maestra: "MUBI",
  "deep-rising": "Discovery+",
  "kenny-loggins-conviction-of-the-heart": "Paramount+",
};

const awardMap: Record<string, string> = {
  maestra: "✦ Sundance Jury Award",
};

function FilmCard({ film, index }: { film: Film; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const streaming = streamingMap[film.slug];
  const award = awardMap[film.slug];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/work/${film.slug}`}
        className="group film-card"
        style={{
          display: "grid",
          gridTemplateColumns: "260px 1fr auto",
          background: "var(--bg2)",
          overflow: "hidden",
          border: "1px solid transparent",
          position: "relative",
          alignItems: "stretch",
          transition: "background 0.3s, border-color 0.3s",
          textDecoration: "none",
          color: "inherit",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.background = "var(--bg3)";
          el.style.borderColor = "rgba(201,169,110,0.15)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.background = "var(--bg2)";
          el.style.borderColor = "transparent";
        }}
      >
        {/* Poster */}
        <div className="film-card-poster" style={{ overflow: "hidden", position: "relative", minHeight: 340 }}>
          <div
            style={{ position: "absolute", inset: 0, background: film.gradient }}
          />
          <Image
            src={film.poster}
            alt={`${film.title} poster`}
            fill
            className="object-cover object-center transition-all duration-500 group-hover:scale-[1.04]"
            style={{
              filter: "brightness(0.9) saturate(0.75)",
              transition: "filter 0.5s, transform 0.5s",
            }}
            sizes="(max-width: 768px) 100vw, 260px"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        {/* Body */}
        <div
          className="film-card-body"
          style={{
            padding: "40px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 16,
                fontFamily: "var(--sans)",
              }}
            >
              {film.role} &middot; Documentary &middot; {film.year}
            </div>

            <h3
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 300,
                lineHeight: 1.1,
                marginBottom: 10,
                color: "var(--fg)",
                transition: "color 0.3s",
                whiteSpace: "pre-line",
              }}
              className="group-hover:text-[var(--accent)]"
            >
              {film.title}
            </h3>

            <div
              style={{
                fontSize: 12,
                letterSpacing: "0.1em",
                color: "var(--fg-dim)",
                marginBottom: 20,
                fontFamily: "var(--sans)",
              }}
            >
              Dir. {film.director}
            </div>

            <p
              style={{
                fontSize: 14,
                lineHeight: 1.8,
                color: "var(--fg-mid)",
                maxWidth: 480,
                marginBottom: 32,
                fontFamily: "var(--sans)",
              }}
            >
              {film.description}
            </p>

            <div className="flex flex-wrap" style={{ gap: 8, marginBottom: 24 }}>
              {award && (
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "6px 14px",
                    border: "1px solid rgba(201,169,110,0.35)",
                    color: "var(--accent)",
                    fontFamily: "var(--sans)",
                  }}
                >
                  {award}
                </span>
              )}
              {film.festivals.map((f) => (
                <span
                  key={f}
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "6px 14px",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--fg-dim)",
                    fontFamily: "var(--sans)",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <span
            className="inline-flex items-center opacity-0 group-hover:opacity-100"
            style={{
              gap: 8,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--fg-mid)",
              fontFamily: "var(--sans)",
              transition: "opacity 0.2s, color 0.2s",
            }}
          >
            View Film
            <svg width="14" height="9" viewBox="0 0 14 9" fill="none">
              <path d="M1 4.5h12M8 1l3 3.5L8 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        {/* Side */}
        <div
          className="film-card-side"
          style={{
            padding: "40px 40px 40px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            justifyContent: "space-between",
            minWidth: 180,
          }}
        >
          {streaming && (
            <div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--fg-dim)",
                  marginBottom: 10,
                  textAlign: "right",
                  fontFamily: "var(--sans)",
                }}
              >
                Watch
              </div>
              <div
                style={{
                  display: "inline-block",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--fg)",
                  background: "rgba(255,255,255,0.07)",
                  padding: "7px 14px",
                  textAlign: "center",
                  fontFamily: "var(--sans)",
                }}
              >
                {streaming}
              </div>
            </div>
          )}
          <div />
        </div>

        {/* Ghost number */}
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: 80,
            fontWeight: 300,
            color: "rgba(255,255,255,0.04)",
            lineHeight: 1,
            position: "absolute",
            right: 40,
            bottom: 20,
            pointerEvents: "none",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
      </Link>
    </motion.div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="work"
      className="work-section"
      style={{
        background: "var(--bg)",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      <div ref={ref} style={{ marginBottom: 80 }}>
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
          Selected Work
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
            lineHeight: 1.05,
          }}
        >
          Films that leave
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>a mark</em>.
        </motion.h2>
      </div>

      <div className="flex flex-col" style={{ gap: 2 }}>
        {films.map((film, i) => (
          <FilmCard key={film.slug} film={film} index={i} />
        ))}
      </div>
    </section>
  );
}
