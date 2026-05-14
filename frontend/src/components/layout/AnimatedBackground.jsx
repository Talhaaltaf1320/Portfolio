import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import SplineScene from "../common/SplineScene";

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const x = useTransform(smoothX, [0, 1], [-30, 30]);
  const y = useTransform(smoothY, [0, 1], [-30, 30]);
  const xInverse = useTransform(x, (v) => v * -0.65);
  const yInverse = useTransform(y, (v) => v * -0.65);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = window.devicePixelRatio || 1;
    const particleCount = 70;
    const particles = [];
    const pointer = { x: 0, y: 0 };

    const palette =
      theme === "dark"
        ? {
            dot: "rgba(124, 58, 237, 0.6)",
            line: "rgba(14, 165, 233, 0.18)",
            glow: "rgba(56, 189, 248, 0.08)",
          }
        : {
            dot: "rgba(59, 130, 246, 0.45)",
            line: "rgba(99, 102, 241, 0.14)",
            glow: "rgba(79, 70, 229, 0.05)",
          };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          size: Math.random() * 1.8 + 0.6,
        });
      }
    };

    const render = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = palette.glow;
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += dx * 0.006;
          p.y += dy * 0.006;
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i];
        context.beginPath();
        context.fillStyle = palette.dot;
        context.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * (theme === "dark" ? 1 : 0.8);
            context.strokeStyle = palette.line.replace(/[\d.]+\)$/u, `${Math.max(alpha * 0.2, 0.03)})`);
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(p1.x, p1.y);
            context.lineTo(p2.x, p2.y);
            context.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    resize();
    createParticles();
    pointer.x = width / 2;
    pointer.y = height / 2;
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [theme]);

  useEffect(() => {
    const onMove = (e) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      mouseX.set(e.clientX / width);
      mouseY.set(e.clientY / height);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-95" />
      <motion.div
        style={{ x, y }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute left-[-120px] top-[-60px] h-[460px] w-[460px] rounded-full blur-3xl ${
          theme === "dark" ? "bg-brand-500/20" : "bg-brand-400/30"
        }`}
      />
      <motion.div
        style={{ x: xInverse, y: yInverse }}
        animate={{ scale: [1.05, 1, 1.1, 1.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute bottom-[-140px] right-[-100px] h-[520px] w-[520px] rounded-full blur-3xl ${
          theme === "dark" ? "bg-cyan-500/20" : "bg-cyan-300/35"
        }`}
      />
      <motion.div
        animate={{ opacity: [0.7, 1, 0.75] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute inset-0 ${
          theme === "dark"
            ? "bg-[radial-gradient(circle_at_20%_30%,rgba(124,58,237,0.1),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.1),transparent_35%)]"
            : "bg-[radial-gradient(circle_at_20%_30%,rgba(124,58,237,0.14),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(14,165,233,0.12),transparent_38%)]"
        }`}
      />
      <div className="absolute inset-0" style={{ pointerEvents: "all" }}>
        <SplineScene
          url="https://prod.spline.design/bvhr7YQSivbYmS03/scene.splinecode"
          className="h-full w-full"
        />
        <div
          className="absolute bottom-0 right-0 h-10 w-48 bg-slate-950"
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
        />
      </div>
    </div>
  );
}