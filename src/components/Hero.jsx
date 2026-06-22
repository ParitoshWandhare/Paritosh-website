import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import HeroCanvas from "./HeroCanvas";
import paritoshImg from "../assets/Paritosh.png";

const speedLineWidths = [80, 130, 55, 100, 40, 70];

const telemetryRows = [
  { label: "NODE.JS",  value: 92, delay: 0 },
  { label: "REACT",    value: 88, delay: 0.4 },
  { label: "MONGODB",  value: 85, delay: 0.8 },
  { label: "DOCKER",   value: 78, delay: 1.2 },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden" style={{ background: "var(--bg-void)" }}>
      {/* Canvas particle / data-stream background */}
      <HeroCanvas className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="grid-bg absolute inset-0" />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(7,8,9,0.82) 100%)" }}
      />

      {/* Red aerodynamic panel — right side */}
      <div className="hero-red-panel hidden md:block" />
      <div className="hero-dot-overlay hidden md:block" />

      {/* Speed lines — left side */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-3 pointer-events-none z-[5]">
        {speedLineWidths.map((w, i) => (
          <motion.div key={i} className="h-px"
            style={{ background: "linear-gradient(90deg, var(--red), transparent)" }}
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: w, opacity: 0.5 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
          />
        ))}
      </div>

      {/* Telemetry readout — bottom left, desktop only */}
      <div className="absolute bottom-8 left-8 z-[15] hidden xl:block">
        {telemetryRows.map((row) => (
          <div key={row.label} className="flex items-center gap-2 mb-1.5">
            <span className="w-16 text-[10px]" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.18em", color: "var(--text-faint)" }}>{row.label}</span>
            <div className="h-0.5 w-20 relative overflow-hidden" style={{ background: "var(--border-faint)" }}>
              <motion.div className="absolute left-0 top-0 h-full"
                style={{ background: "var(--cyan)", boxShadow: "0 0 6px var(--cyan-glow)" }}
                initial={{ width: 0 }}
                animate={{ width: `${row.value}%`, opacity: [0.6, 1, 0.6] }}
                transition={{ width: { duration: 1, delay: 1 + row.delay }, opacity: { duration: 3, repeat: Infinity, delay: row.delay } }}
              />
            </div>
            <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)", letterSpacing: "0.1em" }}>{row.value}%</span>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-0 w-full">
        <div className="grid md:grid-cols-2 gap-0 items-end min-h-[80vh]">

          {/* LEFT: Text block */}
          <div className="flex flex-col justify-center py-12 pr-0 md:pr-8">
            <motion.div className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="h-px w-8" style={{ background: "var(--red)" }} />
              <span className="eyebrow-text">Full Stack Developer // Pune, India</span>
            </motion.div>

            <div className="overflow-hidden mb-1">
              <motion.h1
                style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(3.5rem, 8vw, 6.5rem)", lineHeight: 0.95, letterSpacing: "-0.01em", color: "var(--text-primary)" }}
                initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >PARITOSH</motion.h1>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h1
                style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(3.5rem, 8vw, 6.5rem)", lineHeight: 0.95, letterSpacing: "-0.01em", WebkitTextStroke: "2px var(--red)", color: "transparent" }}
                initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >WANDHARE</motion.h1>
            </div>

            <motion.p className="max-w-sm leading-relaxed mb-10"
              style={{ color: "var(--text-secondary)", fontSize: "1rem" }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.85 }}
            >{personalInfo.tagline}</motion.p>

            <motion.div className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.0 }}
            >
              <motion.button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary interactive-cursor"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >View Projects</motion.button>
              <motion.a href="mailto:paritoshwandhare@gmail.com"
                className="btn-secondary interactive-cursor"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >Get In Touch</motion.a>
            </motion.div>

            <motion.div className="flex flex-wrap gap-8 mt-12 pt-8"
              style={{ borderTop: "1px solid var(--border-faint)" }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.3 }}
            >
              {[
                { value: "4", label: "Production Projects" },
                { value: "8.55", label: "CGPA" },
                { value: "MERN", label: "Primary Stack" },
              ].map(stat => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1 }}>{stat.value}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Driver card — photo over red aero panel */}
          <div className="hidden md:flex items-end justify-center relative h-full min-h-[80vh]">
            <motion.div className="absolute top-16 left-4 z-20"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            >
              {/* <div style={{ background: "rgba(255,255,255,0.96)" }} className="px-4 py-1.5">
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--red)", letterSpacing: "0.3em", fontWeight: 700, lineHeight: 1, marginBottom: 2 }}>DRIVER</p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", fontWeight: 900, color: "#0A0A0A", lineHeight: 1 }}>01</p>
              </div> */}
            </motion.div>

            <motion.div className="absolute top-1/2 -translate-y-1/2 right-6 z-20 flex flex-col items-center gap-1"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
            >
              {"PARITOSH".split("").map((ch, i) => (
                <span key={i} className="select-none" style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "0.7rem", lineHeight: 1.15, color: "rgba(255,255,255,0.22)" }}>{ch}</span>
              ))}
            </motion.div>

            <motion.div className="relative z-10 select-none"
              style={{ marginLeft: "4rem" }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={paritoshImg}
                alt="Paritosh Wandhare"
                draggable={false}
                style={{
                  height: "min(76vh, 590px)",
                  width: "auto",
                  objectFit: "contain",
                  objectPosition: "bottom",
                  filter: "drop-shadow(-12px 0 32px rgba(0,0,0,0.45))",
                  display: "block",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute bottom-6 left-20 -right-6 z-20 flex items-center justify-between"
              style={{ background: "rgba(255,255,255,0.97)", padding: "0.875rem 1.5rem", borderTop: "2px solid var(--red)" }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            >
              <div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--red)", letterSpacing: "0.3em", fontWeight: 700 }}>FULL STACK DEVELOPER</p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 900, color: "#0A0A0A", lineHeight: 1.1 }}>PARITOSH WANDHARE</p>
              </div>
              <div className="text-right">
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "#888", letterSpacing: "0.18em" }}>PUNE, INDIA</p>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "#888", letterSpacing: "0.18em" }}>MERN STACK</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile photo strip */}
      <div className="md:hidden w-full flex justify-center pb-6 px-6 relative z-10">
        <div className="relative w-48">
          <div className="absolute inset-0" style={{ background: "var(--red)", clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)" }} />
          <img src={paritoshImg} alt="Paritosh Wandhare" className="relative z-10 w-full h-56 object-contain object-bottom" />
        </div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--text-muted)", letterSpacing: "0.3em" }}>SCROLL</span>
        <div className="w-px h-8" style={{ background: "linear-gradient(to bottom, var(--red), transparent)" }} />
      </motion.div>
    </section>
  );
}
