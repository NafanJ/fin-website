"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Film } from "@/lib/films";

export default function FilmDetail({ film }: { film: Film }) {
  return (
    <main
      className="min-h-screen"
      style={{ background: "var(--bg)", color: "var(--fg)" }}
    >
      {/* Back nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between film-detail-nav"
        style={{
          paddingTop: 20,
          paddingBottom: 20,
          background: "rgba(8,8,8,0.96)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <Link
          href="/#work"
          className="flex items-center gap-3"
          style={{
            fontSize: 12,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--fg-mid)",
            textDecoration: "none",
            transition: "color 0.2s",
            fontFamily: "var(--sans)",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg-mid)")}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All Work
        </Link>
        <span
          style={{
            fontFamily: "var(--serif)",
            fontSize: 18,
            fontWeight: 400,
            letterSpacing: "0.08em",
            color: "var(--fg)",
          }}
        >
          FC
        </span>
      </nav>

      {/* Hero area */}
      <div className="pt-20">
        <div className="relative w-full overflow-hidden" style={{ minHeight: "70vh" }}>
          <div
            className="absolute inset-0"
            style={{ background: film.gradient, opacity: 0.6 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, transparent 30%, var(--bg) 100%)",
              zIndex: 2,
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={film.poster}
              alt={`${film.title} poster`}
              fill
              className="object-cover object-center"
              style={{ opacity: 0.3 }}
              priority
              sizes="100vw"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </motion.div>

          <div
            className="relative z-10 flex flex-col justify-end h-full max-w-5xl mx-auto film-detail-hero-content"
            style={{ minHeight: "70vh", paddingTop: 128, paddingBottom: 64 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                marginBottom: 16,
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontFamily: "var(--sans)",
              }}
            >
              {film.role} &nbsp;·&nbsp; {film.genre} &nbsp;·&nbsp; {film.year}
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(40px, 7vw, 88px)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  color: "var(--fg)",
                  whiteSpace: "pre-line",
                }}
              >
                {film.title}
              </motion.h1>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-5xl mx-auto film-detail-body" style={{ paddingTop: 0, paddingBottom: 128 }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mt-4">

            {/* Description + trailer */}
            <div className="md:col-span-2">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5 }}
                style={{
                  fontSize: 16,
                  lineHeight: 1.85,
                  color: "var(--fg-mid)",
                  marginBottom: 40,
                  fontFamily: "var(--sans)",
                }}
              >
                {film.longDescription}
              </motion.p>

              {film.trailerUrl ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.65 }}
                >
                  <p
                    style={{
                      marginBottom: 16,
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    Trailer
                  </p>
                  <a
                    href={film.trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-center overflow-hidden"
                    style={{
                      border: "1px solid rgba(255,255,255,0.1)",
                      aspectRatio: "16/9",
                      background: film.gradient,
                    }}
                  >
                    <Image
                      src={film.poster}
                      alt={`${film.title} trailer thumbnail`}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      style={{ opacity: 0.4 }}
                      sizes="(max-width: 768px) 100vw, 660px"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <div className="relative z-10 flex flex-col items-center gap-4">
                      <div
                        className="flex items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                        style={{
                          width: 64,
                          height: 64,
                          background: "rgba(var(--accent-rgb), 0.15)",
                          border: "1px solid rgba(var(--accent-rgb), 0.4)",
                        }}
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--accent)", marginLeft: 3 }} aria-hidden>
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--fg-mid)",
                          fontFamily: "var(--sans)",
                        }}
                      >
                        Watch on YouTube
                      </span>
                    </div>
                    <div
                      className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                      style={{ background: "rgba(0,0,0,0.2)" }}
                    />
                  </a>
                </motion.div>
              ) : null}
            </div>

            {/* Stats sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.55 }}
              className="flex flex-col gap-8"
            >
              <StatBlock label="Director" value={film.director} />
              {film.producer && <StatBlock label="Producer" value={film.producer} />}
              <StatBlock label="Release" value={film.releaseDate} />
              {film.runtime && <StatBlock label="Runtime" value={film.runtime} />}
              {film.distributor && <StatBlock label="Distributor" value={film.distributor} />}
              <StatBlock label="Role" value={film.role} accent />

              {film.festivals.length > 0 && (
                <div>
                  <p
                    style={{
                      marginBottom: 12,
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--fg-dim)",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    Festival Circuit
                  </p>
                  <div className="flex flex-col gap-2">
                    {film.festivals.map((f) => (
                      <span
                        key={f}
                        style={{
                          fontSize: 10,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          padding: "6px 12px",
                          fontFamily: "var(--sans)",
                          color: film.accentColor,
                          border: `1px solid ${film.accentColor}33`,
                          display: "inline-block",
                          width: "fit-content",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {film.awards && film.awards.length > 0 && (
                <div>
                  <p
                    style={{
                      marginBottom: 12,
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--fg-dim)",
                      fontFamily: "var(--sans)",
                    }}
                  >
                    Awards
                  </p>
                  <div className="flex flex-col gap-2">
                    {film.awards.map((a) => (
                      <p
                        key={a}
                        style={{ fontSize: 13, lineHeight: 1.6, color: "var(--fg)", fontFamily: "var(--sans)" }}
                      >
                        {a}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatBlock({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p
        style={{
          marginBottom: 4,
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--fg-dim)",
          fontFamily: "var(--sans)",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: 14,
          lineHeight: 1.6,
          color: accent ? "var(--accent)" : "var(--fg)",
          fontFamily: "var(--sans)",
        }}
      >
        {value}
      </p>
    </div>
  );
}
