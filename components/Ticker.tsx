"use client";

import { useEffect, useRef } from "react";

const items = [
  "Sundance Film Festival",
  "SXSW",
  "Hot Docs Toronto",
  "Sydney Film Festival",
  "Guadalajara IFF",
  "Sundance World Cinema Jury Award",
  "TX Producer · DAZN",
  "Documentary Editor",
  "Belfast",
];

const all = [...items, ...items];

export default function Ticker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const speed = isMobile ? 0.15 : 0.08; // px per frame

    const half = track.scrollWidth / 2;

    const tick = () => {
      posRef.current -= speed;
      if (Math.abs(posRef.current) >= half) {
        posRef.current = 0;
      }
      track.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      style={{
        background: "var(--accent)",
        overflow: "hidden",
        padding: "14px 0",
      }}
    >
      <div
        ref={trackRef}
        style={{ display: "flex", whiteSpace: "nowrap", willChange: "transform" }}
      >
        {all.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center"
            style={{
              gap: 24,
              padding: "0 32px",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#080808",
              fontFamily: "var(--sans)",
            }}
          >
            <span
              style={{
                width: 4,
                height: 4,
                background: "rgba(8,8,8,0.4)",
                borderRadius: "50%",
                flexShrink: 0,
                display: "inline-block",
              }}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
