import { useEffect, useRef } from "react";

/**
 * Lightweight canvas particle field with:
 *  - drifting silver/cyan dust particles
 *  - thin connection lines between nearby particles (network feel)
 *  - horizontal "data stream" lines that sweep across, evoking telemetry
 *  - subtle mouse-repulsion for interactivity
 * Pure 2D canvas — no Three.js dependency weight, but visually delivers
 * the "floating particles / racing data streams" brief at 60fps.
 */
export default function HeroCanvas({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, particles = [], dataLines = [];
    let mouseX = -1000, mouseY = -1000;
    let raf;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.r = Math.random() * 1.2 + 0.4;
        this.a = Math.random() * 0.35 + 0.05;
        this.cyan = Math.random() > 0.72;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.a;
        ctx.fillStyle = this.cyan ? "#00D4FF" : "#C8CDD4";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class DataLine {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.w = Math.random() * 40 + 12;
        this.a = Math.random() * 0.08 + 0.02;
        this.spd = Math.random() * 0.5 + 0.2;
        this.dir = Math.random() > 0.5 ? 1 : -1;
      }
      update() {
        this.x += this.spd * this.dir;
        if (this.x > W + 50 || this.x < -50) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.a;
        ctx.strokeStyle = "#00D4FF";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.w * this.dir, this.y);
        ctx.stroke();
        ctx.restore();
      }
    }

    const particleCount = window.innerWidth < 768 ? 36 : 80;
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
    for (let i = 0; i < 18; i++) dataLines.push(new DataLine());

    function drawConnections() {
      const maxDist = 90;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / maxDist) * 0.06;
            ctx.strokeStyle = "#C8CDD4";
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      dataLines.forEach(l => { l.update(); l.draw(); });
      drawConnections();
      particles.forEach(p => { p.update(); p.draw(); });
      raf = requestAnimationFrame(loop);
    }

    if (!prefersReducedMotion) {
      loop();
    } else {
      // Static single frame for reduced-motion users
      particles.forEach(p => p.draw());
    }

    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      particles.forEach(p => {
        const dx = p.x - mouseX, dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100 && dist > 0) {
          p.vx += (dx / dist) * 0.3;
          p.vy += (dy / dist) * 0.3;
        }
      });
    }
    const parent = canvas.parentElement;
    parent?.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} />;
}
