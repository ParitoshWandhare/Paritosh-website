export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-10 overflow-hidden" style={{ background: "var(--bg-void)", borderTop: "1px solid var(--border-faint)" }}>
      <div className="absolute top-0 left-0 w-24 h-0.5" style={{ background: "var(--red)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 flex items-center justify-center" style={{ border: "1px solid var(--border-mid)" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "0.7rem", fontWeight: 700, color: "var(--text-primary)" }}>PW</span>
            </div>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-faint)", letterSpacing: "0.2em" }}>
              PARITOSH WANDHARE // {year}
            </p>
          </div>

          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--text-faint)", letterSpacing: "0.25em", textAlign: "center" }}>
            // ENGINEERED FOR PERFORMANCE. BUILT FOR SCALE.
          </p>

          <div className="flex gap-6">
            {[
              { label: "GitHub", href: "https://github.com/ParitoshWandhare" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/paritosh-wandhare-959615290/" },
              { label: "Email", href: "mailto:paritoshwandhare@gmail.com" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                className="interactive-cursor"
                style={{ fontFamily: "var(--font-condensed)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--text-faint)", textDecoration: "none" }}
              >{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
