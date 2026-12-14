import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const GRAVITY_LINES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  duration: 2 + ((i * 19) % 30) / 10,
  delay: ((i * 23) % 30) / 10,
}));

function DigitalFlame() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pixelSize = 8;
    const rows = 14;
    let cols = 0;
    let grid = [];
    let animId = 0;
    let lastTime = 0;

    const resize = () => {
      cols = Math.ceil(window.innerWidth / pixelSize) + 1;
      canvas.width = cols * pixelSize;
      canvas.height = rows * pixelSize;
      grid = new Uint8Array(cols * rows);
      for (let x = 0; x < cols; x++) {
        grid[(rows - 1) * cols + x] = 3;
        grid[(rows - 2) * cols + x] = 3;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const colors = [
      null,
      '#ff3300', // red tips & embers
      '#ff7700', // orange mid
      '#ffb31a', // yellow base
    ];

    const step = (time) => {
      animId = requestAnimationFrame(step);
      if (time - lastTime < 75) return;
      lastTime = time;

      for (let y = 0; y < rows - 2; y++) {
        for (let x = 0; x < cols; x++) {
          const below = grid[(y + 1) * cols + x];
          const belowLeft = grid[(y + 1) * cols + ((x - 1 + cols) % cols)];
          const belowRight = grid[(y + 1) * cols + ((x + 1) % cols)];
          const avg = (below + belowLeft + belowRight) / 3;

          const heightFactor = (rows - y) / rows;
          const decay = Math.random() * (0.85 + heightFactor * 1.15);
          let next = Math.round(avg - decay);

          // Occasional detached floating pixel ember
          if (y > 1 && y < rows - 5 && below === 0 && Math.random() < 0.012) {
            next = 1;
          }

          grid[y * cols + x] = Math.max(0, Math.min(3, next));
        }
      }

      // Keep bottom 2 rows hot with slight orange/yellow variation
      for (let x = 0; x < cols; x++) {
        grid[(rows - 1) * cols + x] = 3;
        grid[(rows - 2) * cols + x] = Math.random() < 0.85 ? 3 : 2;
        grid[(rows - 3) * cols + x] = Math.random() < 0.55 ? 3 : 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const val = grid[y * cols + x];
          if (val > 0) {
            ctx.fillStyle = colors[val];
            ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
          }
        }
      }
    };

    animId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[112px] block"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#000000] text-white flex flex-col items-center justify-center px-6 py-12 overflow-hidden relative">
      {/* Animated Gravity Lines Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20 flex justify-center w-full">
        <div className="w-full max-w-[1400px] relative h-full">
          {GRAVITY_LINES.map((line) => (
            <motion.div
              key={line.id}
              className="absolute w-[1px] h-32 bg-gradient-to-b from-transparent via-white to-transparent"
              style={{ left: line.left, top: '-20vh' }}
              animate={{ y: ['0vh', '150vh'], opacity: [0, 1, 0] }}
              transition={{
                duration: line.duration,
                repeat: Infinity,
                ease: 'linear',
                delay: line.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* Hovering Hero Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative z-10"
      >
        <motion.h1
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[clamp(3.5rem,8vw,6rem)] font-unbounded font-black text-white tracking-tighter leading-[1.08] text-center max-w-6xl mx-auto select-none"
        >
          This Domain is owned by Yuvra<span className="inline-block ml-[0.06em]">j</span>.gg
        </motion.h1>
      </motion.div>

      {/* Footer: Something is cooking + Full-width Digital Pixel Flame */}
      <footer className="fixed bottom-0 inset-x-0 z-10 pointer-events-none flex flex-col items-center w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mb-1 text-xl sm:text-2xl font-medium tracking-wide text-[#8a83a1] text-center select-none"
        >
          something is cooking
        </motion.p>
        <DigitalFlame />
      </footer>
    </main>
  );
}
