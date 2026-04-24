import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="absolute top-16 right-8 md:right-16 opacity-[0.04] pointer-events-none select-none">
        <span className="text-[12rem] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>01</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="flex items-center gap-4 mb-16"
          variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}
        >
          <div className="h-px w-8 bg-[#E8002D]" />
          <span className="section-label">About</span>
          <div className="h-px flex-1 bg-[#E0DEDA]" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div className="space-y-6" variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ delay: 0.1 }}>
            <h2 className="text-5xl md:text-6xl font-bold text-[#0A0A0A] leading-tight" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              BACKEND ENGINEER.
              <br /><span className="text-[#E8002D]">SYSTEM BUILDER.</span>
            </h2>
            <p className="text-[#666660] leading-relaxed text-base">{personalInfo.summary}</p>
            <p className="text-[#666660] leading-relaxed text-sm border-l-2 border-[#E8002D] pl-4">
              My engineering philosophy: systems should be fast, reliable, and maintainable. I obsess over clean API design, efficient data flows, and backend architectures that scale without pain.
            </p>
            <div className="flex gap-4 pt-4">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                className="text-xs tracking-widest uppercase text-[#E8002D] border border-[#E8002D] px-4 py-2 hover:bg-[#E8002D] hover:text-white transition-all"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>LinkedIn</a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer"
                className="text-xs tracking-widest uppercase text-[#666660] border border-[#E0DEDA] px-4 py-2 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-all"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>GitHub</a>
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-2 gap-4" variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"} transition={{ delay: 0.2 }}>
            {[
              { metric: "MVC", desc: "Architecture Standard", icon: "⚙️" },
              { metric: "REST", desc: "API Design Principle", icon: "🔗" },
              { metric: "JWT", desc: "Auth Implementation", icon: "🔐" },
              { metric: "Real-Time", desc: "Socket.IO Systems", icon: "⚡" },
              { metric: "Docker", desc: "Containerization", icon: "🐳" },
              { metric: "Async", desc: "Queue Processing", icon: "🔄" },
            ].map((item, i) => (
              <motion.div key={item.metric}
                className="bg-[#F5F4F0] border border-[#E0DEDA] p-4 hover:border-[#E8002D] transition-all group"
                initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.07 }}
              >
                <div className="text-xl mb-2">{item.icon}</div>
                <div className="text-[#0A0A0A] font-bold text-lg group-hover:text-[#E8002D] transition-colors" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{item.metric}</div>
                <div className="text-[#AEADA8] text-xs tracking-wide">{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
