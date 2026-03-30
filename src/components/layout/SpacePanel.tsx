import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Seeded star positions — stable across renders
const STARS = Array.from({ length: 160 }, (_, i) => ({
  id: i,
  x: ((i * 137.508) % 100),
  y: ((i * 97.345) % 100),
  size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 1.5 : 1,
  opacity: 0.3 + (i % 7) * 0.1,
  twinkleDuration: 2 + (i % 5) * 0.8,
  twinkleDelay: (i % 10) * 0.3,
}));

const NEBULAS = [
  { x: '20%', y: '25%', width: 480, height: 380, color: '#7E3AF2', opacity: 0.18, duration: 14 },
  { x: '65%', y: '55%', width: 400, height: 320, color: '#4C6EF5', opacity: 0.14, duration: 18 },
  { x: '45%', y: '80%', width: 300, height: 250, color: '#a855f7', opacity: 0.10, duration: 22 },
  { x: '80%', y: '15%', width: 260, height: 200, color: '#3b82f6', opacity: 0.12, duration: 16 },
];

export function SpacePanel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw a subtle moving shooting star occasionally
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let animFrame: number;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Periodic shooting star
      const cycle = 240; // frames per cycle
      const pos = t % cycle;
      if (pos < 60) {
        const prog = pos / 60;
        const x1 = canvas.width * 0.1 + prog * canvas.width * 0.5;
        const y1 = canvas.height * 0.1 + prog * canvas.height * 0.25;
        const length = 80;
        const grad = ctx.createLinearGradient(x1 - length, y1 - length * 0.5, x1, y1);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(1, `rgba(255,255,255,${0.6 * Math.sin(prog * Math.PI)})`);
        ctx.beginPath();
        ctx.moveTo(x1 - length, y1 - length * 0.5);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      t++;
      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#03050F]">
      {/* Stars */}
      <motion.div
        className="absolute inset-0"
        animate={{ x: [0, -8, 0], y: [0, -5, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      >
        {STARS.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [star.opacity, star.opacity * 0.3, star.opacity] }}
            transition={{
              duration: star.twinkleDuration,
              delay: star.twinkleDelay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Nebula glows */}
      {NEBULAS.map((n, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            left: n.x,
            top: n.y,
            width: n.width,
            height: n.height,
            background: n.color,
            opacity: n.opacity,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [n.opacity, n.opacity * 1.4, n.opacity],
            x: [0, i % 2 === 0 ? 20 : -20, 0],
            y: [0, i % 2 === 0 ? -15 : 15, 0],
          }}
          transition={{
            duration: n.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2,
          }}
        />
      ))}

      {/* Planet */}
      <motion.div
        className="absolute rounded-full"
        style={{
          right: '12%',
          top: '18%',
          width: 110,
          height: 110,
          background: 'radial-gradient(circle at 35% 35%, #5b42a8, #1a0a3e 70%, #060210)',
          boxShadow: '0 0 60px rgba(126,58,242,0.35), inset -20px -15px 40px rgba(0,0,0,0.7)',
        }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Planet ring */}
        <div
          className="absolute"
          style={{
            width: 160,
            height: 36,
            border: '2px solid rgba(126,58,242,0.3)',
            borderRadius: '50%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotateX(72deg)',
          }}
        />
      </motion.div>

      {/* Shooting star canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Bottom gradient fade into left panel */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0C15] to-transparent" />

      {/* Overlay text */}
      <motion.div
        className="absolute bottom-12 left-10 right-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7E3AF2] mb-2">
          Digital Aura Engine
        </p>
        <p className="text-2xl font-bold text-white leading-snug">
          Track your main<br />character arc.
        </p>
        <div className="flex gap-2 mt-4">
          {['📡', '🚀', '🌌', '⚡'].map((e, i) => (
            <motion.span
              key={e}
              className="text-xl"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
            >
              {e}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
