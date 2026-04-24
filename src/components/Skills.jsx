import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "../data/portfolioData";

const categoryColors = {
  Frontend: "#3B82F6",
  Backend: "#E8002D",
  Databases: "#059669",
  Tools: "#D97706",
};

const categoryIcons = { Frontend: "◈", Backend: "◉", Databases: "⬡", Tools: "◧" };

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-32 bg-[#F5F4F0] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="absolute top-16 right-8 md:right-16 opacity-[0.04] pointer-events-none select-none">
        <span className="text-[12rem] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>02</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
        >
          <div className="h-px w-8 bg-[#E8002D]" />
          <span className="section-label">Technical Arsenal</span>
          <div className="h-px flex-1 bg-[#E0DEDA]" />
        </motion.div>

        <motion.h2 className="text-5xl md:text-6xl font-bold text-[#0A0A0A] mb-16" style={{ fontFamily: "'Rajdhani', sans-serif" }}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}
        >SKILLS &amp; <span className="text-[#E8002D]">TOOLS</span></motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <motion.div key={category}
              className="bg-white border border-[#E0DEDA] p-6 hover:border-[#E8002D] transition-all group"
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + catIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#F0EFEB]">
                <span className="text-xl" style={{ color: categoryColors[category] }}>{categoryIcons[category]}</span>
                <span className="font-bold tracking-widest uppercase text-sm" style={{ fontFamily: "'Barlow Condensed', sans-serif", color: categoryColors[category] }}>{category}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <motion.span key={skill}
                    className="skill-tag px-3 py-1.5 border border-[#E0DEDA] text-[#666660] text-xs tracking-wide cursor-default"
                    style={{ fontFamily: "'Share Tech Mono', monospace" }}
                    initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + catIdx * 0.1 + i * 0.04 }}
                    whileHover={{ backgroundColor: categoryColors[category], borderColor: categoryColors[category], color: "white", scale: 1.05 }}
                  >{skill}</motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p className="mt-8 text-center text-[#AEADA8] text-xs tracking-widest"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
        >// hover over a skill to highlight it</motion.p>
      </div>
    </section>
  );
}
