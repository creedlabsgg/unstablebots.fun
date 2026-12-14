import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const GRAVITY_LINES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  duration: 2 + ((i * 19) % 30) / 10,
  delay: ((i * 23) % 30) / 10,
}));

// 1:1 pixel-art flame tile (48 cols x 15 rows) matching the curved tongues & embers
// 0 = transparent, 1 = red-orange (#ff3b14), 2 = orange (#ff7700), 3 = yellow-gold (#ffb31a)
const FLAME_TILE = [
  '................................................',
  '............1..................1........1.......',
  '....1......11.......1.........11.......11.......',
  '...11.......1......11...1......1........11..1...',
  '...111............111..11......11.......11.11...',
  '..1121.....11.....121...1.....121...1...12111...',
  '..12211...111....12211.......12211.11...12211...',
  '.112221...121...112221..11...12221.11..112221...',
  '.1223211.12211..1223211.121..123211121.1223211..',
  '11233221112321.11233221112211123321122112333211.',
  '12233322122332112233322122321223332223212333321.',
  '223333322233332223333322233322333332333223333322',
  '233333332333333233333332333333333333333333333332',
  '333333333333333333333333333333333333333333333333',
  '333333333333333333333333333333333333333333333333',
];

const PALETTE = {
  '1': '#ff3b14',
  '2': '#ff7700',
  '3': '#ffb31a',
};

function DigitalFlame() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const px = 5;
    const tileCols = FLAME_TILE[0].length;
    const rows = FLAME_TILE.length;
    let animId = 0;
    let lastTime = 0;
    let tick = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = rows * px;
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time) => {
      animId = requestAnimationFrame(draw);
      if (time - lastTime < 180) return;
      lastTime = time;
      tick += 1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const totalCols = Math.ceil(canvas.width / px) + 1;

      for (let c = 0; c < totalCols; c++) {
        // Multi-frequency wave so tongues vary organically and aren't equal
        const wave =
          Math.sin(tick * 0.35 + c * 0.43) * 0.6 +
          Math.sin(tick * 0.2 + c * 0.17) * 0.4;
        const tipShift = wave > 0.45 ? -1 : wave < -0.55 ? 1 : 0;

        for (let r = 0; r < rows; r++) {
          // Keep bottom 3 rows anchored so no black gaps ever appear at the bottom
          const srcRow = r >= rows - 3 ? r : r - tipShift;
          if (srcRow < 0 || srcRow >= rows) continue;
          const ch = FLAME_TILE[srcRow][c % tileCols];
          if (ch !== '.') {
            ctx.fillStyle = PALETTE[ch];
            ctx.fillRect(c * px, r * px, px, px);
          }
        }
      }
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[75px] block"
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

      {/* Footer: Something is cooking + Full-width 1:1 Pixel-Art Flame */}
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
