"use client";

import Image from "next/image";

const logos = [
  { src: "/logos/sundance.png", alt: "Sundance Film Festival" },
  { src: "/logos/sxsw.svg", alt: "SXSW" },
  { src: "/logos/hotdocs.svg", alt: "Hot Docs" },
  { src: "/logos/sydney.svg", alt: "Sydney Film Festival" },
  { src: "/logos/guadalajara.png", alt: "Guadalajara IFF" },
  { src: "/logos/tribeca.svg", alt: "Tribeca Festival" },
  { src: "/logos/mubi.svg", alt: "MUBI" },
  { src: "/logos/discovery.svg", alt: "Discovery+" },
  { src: "/logos/paramount.svg", alt: "Paramount+" },
  { src: "/logos/appletv.svg", alt: "Apple TV" },
  { src: "/logos/prime.svg", alt: "Prime Video" },
  { src: "/logos/fubo.svg", alt: "Fubo" },
  { src: "/logos/tubi.svg", alt: "Tubi" },
];

export default function LogoMarquee() {
  return (
    <section
      className="logo-marquee"
      style={{
        padding: "64px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        className="logo-marquee-label"
        style={{
          fontSize: 10,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--accent)",
          margin: "0 60px 40px",
          fontFamily: "var(--sans)",
        }}
      >
        Official selection &amp; streaming
      </div>

      <div
        style={{
          overflow: "hidden",
          maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="logo-marquee-track">
          {[0, 1].map((copy) =>
            logos.map((logo) => (
              <Image
                key={`${copy}-${logo.src}`}
                src={logo.src}
                alt={copy === 0 ? logo.alt : ""}
                aria-hidden={copy === 1}
                width={150}
                height={44}
                unoptimized
                style={{
                  height: 44,
                  width: 150,
                  objectFit: "contain",
                  flexShrink: 0,
                  filter: "brightness(0) invert(1)",
                  opacity: 0.85,
                }}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
