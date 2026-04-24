import { useRef } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import paritoshImg from "../assets/Paritosh.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#F5F4F0]">
      <div className="grid-bg absolute inset-0 opacity-80" />

      {/* ── F1-style right panel: solid red block behind the figure ── */}
      <div className="absolute top-0 right-0 w-[42%] h-full hidden md:block"
        style={{ background: "linear-gradient(160deg, #E8002D 60%, #9B0010 100%)" }}
      />
      {/* diagonal slice edge */}
      <div className="absolute top-0 hidden md:block h-full"
        style={{ right: "42%", width: 80, background: "linear-gradient(160deg, #E8002D 60%, #9B0010 100%)", clipPath: "polygon(80px 0, 100% 0, 100% 100%, 0 100%)" }}
      />

      {/* Subtle dot pattern over red panel */}
      <div className="absolute top-0 right-0 w-[42%] h-full hidden md:block opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />

      {/* Speed lines — left side */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-3 pointer-events-none">
        {[80, 130, 55, 100, 40].map((w, i) => (
          <motion.div key={i} className="h-px bg-gradient-to-r from-[#E8002D] to-transparent"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: w, opacity: 0.5 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
          />
        ))}
      </div>

      {/* ── Main content grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-0 items-end min-h-[80vh]">

          {/* LEFT: Text block */}
          <div className="flex flex-col justify-center py-12 pr-8">
            <motion.div className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="h-px w-8 bg-[#E8002D]" />
              <span className="section-label">Full Stack Developer // Pune, India</span>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden mb-1">
              <motion.h1
                className="font-bold leading-none tracking-tight text-[#0A0A0A]"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(3.5rem, 8vw, 6.5rem)" }}
                initial={{ y: "110%" }} animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >PARITOSH</motion.h1>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h1
                className="font-bold leading-none tracking-tight"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: "clamp(3.5rem, 8vw, 6.5rem)", WebkitTextStroke: "2px #E8002D", color: "transparent" }}
                initial={{ y: "110%" }} animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >WANDHARE</motion.h1>
            </div>

            <motion.p className="text-[#666660] text-base md:text-lg max-w-sm leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.85 }}
            >{personalInfo.tagline}</motion.p>

            <motion.div className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.0 }}
            >
              <motion.button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-3 bg-[#E8002D] text-white text-sm tracking-widest uppercase font-semibold hover:bg-[#B0001F] transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >View Projects</motion.button>
              <motion.a href="mailto:paritoshwandhare@gmail.com"
                className="px-8 py-3 border border-[#0A0A0A]/30 text-[#0A0A0A] text-sm tracking-widest uppercase font-semibold hover:border-[#E8002D] hover:text-[#E8002D] transition-all"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >Get In Touch</motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-[#E0DEDA]"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.3 }}
            >
              {[
                { value: "4", label: "Production Projects" },
                // { value: "95.8%", label: "F1-Score (ML)" },
                { value: "8.45", label: "CGPA" },
                { value: "MERN", label: "Primary Stack" },
              ].map(stat => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-2xl font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{stat.value}</span>
                  <span className="text-[10px] text-[#AEADA8] tracking-widest uppercase" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Driver card — photo floats over red panel */}
          <div className="hidden md:flex items-end justify-center relative h-full min-h-[80vh]">
            {/* White "PW" race number plate — top left of red zone */}
            <motion.div
              className="absolute top-16 left-4 z-20"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="bg-white px-4 py-1.5 shadow-lg">
                <p className="text-[10px] text-[#E8002D] tracking-[0.25em] font-bold leading-none mb-0.5" style={{ fontFamily: "'Share Tech Mono', monospace" }}>DRIVER</p>
                <p className="text-2xl font-black text-[#0A0A0A] leading-none" style={{ fontFamily: "'Rajdhani', sans-serif" }}>01</p>
              </div>
            </motion.div>

            {/* Name vertical on red panel */}
            <motion.div className="absolute top-1/2 -translate-y-1/2 right-6 z-20 flex flex-col items-center gap-1"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
            >
              {"PARITOSH".split("").map((ch, i) => (
                <span key={i} className="text-white/30 font-black text-sm leading-tight select-none" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{ch}</span>
              ))}
            </motion.div>

            {/* The cut-out photo — floats, bottom-anchored */}
            <motion.div
              className="relative z-10 select-none left-16 -bottom-3"
              style={{ marginBottom: 0 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={paritoshImg}
                alt="Paritosh Wandhare"
                draggable={false}
                style={{
                  height: "min(75vh, 580px)",
                  width: "auto",
                  objectFit: "contain",
                  objectPosition: "bottom",
                  filter: "drop-shadow(-8px 0 24px rgba(0,0,0,0.18))",
                }}
              />
            </motion.div>

            {/* Bottom name strip across the red panel */}
            <motion.div
              className="absolute bottom-6 left-16 -right-10 z-20 bg-white/95 px-6 py-3 flex items-center justify-between border-t-2 border-[#E8002D]"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              <div>
                <p className="text-[10px] text-[#E8002D] tracking-[0.3em] font-bold" style={{ fontFamily: "'Share Tech Mono', monospace" }}>FULL STACK DEVELOPER</p>
                <p className="text-lg font-black text-[#0A0A0A] leading-tight" style={{ fontFamily: "'Rajdhani', sans-serif" }}>PARITOSH WANDHARE</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-[#AEADA8] tracking-widest" style={{ fontFamily: "'Share Tech Mono', monospace" }}>PUNE, INDIA</p>
                <p className="text-[10px] text-[#AEADA8] tracking-widest" style={{ fontFamily: "'Share Tech Mono', monospace" }}>MERN STACK</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile photo strip */}
      <div className="md:hidden w-full flex justify-center pb-4 px-6">
        <div className="relative w-48">
          <div className="absolute inset-0 bg-[#E8002D]" style={{ clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)" }} />
          <img src={paritoshImg} alt="Paritosh Wandhare" className="relative z-10 w-full h-56 object-contain object-bottom" />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] text-[#AEADA8] tracking-[0.3em]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#E8002D] to-transparent" />
      </motion.div>
    </section>
  );
}
