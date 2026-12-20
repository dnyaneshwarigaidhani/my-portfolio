import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

/**
 * Pure canvas particle network + ESDS-style cyber grid with travelling glowing beams.
 * Uses the existing #00828F (teal) & #E9B769 (amber) dark palette.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const PARTICLE_COUNT = 55;
    const MAX_DIST = 140;
    const SPEED = 0.38;
    const GRID_SIZE = 48;
    const BEAM_COUNT = 8;

    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);
    let mouse = { x: W / 2, y: H / 2 };
    let animId;

    // Floating network nodes
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * SPEED,
      vy: (Math.random() - 0.5) * SPEED,
      r: Math.random() * 1.8 + 0.9,
    }));

    // Travelling ESDS-style grid beams along grid lines
    const createBeam = () => {
      const horizontal = Math.random() > 0.5;
      const isAmber = Math.random() > 0.68;
      if (horizontal) {
        const rows = Math.max(1, Math.floor(H / GRID_SIZE));
        const y = Math.floor(Math.random() * rows) * GRID_SIZE;
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
          horizontal: true,
          x: dir === 1 ? -140 : W + 140,
          y,
          dir,
          speed: (1.4 + Math.random() * 1.6) * dir,
          len: 90 + Math.random() * 90,
          color: isAmber ? "233,183,105" : "0,210,224",
        };
      }
      const cols = Math.max(1, Math.floor(W / GRID_SIZE));
      const x = Math.floor(Math.random() * cols) * GRID_SIZE;
      const dir = Math.random() > 0.5 ? 1 : -1;
      return {
        horizontal: false,
        x,
        y: dir === 1 ? -140 : H + 140,
        dir,
        speed: (1.4 + Math.random() * 1.6) * dir,
        len: 90 + Math.random() * 90,
        color: isAmber ? "233,183,105" : "0,210,224",
      };
    };

    const beams = Array.from({ length: BEAM_COUNT }, () => {
      const b = createBeam();
      if (b.horizontal) b.x = Math.random() * W;
      else b.y = Math.random() * H;
      return b;
    });

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onResize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // 1. Subtle architectural grid
      ctx.strokeStyle = "rgba(0, 130, 143, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= W; x += GRID_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
      }
      for (let y = 0; y <= H; y += GRID_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
      }
      ctx.stroke();

      // 2. Travelling glowing ESDS grid-line beams
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        if (b.horizontal) {
          b.x += b.speed;
          const tailX = b.x - b.dir * b.len;
          const grad = ctx.createLinearGradient(tailX, b.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${b.color}, 0)`);
          grad.addColorStop(0.7, `rgba(${b.color}, 0.35)`);
          grad.addColorStop(1, `rgba(${b.color}, 0.85)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(tailX, b.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(b.x, b.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${b.color}, 0.9)`;
          ctx.fill();

          if ((b.dir === 1 && b.x - b.len > W) || (b.dir === -1 && b.x + b.len < 0)) {
            beams[i] = createBeam();
          }
        } else {
          b.y += b.speed;
          const tailY = b.y - b.dir * b.len;
          const grad = ctx.createLinearGradient(b.x, tailY, b.x, b.y);
          grad.addColorStop(0, `rgba(${b.color}, 0)`);
          grad.addColorStop(0.7, `rgba(${b.color}, 0.35)`);
          grad.addColorStop(1, `rgba(${b.color}, 0.85)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(b.x, tailY);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(b.x, b.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${b.color}, 0.9)`;
          ctx.fill();

          if ((b.dir === 1 && b.y - b.len > H) || (b.dir === -1 && b.y + b.len < 0)) {
            beams[i] = createBeam();
          }
        }
      }

      // 3. Floating particle dots
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = theme === "dark"
          ? "rgba(0,130,143,0.52)"
          : "rgba(0,130,143,0.35)";
        ctx.fill();
      }

      // 4. Node network connections + mouse attraction lines
      const all = [...particles, mouse];
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const dx = particles[i].x - all[j].x;
          const dy = particles[i].y - all[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * (theme === "dark" ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(all[j].x, all[j].y);
            ctx.strokeStyle = `rgba(0,130,143,${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
