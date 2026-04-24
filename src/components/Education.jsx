import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { education, certificates } from "../data/portfolioData";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative py-32 bg-[#F5F4F0] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="absolute top-16 right-8 md:right-16 opacity-[0.04] pointer-events-none select-none">
        <span className="text-[12rem] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>04</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="h-px w-8 bg-[#E8002D]" />
          <span className="section-label">Background</span>
          <div className="h-px flex-1 bg-[#E0DEDA]" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <motion.h2 className="text-4xl font-bold text-[#0A0A0A] mb-10" style={{ fontFamily: "'Rajdhani', sans-serif" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            >EDUCATION</motion.h2>

            <div className="relative">
              <motion.div className="absolute left-4 top-0 bottom-0 w-px bg-[#E0DEDA]"
                initial={{ scaleY: 0, originY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
              />
              <div className="space-y-10">
                {education.map((edu, i) => (
                  <motion.div key={edu.shortName} className="relative pl-12"
                    initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.15 }}
                  >
                    <div className={`absolute left-0 top-1 w-8 h-8 border flex items-center justify-center ${edu.status === "current" ? "border-[#E8002D] bg-[#E8002D]/5" : "border-[#E0DEDA] bg-white"}`}>
                      <div className={`w-2 h-2 ${edu.status === "current" ? "bg-[#E8002D]" : "bg-[#E0DEDA]"}`} />
                    </div>
                    <div className="bg-white border border-[#E0DEDA] p-5 hover:border-[#E8002D] transition-all">
                      {edu.status === "current" && (
                        <span className="text-[10px] text-[#E8002D] tracking-widest mb-2 block" style={{ fontFamily: "'Share Tech Mono', monospace" }}>● CURRENT</span>
                      )}
                      <h3 className="text-[#0A0A0A] font-bold text-lg leading-tight mb-1" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{edu.degree}</h3>
                      <p className="text-[#666660] text-sm mb-3">{edu.institution}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-[#AEADA8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{edu.period}</span>
                        <span className="font-bold text-sm" style={{ fontFamily: "'Rajdhani', sans-serif", color: edu.status === "current" ? "#E8002D" : "#666660" }}>{edu.grade}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div>
            <motion.h2 className="text-4xl font-bold text-[#0A0A0A] mb-10" style={{ fontFamily: "'Rajdhani', sans-serif" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            >CERTIFICATIONS</motion.h2>

            <div className="space-y-4">
              {certificates.map((cert, i) => (
                <motion.div key={cert.title}
                  className="bg-white border border-[#E0DEDA] p-5 flex gap-4 items-start hover:border-[#E8002D] transition-all group cursor-default"
                  initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.12 }}
                >
                  <div className="text-2xl flex-shrink-0 w-10 h-10 flex items-center justify-center border border-[#E0DEDA] group-hover:border-[#E8002D] transition-all bg-[#F5F4F0]">{cert.icon}</div>
                  <div>
                    <h4 className="text-[#0A0A0A] font-semibold text-sm mb-1 leading-tight" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{cert.title}</h4>
                    <p className="text-[10px] text-[#E8002D] tracking-widest uppercase" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{cert.issuer}</p>
                  </div>
                  <div className="ml-auto">
                    <div className="w-1.5 h-1.5 bg-[#E8002D] mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div className="mt-8 p-5 border border-dashed border-[#E0DEDA] text-center"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
            >
              <p className="text-[#AEADA8] text-xs tracking-widest" style={{ fontFamily: "'Share Tech Mono', monospace" }}>// ALWAYS LEARNING. ALWAYS BUILDING.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
