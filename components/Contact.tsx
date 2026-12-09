"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EMAIL, MAILTO, useCopyEmail } from "@/lib/useCopyEmail";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const main = useCopyEmail();
  const footer = useCopyEmail();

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
        }}
      >
        <div ref={ref}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(44px, 6vw, 80px)",
              fontWeight: 300,
              lineHeight: 1.05,
              margin: "0 0 24px",
            }}
          >
            Let&apos;s talk about
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>your film</em>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontSize: 15,
              color: "var(--fg-mid)",
              maxWidth: 440,
              margin: "0 auto 48px",
              lineHeight: 1.7,
              fontFamily: "var(--sans)",
            }}
          >
            Open to feature, short-form, and commercial editing projects.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            href={MAILTO}
            onClick={main.onClick}
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(22px, 3vw, 34px)",
              fontWeight: 300,
              color: "var(--fg)",
              textDecoration: "none",
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              paddingBottom: 4,
              transition: "all 0.3s",
              display: "inline-block",
              overflowWrap: "anywhere",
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
            {EMAIL}
          </motion.a>

          <div
            aria-live="polite"
            style={{
              height: 20,
              marginTop: 16,
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontFamily: "var(--sans)",
              opacity: main.copied ? 1 : 0,
              transition: "opacity 0.25s",
            }}
          >
            Copied to clipboard
          </div>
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
            fontFamily: "var(--display), sans-serif",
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
            { href: MAILTO, label: footer.copied ? "Copied" : "Email", external: false },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={link.external ? undefined : footer.onClick}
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
