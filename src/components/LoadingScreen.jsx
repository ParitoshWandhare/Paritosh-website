import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => { setDone(true); onComplete(); }, 400);
          return 100;
        }
        return p + 2;
      });
    }, 26);
    return () => clearInterval(timer);
  }, [onComplete]);

  // Derived directly from progress — no extra effect/render needed.
  const phase = done ? "done" : progress > 80 ? "ready" : progress > 30 ? "loading" : "init";

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "var(--bg-void)" }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid-bg absolute inset-0 opacity-70" />

          {/* Sweeping speed lines */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} className="absolute h-px"
                style={{
                  top: `${20 + i * 15}%`, left: 0, right: 0,
                  background: `linear-gradient(90deg, transparent, rgba(232,0,45,${0.1 + i * 0.04}), transparent)`,
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5 + i * 0.3, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center gap-8">
            <motion.div className="relative"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}
            >
              <div className="w-16 h-16 relative flex items-center justify-center"
                style={{ border: `1.5px solid var(--border-mid)`, background: "var(--bg-base)" }}
              >
                <div className="absolute -top-1 -left-1 w-3 h-3" style={{ borderTop: "2px solid var(--red)", borderLeft: "2px solid var(--red)" }} />
                <div className="absolute -bottom-1 -right-1 w-3 h-3" style={{ borderBottom: "2px solid var(--red)", borderRight: "2px solid var(--red)" }} />
                <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>PW</span>
              </div>
            </motion.div>

            <motion.div className="text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <p className="text-xs tracking-[0.4em] mb-1" style={{ fontFamily: "var(--font-mono)", color: "var(--red)" }}>
                {phase === "init" && "INITIALIZING SYSTEMS"}
                {phase === "loading" && "LOADING PORTFOLIO"}
                {phase === "ready" && "ENGINES READY"}
              </p>
              <p className="text-xs tracking-widest" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                PARITOSH WANDHARE // FULL STACK DEV
              </p>
            </motion.div>

            <div className="w-64 relative">
              <div className="h-px w-full" style={{ background: "var(--border-faint)" }} />
              <motion.div className="h-px absolute top-0 left-0"
                style={{ background: "var(--red)", boxShadow: "0 0 8px var(--red-glow)", width: `${progress}%` }}
              />
              <div className="flex justify-between mt-2">
                <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                  {String(progress).padStart(3, "0")}%
                </span>
                <span className="text-[10px]" style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>LAP 1/1</span>
              </div>
            </div>

            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-1.5 h-1.5" style={{ background: "var(--red)" }}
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
