import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 150) current = item;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
    >
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-3 interactive-cursor"
        style={{ background: "none", border: "none" }}
      >
        <div className="nav-logo-box">
          <span style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)" }}>PW</span>
        </div>
        <div className="hidden sm:block text-left">
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.875rem", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.1em", lineHeight: 1 }}>PARITOSH</p>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--red)", letterSpacing: "0.25em", marginTop: 2 }}>WANDHARE</p>
        </div>
      </button>

      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button key={item} onClick={() => scrollTo(item)}
            className={`nav-link-item interactive-cursor ${active === item ? "active" : ""}`}
          >{item}</button>
        ))}
        <a href="mailto:paritoshwandhare@gmail.com" className="nav-hire interactive-cursor">Hire Me</a>
      </div>

      <button className={`hamburger md:hidden interactive-cursor ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden fixed top-0 left-0 right-0 bottom-0 flex flex-col items-center justify-center gap-10"
            style={{ background: "rgba(7,8,9,0.97)", borderTop: "1px solid var(--border-dim)", zIndex: 98 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          >
            {navItems.map(item => (
              <button key={item} onClick={() => scrollTo(item)}
                className="interactive-cursor"
                style={{ fontFamily: "var(--font-condensed)", fontSize: "1.5rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-secondary)", background: "none", border: "none" }}
              >{item}</button>
            ))}
            <a href="mailto:paritoshwandhare@gmail.com" className="nav-hire interactive-cursor" style={{ fontSize: "0.85rem", padding: "0.7rem 1.8rem" }}>Hire Me</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
