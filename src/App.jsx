import React from 'react';
import { motion } from 'framer-motion';

const GRAVITY_LINES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  duration: 2 + ((i * 19) % 30) / 10,
  delay: ((i * 23) % 30) / 10,
}));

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

      {/* Footer */}
      <footer className="fixed bottom-8 inset-x-0 z-10 pointer-events-none flex justify-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="text-xl sm:text-2xl font-medium tracking-wide text-[#8a83a1] text-center select-none"
        >
          something is cooking
        </motion.p>
      </footer>
    </main>
  );
}
