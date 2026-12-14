import React from 'react';
import { motion } from 'framer-motion';

const GRAVITY_LINES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 13) % 100)}%`,
  duration: 2 + ((i * 19) % 30) / 10,
  delay: ((i * 23) % 30) / 10,
}));

const FLAME_COLUMNS = Array.from({ length: 64 }, (_, i) => {
  const wave = Math.sin(i * 0.55) * 0.5 + 0.5;
  const flicker = ((i * 17 + 7) % 10) / 10;
  const maxBlocks = Math.max(3, Math.round(3 + wave * 4 + flicker * 3));
  return {
    id: i,
    maxBlocks,
    duration: 0.45 + ((i * 13) % 7) * 0.08,
    delay: ((i * 11) % 10) * 0.06,
  };
});

function getBlockColor(blockIndex, totalBlocks) {
  const ratio = blockIndex / Math.max(1, totalBlocks - 1);
  if (ratio < 0.35) return 'bg-yellow-400 shadow-[0_0_6px_rgba(250,204,21,0.7)]';
  if (ratio < 0.72) return 'bg-orange-500 shadow-[0_0_6px_rgba(249,115,22,0.6)]';
  return 'bg-red-500/90 shadow-[0_0_6px_rgba(239,68,68,0.5)]';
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

      {/* Footer: Something is cooking + Digital Flame from bottom */}
      <footer className="fixed bottom-0 inset-x-0 z-10 pointer-events-none flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mb-4 text-xl sm:text-2xl font-medium tracking-wide text-[#8a83a1] text-center select-none"
        >
          something is cooking
        </motion.p>

        <div className="w-full flex items-end justify-center gap-[2px] px-2 overflow-hidden h-12">
          {FLAME_COLUMNS.map((col) => (
            <motion.div
              key={col.id}
              className="flex flex-col-reverse gap-[2px] origin-bottom"
              animate={{ scaleY: [0.65, 1, 0.75, 1.05, 0.7] }}
              transition={{
                duration: col.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: col.delay,
              }}
            >
              {Array.from({ length: col.maxBlocks }).map((_, idx) => (
                <span
                  key={idx}
                  className={`block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[1px] ${getBlockColor(idx, col.maxBlocks)}`}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </footer>
    </main>
  );
}
