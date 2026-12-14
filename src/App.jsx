import React from 'react';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#000000] text-white flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-[clamp(3.5rem,8vw,6rem)] font-unbounded font-black text-white tracking-tighter leading-[1.08] text-center max-w-6xl mx-auto select-none"
      >
        This Domain is owned by Yuvra<span className="inline-block ml-[0.06em]">j</span>.gg
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.28 }}
        className="mt-10 text-xl sm:text-2xl font-medium tracking-wide text-[#8a83a1] text-center select-none"
      >
        something is cooking
      </motion.p>
    </main>
  );
}
