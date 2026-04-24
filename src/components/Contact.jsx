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
    <section id="contact" className="relative py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-[#E0DEDA]" />
      <div className="grid-bg absolute inset-0 opacity-50" />

      {/* Red accent bottom right */}
      <div className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{ background: "radial-gradient(circle at 100% 100%, rgba(232,0,45,0.05) 0%, transparent 60%)" }}
      />

      <div className="absolute top-16 right-8 md:right-16 opacity-[0.04] pointer-events-none select-none">
        <span className="text-[12rem] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>05</span>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <div className="h-px w-8 bg-[#E8002D]" />
          <span className="section-label">Get In Touch</span>
          <div className="h-px flex-1 bg-[#E0DEDA]" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: CTA */}
          <div>
            <motion.h2 className="text-5xl md:text-6xl font-bold text-[#0A0A0A] leading-tight mb-6" style={{ fontFamily: "'Rajdhani', sans-serif" }}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            >
              LET'S BUILD<br /><span className="text-[#E8002D]">SOMETHING</span><br />FAST.
            </motion.h2>

            <motion.p className="text-[#666660] text-sm leading-relaxed max-w-sm mb-8"
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            >
              Open to backend engineering roles, full-stack opportunities, and interesting systems challenges. If you're building something ambitious, let's talk.
            </motion.p>

            <motion.a href={`mailto:${personalInfo.email}`}
              className="inline-block px-10 py-4 bg-[#E8002D] text-white text-sm tracking-widest uppercase font-bold hover:bg-[#B0001F] transition-colors"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            >Send Message ↗</motion.a>
          </div>

          {/* Right: Contact cards */}
          <div className="space-y-3">
            {contacts.map((c, i) => (
              <motion.div key={c.key}
                className="group bg-[#F5F4F0] border border-[#E0DEDA] p-5 flex items-center justify-between hover:border-[#E8002D] transition-all cursor-pointer"
                initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 + i * 0.1 }}
                onClick={() => c.action ? c.action() : window.open(c.link, "_blank")}
              >
                <div>
                  <p className="text-[10px] text-[#E8002D] tracking-widest mb-1" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{c.label}</p>
                  <p className="text-[#0A0A0A] text-sm font-medium" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{c.value}</p>
                </div>
                <div className="flex items-center gap-3">
                  {copied === c.key && (
                    <span className="text-[10px] text-[#E8002D]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>COPIED!</span>
                  )}
                  <div className="w-8 h-8 border border-[#E0DEDA] flex items-center justify-center text-[#AEADA8] group-hover:border-[#E8002D] group-hover:text-[#E8002D] group-hover:bg-[#E8002D]/5 transition-all">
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
