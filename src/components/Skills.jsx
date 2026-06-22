import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills, skillTelemetry } from "../data/portfolioData";

const categoryColors = {
  Frontend: "#3B82F6",
  Backend: "#E8002D",
  Databases: "#059669",
  Tools: "#D97706",
};

const categoryIcons = { Frontend: "◈", Backend: "◉", Databases: "⬡", Tools: "◧" };

function TelemetryGauge({ label, value, inView, delay }) {
  return (
    <div className="flex-1 min-w-[110px]">
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.25em", color: "var(--text-faint)", textTransform: "uppercase", marginBottom: 8 }}>
        {label}
      </div>
      <div className="tele-gauge-track">
        <motion.div
          className="tele-gauge-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--cyan)", marginTop: 5 }}>{value}%</div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-32 overflow-hidden" style={{ background: "var(--bg-panel)", borderTop: "1px solid var(--border-faint)", borderBottom: "1px solid var(--border-faint)" }}>
      <div className="section-ghost-num">02</div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="section-eyebrow"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
        >
          <div className="eyebrow-line" />
          <span className="eyebrow-text">Technical Arsenal</span>
          <div className="eyebrow-fill" />
        </motion.div>

        <motion.h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, color: "var(--text-primary)", marginBottom: "3.5rem", lineHeight: 1.0 }}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}
        >SKILLS &amp; <span style={{ color: "var(--red)" }}>TOOLS</span></motion.h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <motion.div key={category}
              className="p-7"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-faint)" }}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + catIdx * 0.1 }}
              whileHover={{ borderColor: "var(--border-dim)" }}
            >
              <div className="flex items-center gap-3 mb-5 pb-4" style={{ borderBottom: "1px solid var(--border-faint)" }}>
                <span className="text-lg" style={{ color: categoryColors[category] }}>{categoryIcons[category]}</span>
                <span style={{ fontFamily: "var(--font-condensed)", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.8rem", color: categoryColors[category] }}>{category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <motion.span key={skill}
                    className="skill-tag interactive-cursor"
                    initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + catIdx * 0.1 + i * 0.04 }}
                    whileHover={{ backgroundColor: categoryColors[category], borderColor: categoryColors[category], color: "white", scale: 1.05, y: -1 }}
                  >{skill}</motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Telemetry dashboard strip */}
        <motion.div className="mt-12 p-6 flex flex-wrap gap-8 items-center"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-faint)" }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}
        >
          {skillTelemetry.map((row, i) => (
            <TelemetryGauge key={row.label} label={row.label} value={row.value} inView={inView} delay={0.6 + i * 0.1} />
          ))}
        </motion.div>

        <motion.p className="mt-6 text-center text-xs tracking-widest"
          style={{ fontFamily: "var(--font-mono)", color: "var(--text-faint)" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}
        >// hover over a skill to highlight it</motion.p>
      </div>
    </section>
  );
}
