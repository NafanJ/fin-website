"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section
        id="contact"
        className="contact-section"
        style={{
          background: "var(--bg)",
          textAlign: "center",
          paddingTop: 140,
          paddingBottom: 140,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ghost background text */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontFamily: "var(--serif)",
            fontSize: "clamp(100px, 15vw, 220px)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.025)",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            letterSpacing: "-0.02em",
          }}
        >
          Contact
        </div>

        <div ref={ref} style={{ position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center"
            style={{
              gap: 8,
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--fg-dim)",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "10px 20px",
              marginBottom: 48,
              fontFamily: "var(--sans)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                background: "#4caf50",
                borderRadius: "50%",
                animation: "avail-pulse 2.5s ease infinite",
                display: "inline-block",
              }}
            />
            <style>{`
              @keyframes avail-pulse {
                0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(76,175,80,0.4); }
                50% { opacity: 0.7; box-shadow: 0 0 0 5px rgba(76,175,80,0); }
              }
            `}</style>
            Available for new projects
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(44px, 6vw, 88px)",
              fontWeight: 300,
              lineHeight: 1.05,
              marginBottom: 24,
            }}
          >
            Let&apos;s make something
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>extraordinary</em>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: 15,
              color: "var(--fg-mid)",
              maxWidth: 440,
              margin: "0 auto 48px",
              lineHeight: 1.7,
              fontFamily: "var(--sans)",
            }}
          >
            Whether you&apos;re developing a documentary, looking for an editor who
            truly listens to a story, or simply want to connect.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            href="mailto:finolacouling@hotmail.com"
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(22px, 3vw, 36px)",
              fontWeight: 300,
              color: "var(--fg)",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              paddingBottom: 4,
              transition: "all 0.3s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "var(--accent)";
              el.style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "var(--fg)";
              el.style.borderColor = "rgba(255,255,255,0.15)";
            }}
          >
            finolacouling@hotmail.com
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="footer-inner"
        style={{
          background: "#050505",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          paddingTop: 32,
          paddingBottom: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--serif)",
            fontSize: 16,
            fontWeight: 400,
            color: "var(--fg-dim)",
          }}
        >
          Finola Couling
        </div>
        <div className="flex items-center" style={{ gap: 32 }}>
          {[
            { href: "https://www.imdb.com/name/nm14613127/", label: "IMDb", external: true },
            { href: "mailto:finolacouling@hotmail.com", label: "Email", external: false },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              style={{
                fontSize: 11,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--fg-dim)",
                textDecoration: "none",
                transition: "color 0.2s",
                fontFamily: "var(--sans)",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--fg-dim)")}
            >
              {link.label}
            </a>
          ))}
          <span
            style={{
              fontSize: 11,
              letterSpacing: "0.1em",
              color: "var(--fg-dim)",
              fontFamily: "var(--sans)",
            }}
          >
            &copy; {new Date().getFullYear()}
          </span>
        </div>
      </footer>
    </>
  );
}
