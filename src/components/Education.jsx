import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education, certificates } from "../data/portfolioData";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative py-32 overflow-hidden" style={{ background: "var(--bg-panel)", borderTop: "1px solid var(--border-faint)" }}>
      <div className="section-ghost-num">04</div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="section-eyebrow"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="eyebrow-line" />
          <span className="eyebrow-text">Background</span>
          <div className="eyebrow-fill" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Education timeline */}
          <div>
            <motion.h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "2.5rem", letterSpacing: "0.04em" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            >EDUCATION</motion.h2>

            <div className="relative">
              <motion.div className="absolute left-4 top-0 bottom-0 w-px"
                style={{ background: "var(--border-faint)" }}
                initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
                transformTemplate={(_, generated) => `${generated}`}
              />
              <div className="space-y-10">
                {education.map((edu, i) => (
                  <motion.div key={edu.shortName} className="relative pl-12"
                    initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.15 }}
                  >
                    <div className={`edu-dot absolute left-0 top-1 ${edu.status === "current" ? "current" : ""}`}>
                      <div className="edu-dot-inner" />
                    </div>
                    <div className="p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-faint)" }}>
                      {edu.status === "current" && (
                        <span className="block mb-2" style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--red)", letterSpacing: "0.25em" }}>● CURRENT</span>
                      )}
                      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", lineHeight: 1.2, marginBottom: 4 }}>{edu.degree}</h3>
                      <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: "1rem" }}>{edu.institution}</p>
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>{edu.period}</span>
                        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem", color: edu.status === "current" ? "var(--red)" : "var(--text-secondary)" }}>{edu.grade}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div>
            <motion.h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "2.5rem", letterSpacing: "0.04em" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            >CERTIFICATIONS</motion.h2>

            <div className="space-y-4">
              {certificates.map((cert, i) => (
                <motion.div key={cert.title} className="cert-card interactive-cursor"
                  initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.12 }}
                >
                  <div className="text-xl flex-shrink-0 w-10 h-10 flex items-center justify-center" style={{ border: "1px solid var(--border-dim)", background: "var(--bg-panel)" }}>{cert.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.9375rem", color: "var(--text-primary)", lineHeight: 1.3, marginBottom: 4 }}>{cert.title}</h4>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--red)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div className="mt-8 p-5 text-center" style={{ border: "1px dashed var(--border-faint)" }}
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
            >
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-faint)", letterSpacing: "0.25em" }}>// ALWAYS LEARNING. ALWAYS BUILDING.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
