import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="project-card border bg-white relative"
      style={{ borderColor: "#E0DEDA" }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Top color bar */}
      <motion.div className="h-0.5 absolute top-0 left-0 right-0"
        style={{ backgroundColor: project.color }}
        initial={{ width: "30%" }}
        animate={hovered ? { width: "100%" } : { width: "30%" }}
        transition={{ duration: 0.3 }}
      />

      {project.highlight && (
        <div className="absolute top-4 right-4 px-2 py-0.5 text-[10px] tracking-widest font-bold"
          style={{ fontFamily: "'Share Tech Mono', monospace", backgroundColor: project.color + "15", color: project.color, border: `1px solid ${project.color}40` }}
        >{project.highlight}</div>
      )}

      <div className="p-7">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-4xl font-bold opacity-10 select-none leading-none mt-1" style={{ fontFamily: "'Rajdhani', sans-serif", color: project.color }}>{project.number}</span>
          <div>
            <h3 className="text-2xl font-bold text-[#0A0A0A] mb-0.5" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{project.title}</h3>
            <p className="text-xs text-[#AEADA8] tracking-wide">{project.subtitle}</p>
          </div>
        </div>

        <p className="text-[#666660] text-sm leading-relaxed mb-5 border-l-2 border-[#F0EFEB] pl-3">{project.description}</p>

        <div className="space-y-2 mb-5">
          {project.achievements.map((ach, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#E8002D] mt-1 text-xs flex-shrink-0">▸</span>
              <span className="text-[#666660] text-xs leading-relaxed">{ach}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map(t => (
            <span key={t} className="text-[10px] px-2 py-1 text-[#AEADA8] tracking-wide border border-[#EFEFEB] bg-[#F9F9F7]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#F0EFEB]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] text-[#AEADA8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{project.role.toUpperCase()}</span>
            <span className="text-[10px] text-[#D0CFC9]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{project.period}</span>
          </div>
          <motion.a href={project.github} target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-xs tracking-widest uppercase px-4 py-2 border transition-all"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, borderColor: project.color + "50", color: project.color }}
            whileHover={{ backgroundColor: project.color, color: "white", borderColor: project.color }}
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
    <section id="projects" className="relative py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="absolute top-16 right-8 md:right-16 opacity-[0.04] pointer-events-none select-none">
        <span className="text-[12rem] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>03</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="h-px w-8 bg-[#E8002D]" />
          <span className="section-label">Project Experience</span>
          <div className="h-px flex-1 bg-[#E0DEDA]" />
        </motion.div>

        <motion.div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-[#0A0A0A] leading-tight" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            PRODUCTS I'VE<br /><span className="text-[#E8002D]">ENGINEERED</span>
          </h2>
          <p className="text-[#AEADA8] text-sm max-w-xs text-right hidden md:block" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            // {projects.length} production-grade systems built from ground up
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => <ProjectCard key={project.id} project={project} index={i} inView={inView} />)}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => <ProjectCard key={project.id} project={project} index={i + featured.length} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}
