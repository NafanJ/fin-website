"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { films } from "@/lib/films";
import type { Film } from "@/lib/films";

function screenedLine(film: Film) {
  const parts = [...film.festivals];
  if (film.awards?.length) parts.push("Special Jury Award");
  return parts.join(" · ");
}

function FilmCard({ film, index }: { film: Film; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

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
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        <div
          style={{
            aspectRatio: "2 / 3",
            overflow: "hidden",
            background: "var(--bg3)",
            marginBottom: 24,
            position: "relative",
          }}
        >
          <Image
            src={film.poster}
            alt={`${film.title} poster`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            style={{ filter: "saturate(0.85)" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 12,
            fontFamily: "var(--sans)",
          }}
        >
          {film.role} &middot; {film.year}
        </div>

        <h3
          className="group-hover:text-[var(--accent)]"
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(28px, 2.6vw, 34px)",
            fontWeight: 300,
            lineHeight: 1.1,
            margin: "0 0 8px",
            color: "var(--fg)",
            transition: "color 0.3s",
          }}
        >
          {film.title}
        </h3>

        <div
          style={{
            fontSize: 12,
            letterSpacing: "0.1em",
            color: "var(--fg-dim)",
            marginBottom: 16,
            fontFamily: "var(--sans)",
          }}
        >
          Dir. {film.director}
        </div>

        <p
          style={{
            fontSize: 14,
            lineHeight: 1.75,
            color: "var(--fg-mid)",
            margin: "0 0 20px",
            fontFamily: "var(--sans)",
          }}
        >
          {film.description}
        </p>

        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--fg-dim)",
            lineHeight: 1.8,
            fontFamily: "var(--sans)",
          }}
        >
          {screenedLine(film)}
          <br />
          <span style={{ color: "var(--fg)" }}>Streaming on {film.streaming}</span>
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
            fontSize: "clamp(44px, 5vw, 64px)",
            fontWeight: 300,
            lineHeight: 1.05,
            margin: 0,
          }}
        >
          Three films,
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>three festivals</em>.
        </motion.h2>
      </div>

      <div className="work-grid">
        {films.map((film, i) => (
          <FilmCard key={film.slug} film={film} index={i} />
        ))}
      </div>
    </section>
  );
}
