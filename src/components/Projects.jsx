import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "../data/portfolioData";

function hexToRgb(hex) {
  const m = hex.replace("#", "");
  const bigint = parseInt(m, 16);
  return `${(bigint >> 16) & 255},${(bigint >> 8) & 255},${bigint & 255}`;
}

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const rgb = hexToRgb(project.color);

  return (
    <motion.div
      className="project-card interactive-cursor"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div className="project-card-top-bar"
        style={{ background: project.color }}
        animate={{ scaleX: hovered ? 1 : 0.3 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />

      {project.highlight && (
        <div className="absolute top-5 right-5 px-2.5 py-1 z-[2]"
          style={{
            fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase",
            backgroundColor: `rgba(${rgb},0.08)`, color: project.color, border: `1px solid rgba(${rgb},0.4)`,
          }}
        >{project.highlight}</div>
      )}

      <div className="p-8 relative z-[1]">
        <div className="flex items-start gap-4 mb-4">
          <span className="select-none leading-none mt-1" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "2.5rem", opacity: hovered ? 0.16 : 0.08, color: project.color, transition: "opacity .25s" }}>
            {project.number}
          </span>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.625rem", color: "var(--text-primary)", lineHeight: 1.1, marginBottom: 2 }}>{project.title}</h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>{project.subtitle}</p>
          </div>
        </div>

        <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7, borderLeft: "1px solid var(--border-dim)", paddingLeft: "1rem", marginBottom: "1.25rem" }}>
          {project.description}
        </p>

        <div className="space-y-2 mb-5">
          {project.achievements.map((ach, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-1 text-xs flex-shrink-0" style={{ color: "var(--red)" }}>▸</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem", lineHeight: 1.5 }}>{ach}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-7">
          {project.tech.map(t => (
            <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.08em", padding: "0.25rem 0.625rem", background: "var(--bg-panel)", border: "1px solid var(--border-faint)", color: "var(--text-muted)" }}>{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-5" style={{ borderTop: "1px solid var(--border-faint)" }}>
          <div className="flex flex-col gap-0.5">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.15em", color: "var(--text-muted)", textTransform: "uppercase" }}>{project.role}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.15em", color: "var(--text-faint)" }}>{project.period}</span>
          </div>
          <motion.a href={project.github} target="_blank" rel="noreferrer"
            className="interactive-cursor"
            style={{
              fontFamily: "var(--font-condensed)", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase",
              padding: "0.5rem 1.25rem", border: `1px solid rgba(${rgb},0.4)`, color: project.color, textDecoration: "none",
            }}
            whileHover={{ backgroundColor: project.color, color: "#fff", borderColor: project.color }}
          >GitHub ↗</motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="relative py-32 overflow-hidden" style={{ background: "var(--bg-base)", borderTop: "1px solid var(--border-faint)" }}>
      <div className="grid-bg absolute inset-0" />
      <div className="section-ghost-num">03</div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="section-eyebrow" style={{ marginBottom: "1.5rem" }}
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="eyebrow-line" />
          <span className="eyebrow-text">Project Experience</span>
          <div className="eyebrow-fill" />
        </motion.div>

        <motion.div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
        >
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.0 }}>
            PRODUCTS I'VE<br /><span style={{ color: "var(--red)" }}>ENGINEERED</span>
          </h2>
          <p className="hidden md:block text-right max-w-xs" style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
            // {projects.length} production-grade systems built from ground up
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {featured.map((project, i) => <ProjectCard key={project.id} project={project} index={i} inView={inView} />)}
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {rest.map((project, i) => <ProjectCard key={project.id} project={project} index={i + featured.length} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}
