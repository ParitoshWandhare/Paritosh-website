import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-[#F5F4F0]/92 backdrop-blur-md border-b border-[#E0DEDA]" : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 group">
          <div className="w-8 h-8 border border-[#E8002D] bg-white flex items-center justify-center relative group-hover:bg-[#E8002D] transition-colors">
            <span className="text-sm font-bold text-[#0A0A0A] group-hover:text-white transition-colors" style={{ fontFamily: "'Rajdhani', sans-serif" }}>PW</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#0A0A0A] leading-none tracking-wider" style={{ fontFamily: "'Rajdhani', sans-serif" }}>PARITOSH</p>
            <p className="text-[10px] text-[#E8002D] tracking-[0.2em]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>WANDHARE</p>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item)}
              className={`nav-link text-sm tracking-widest uppercase transition-colors ${active === item ? "text-[#E8002D]" : "text-[#666660] hover:text-[#0A0A0A]"}`}
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
            >{item}</button>
          ))}
          <motion.a href="mailto:paritoshwandhare@gmail.com"
            className="px-4 py-2 border border-[#e8d900] text-[#e8d900] text-xs tracking-widest uppercase hover:bg-[#E8002D] hover:text-white transition-all duration-200"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          >Hire Me</motion.a>
        </div>

        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {[0,1,2].map(i => (
            <motion.span key={i} className="block w-6 h-px bg-[#E8002D]"
              animate={menuOpen ? i===1 ? {opacity:0} : i===0 ? {rotate:45,y:5} : {rotate:-45,y:-5} : {rotate:0,y:0,opacity:1}}
            />
          ))}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="md:hidden bg-[#F5F4F0]/95 backdrop-blur-md border-t border-[#E0DEDA] px-6 py-4 flex flex-col gap-4"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
          >
            {navItems.map(item => (
              <button key={item} onClick={() => scrollTo(item)}
                className="text-left text-sm tracking-widest uppercase text-[#666660] hover:text-[#E8002D] transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
              >{item}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
