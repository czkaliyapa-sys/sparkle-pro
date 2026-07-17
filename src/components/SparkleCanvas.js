'use client';
import { useEffect, useRef } from 'react';

export default function SparkleCanvas({ id, maxCount = 180, density = 3500, maxAlpha = 1, style = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const COLORS = ['#ffffff', '#e5f8ff', '#6d8edd', '#446ed3', '#a8c4ff', '#c8e6ff'];
    let W, H, particles = [], raf;

    const resize = () => {
      const section = canvas.parentElement;
      W = canvas.width = section.offsetWidth;
      H = canvas.height = section.offsetHeight;
    };
    const rand = (a, b) => a + Math.random() * (b - a);
    const spawn = () => ({
      x: rand(0, W), y: rand(0, H),
      r: rand(1, 3.5), alpha: rand(0.4, maxAlpha),
      vx: rand(-0.3, 0.3), vy: rand(-0.6, -0.1),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      twinkle: rand(0.005, 0.018), twinkleDir: 1,
      arms: Math.random() > 0.6 ? rand(4, 10) : 0,
    });

    const drawStar = (p) => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      if (p.arms > 0) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.r * 0.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x - p.arms, p.y); ctx.lineTo(p.x + p.arms, p.y);
        ctx.moveTo(p.x, p.y - p.arms); ctx.lineTo(p.x, p.y + p.arms);
        ctx.stroke();
        const d = p.arms * 0.55;
        ctx.lineWidth = p.r * 0.3;
        ctx.beginPath();
        ctx.moveTo(p.x - d, p.y - d); ctx.lineTo(p.x + d, p.y + d);
        ctx.moveTo(p.x + d, p.y - d); ctx.lineTo(p.x - d, p.y + d);
        ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    };

    const init = () => {
      resize();
      particles = [];
      const count = Math.min(maxCount, Math.floor(W * H / density));
      for (let i = 0; i < count; i++) { const p = spawn(); p.alpha = rand(0, maxAlpha); particles.push(p); }
    };

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      const count = Math.min(maxCount, Math.floor(W * H / density));
      while (particles.length < count) particles.push(spawn());
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        p.alpha += p.twinkle * p.twinkleDir;
        if (p.alpha >= maxAlpha) { p.alpha = maxAlpha; p.twinkleDir = -1; }
        if (p.alpha <= 0) { particles.splice(i, 1); continue; }
        drawStar(p);
      }
      raf = requestAnimationFrame(loop);
    };

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    init();
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [maxCount, density, maxAlpha]);

  return (
    <canvas
      ref={ref}
      id={id}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, ...style }}
    />
  );
}
