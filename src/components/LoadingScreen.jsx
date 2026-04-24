import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("init");

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(timer); setTimeout(() => { setPhase("done"); onComplete(); }, 400); return 100; }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 30) setPhase("loading");
    if (progress > 80) setPhase("ready");
  }, [progress]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F4F0] overflow-hidden"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid-bg absolute inset-0 opacity-60" />

          {/* Speed lines */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} className="absolute h-px"
                style={{ top: `${20 + i * 15}%`, left: 0, right: 0, background: `linear-gradient(90deg, transparent, rgba(232,0,45,${0.08 + i * 0.04}), transparent)` }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5 + i * 0.3, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center gap-8">
            <motion.div className="relative" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
              <div className="w-16 h-16 border-2 border-[#E8002D] relative bg-white">
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#E8002D]" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#E8002D]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-[#0A0A0A]" style={{ fontFamily: "'Rajdhani', sans-serif" }}>PW</span>
                </div>
              </div>
            </motion.div>

            <motion.div className="text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <p className="text-xs tracking-[0.4em] text-[#E8002D] mb-1" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
                {phase === "init" && "INITIALIZING SYSTEMS"}
                {phase === "loading" && "LOADING PORTFOLIO"}
                {phase === "ready" && "ENGINES READY"}
              </p>
              <p className="text-[#AEADA8] text-xs tracking-widest" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
                PARITOSH WANDHARE // FULL STACK DEV
              </p>
            </motion.div>

            <div className="w-64 relative">
              <div className="h-px bg-[#E0DEDA] w-full" />
              <motion.div className="h-px absolute top-0 left-0"
                style={{ background: "#E8002D", boxShadow: "0 0 6px rgba(232,0,45,0.4)", width: `${progress}%` }}
              />
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-[#AEADA8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>{String(progress).padStart(3, "0")}%</span>
                <span className="text-[10px] text-[#AEADA8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>LAP 1/1</span>
              </div>
            </div>

            <div className="flex gap-2">
              {[0,1,2].map(i => (
                <motion.div key={i} className="w-1.5 h-1.5 bg-[#E8002D]"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
