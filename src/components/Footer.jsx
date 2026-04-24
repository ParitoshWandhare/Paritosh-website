import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] py-10 overflow-hidden">
      {/* Red top bar */}
      <div className="absolute top-0 left-0 w-24 h-0.5 bg-[#E8002D]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-[#1A1A1A]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 border border-[#E8002D] flex items-center justify-center">
              <span className="text-xs font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>PW</span>
            </div>
            <p className="text-xs text-[#555] tracking-widest" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
              PARITOSH WANDHARE // {year}
            </p>
          </div>

          <p className="text-[10px] text-[#333] tracking-[0.2em] text-center" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            // ENGINEERED FOR PERFORMANCE. BUILT FOR SCALE.
          </p>

          <div className="flex gap-6">
            {[
              { label: "GitHub", href: "https://github.com/ParitoshWandhare" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/paritosh-wandhare-959615290/" },
              { label: "Email", href: "mailto:paritoshwandhare@gmail.com" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                className="text-[11px] text-[#444] hover:text-[#E8002D] transition-colors tracking-widest uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
              >{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
