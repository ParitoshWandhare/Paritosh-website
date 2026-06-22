import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const metricCards = [
  { metric: "MVC", desc: "Architecture Standard", icon: "⚙️" },
  { metric: "REST", desc: "API Design Principle", icon: "🔗" },
  { metric: "JWT", desc: "Auth Implementation", icon: "🔐" },
  { metric: "Real-Time", desc: "Socket.IO Systems", icon: "⚡" },
  { metric: "Docker", desc: "Containerization", icon: "🐳" },
  { metric: "Async", desc: "Queue Processing", icon: "🔄" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden" style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border-faint)" }}>
      <div className="section-ghost-num">01</div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="section-eyebrow" variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <div className="eyebrow-line" />
          <span className="eyebrow-text">About</span>
          <div className="eyebrow-fill" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div className="space-y-6" variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ delay: 0.1 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.0, color: "var(--text-primary)" }}>
              BACKEND ENGINEER.
              <br /><span style={{ color: "var(--red)" }}>SYSTEM BUILDER.</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, fontSize: "0.9375rem" }}>{personalInfo.summary}</p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7, borderLeft: "2px solid var(--red)", paddingLeft: "1.25rem" }}>
              My engineering philosophy: systems should be fast, reliable, and maintainable. I obsess over clean API design, efficient data flows, and backend architectures that scale without pain.
            </p>
            <div className="flex gap-4 pt-4">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-primary interactive-cursor" style={{ padding: "0.6rem 1.5rem", fontSize: "0.72rem" }}>LinkedIn</a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-secondary interactive-cursor" style={{ padding: "0.6rem 1.5rem", fontSize: "0.72rem" }}>GitHub</a>
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-2 gap-4" variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ delay: 0.2 }}>
            {metricCards.map((item, i) => (
              <motion.div key={item.metric}
                className="about-metric-card interactive-cursor"
                initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.07 }}
              >
                <div className="text-xl mb-2" style={{ filter: "grayscale(0.25)" }}>{item.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", color: "var(--text-primary)", lineHeight: 1.1 }}>{item.metric}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginTop: 4, textTransform: "uppercase" }}>{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
