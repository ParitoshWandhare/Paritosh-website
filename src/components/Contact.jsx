import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(null);

  const copy = (text, key) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const contacts = [
    { key: "email", label: "EMAIL", value: personalInfo.email, action: () => copy(personalInfo.email, "email"), link: `mailto:${personalInfo.email}` },
    { key: "phone", label: "PHONE", value: personalInfo.phone, action: () => copy(personalInfo.phone, "phone"), link: `tel:${personalInfo.phone}` },
    { key: "linkedin", label: "LINKEDIN", value: "linkedin.com/in/paritosh-wandhare-959615290/", action: null, link: personalInfo.linkedin },
    { key: "github", label: "GITHUB", value: "github.com/ParitoshWandhare", action: null, link: personalInfo.github },
  ];

  return (
    <section id="contact" className="relative py-32 overflow-hidden" style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border-faint)" }}>
      <div className="grid-bg absolute inset-0" />
      <div className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{ background: "radial-gradient(circle at 100% 100%, rgba(232,0,45,0.05) 0%, transparent 60%)" }}
      />
      <div className="section-ghost-num">05</div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="section-eyebrow"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="eyebrow-line" />
          <span className="eyebrow-text">Get In Touch</span>
          <div className="eyebrow-fill" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.0, marginBottom: "1.5rem" }}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            >
              LET'S BUILD<br /><span style={{ color: "var(--red)" }}>SOMETHING</span><br />FAST.
            </motion.h2>

            <motion.p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.75, maxWidth: 360, marginBottom: "2rem" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            >
              Open to backend engineering roles, full-stack opportunities, and interesting systems challenges. If you're building something ambitious, let's talk.
            </motion.p>

            <motion.a href={`mailto:${personalInfo.email}`}
              className="btn-primary interactive-cursor"
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            >Send Message ↗</motion.a>
          </div>

          <div className="space-y-3">
            {contacts.map((c, i) => (
              <motion.div key={c.key}
                className="contact-card interactive-cursor"
                initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.1 }}
                onClick={() => c.action ? c.action() : window.open(c.link, "_blank")}
              >
                <div>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--red)", letterSpacing: "0.25em", marginBottom: 4, textTransform: "uppercase" }}>{c.label}</p>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "0.9375rem", fontWeight: 600, color: "var(--text-primary)" }}>{c.value}</p>
                </div>
                <div className="flex items-center gap-3">
                  {copied === c.key && (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--red)" }}>COPIED!</span>
                  )}
                  <div className="w-8 h-8 flex items-center justify-center"
                    style={{ border: "1px solid var(--border-dim)", color: "var(--text-muted)" }}
                  >
                    {c.action ? "⎘" : "↗"}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
