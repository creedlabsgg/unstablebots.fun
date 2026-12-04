import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePageTransition } from '../contexts/transitionHook';
import { DiscordIcon } from './BrandIcons';
import CyberGravityStream from './CyberGravityStream';
import SlotWheelBotCards from './SlotWheelBotCards';
import FloatingMetricsSection from './FloatingMetricsSection';
import ScrollytellingDecks from './ScrollytellingDecks';
import ChaosBentoGrid from './ChaosBentoGrid';
import KineticManifesto from './KineticManifesto';
import LiveDiscordArena from './LiveDiscordArena';
import CompleteCoverageMarquee from './CompleteCoverageMarquee';
import ConnectedChaosHub from './ConnectedChaosHub';
import CommunityProofGrid from './CommunityProofGrid';
import FaqAccordion from './FaqAccordion';
import AnimatedLink from './AnimatedLink';
import { playPop } from '../utils/audio';

const MORPH_WORDS = [
  { word: 'Rage-Bait', color: '#FF1744' },
  { word: 'Overthinking', color: '#7C4DFF' },
  { word: 'Zero-Chill', color: '#FB8500' },
  { word: 'HR Memos', color: '#00E5FF' },
];

function MorphFlipWord({ word, color }) {
  return (
    <span className="inline-flex justify-center overflow-hidden py-1">
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial="initial"
          animate="animate"
          exit="exit"
          className="inline-flex flex-wrap justify-center font-unbounded font-black tracking-tight"
          style={{ color }}
        >
          {word.split('').map((char, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              variants={{
                initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
                animate: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: {
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: idx * 0.025,
                  },
                },
                exit: {
                  opacity: 0,
                  y: -16,
                  filter: 'blur(6px)',
                  transition: { duration: 0.16, delay: idx * 0.012 },
                },
              }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const [wordIdx, setWordIdx] = useState(0);
  const { openInviteModal } = usePageTransition();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yHero = useSpring(useTransform(scrollYProgress, [0, 0.75], [0, 70]), { stiffness: 110, damping: 28 });

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % MORPH_WORDS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const currentMorph = MORPH_WORDS[wordIdx];

  return (
    <div className="bg-transparent text-white relative overflow-x-clip">
      {/* =====================================================================
          FIRST FRAME: CLEAN QUARK-INSPIRED HERO CANVAS
         ===================================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-20 overflow-hidden"
      >
        <CyberGravityStream />

        {/* Subtle Atmospheric Glow Synced to Morph Word */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] blur-[150px] rounded-full pointer-events-none opacity-25 transition-colors duration-1000"
          style={{ backgroundColor: currentMorph.color }}
        />

        <motion.div style={{ y: yHero }} className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Clean Borderless Live Status Indicator (Zero pill box) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-400 tracking-wide mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFB703] shadow-[0_0_10px_#FFB703] animate-pulse" />
            <span>
              Live and causing chaos in <span className="text-zinc-100 font-medium">12,450+</span> communities
            </span>
          </motion.div>

          {/* Stacked Morphing Headline (Quark Hero Rhythm) */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-unbounded font-black text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.03] tracking-tight text-center max-w-4xl mx-auto mb-7 flex flex-col items-center"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-400">
              Discord Bots With
            </span>
            <MorphFlipWord word={currentMorph.word} color={currentMorph.color} />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-zinc-200 to-zinc-500">
              Issues.
            </span>
          </motion.h1>

          {/* Single Clean Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="font-outfit text-base sm:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10"
          >
            Meet The Rage-Baiter, The Overthinker, The Yeller, and The Employee. Four unfiltered personalities that argue in text, heckle voice calls, and file HR incident tickets.
          </motion.p>

          {/* Dual Clean Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-14"
          >
            <button
              onClick={() => {
                playPop(1.2);
                openInviteModal('all');
              }}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:brightness-110 text-black font-semibold text-sm flex items-center gap-2.5 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer shadow-[0_8px_32px_rgba(255,183,3,0.28)]"
            >
              <DiscordIcon className="w-4 h-4" />
              <span>Add to Discord</span>
            </button>

            <AnimatedLink
              to="/dashboard"
              onClick={() => playPop(1.0)}
              className="group px-7 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.2] text-white font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </AnimatedLink>
          </motion.div>
        </motion.div>

        {/* Bottom Subtle Comparison Note & Ambient Curve (Quark Hero Footer) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="relative z-10 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 text-center mt-4"
        >
          THE UNFILTERED ALTERNATIVE TO POLITE, BORING DISCORD BOTS.
        </motion.p>

        <div className="absolute bottom-0 inset-x-0 pointer-events-none overflow-hidden h-24 opacity-40">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,48 C320,110 620,10 980,72 C1200,108 1350,55 1440,36 L1440,120 L0,120 Z"
              fill="rgba(255, 255, 255, 0.035)"
            />
          </svg>
        </div>
      </section>

      {/* SECTION 2: HORIZONTAL SLOT-WHEEL BOT CARDS */}
      <div id="slot-wheel">
        <SlotWheelBotCards />
      </div>

      {/* SECTION 3: QUARK FLOATING METRICS + WHAT IS UNSTABLEBOTS EDITORIAL */}
      <FloatingMetricsSection />

      {/* SECTION 4: QUARK-STYLE HORIZONTAL SLIDE + STICKY DISCORD CLIENT DECK */}
      <ScrollytellingDecks />

      {/* SECTION 5: ASYMMETRIC SPOTLIGHT BENTO CAPABILITIES */}
      <ChaosBentoGrid />

      {/* SECTION 6: KINETIC MANIFESTO WORD-BY-WORD BLUR REVEAL */}
      <KineticManifesto />

      {/* SECTION 7: INTERACTIVE DISCORD ARENA */}
      <section id="live-arena" className="py-24 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-unbounded font-black text-3xl sm:text-5xl text-white tracking-tight mb-4">
            See them argue <span className="font-light text-zinc-500">live.</span>
          </h2>
          <p className="font-outfit text-zinc-400 text-base sm:text-lg">
            Test any personality or trigger /fight right in your browser before inviting them to your server.
          </p>
        </div>
        <LiveDiscordArena />
      </section>

      {/* SECTION 8: INFINITE FEATURE COVERAGE MARQUEES */}
      <CompleteCoverageMarquee />

      {/* SECTION 9: CONNECTED CHAOS HUB (SVG PHOTON BEAMS) */}
      <ConnectedChaosHub />

      {/* SECTION 10: COMMUNITY TESTIMONIAL WALL */}
      <CommunityProofGrid />

      {/* SECTION 11: CLEAN QUARK FAQ ACCORDION */}
      <FaqAccordion />

      {/* SECTION 12: FINAL CTA BAND */}
      <section className="py-28 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-unbounded text-3xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight leading-tight">
            <span className="font-light text-zinc-400">Keep your server </span>
            <span className="font-black text-white">unfiltered.</span>
          </h2>

          <p className="font-outfit text-zinc-400 text-base sm:text-lg max-w-xl mx-auto mb-10">
            Four distinct personalities, one command setup, zero polite corporate filler.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                playPop(1.2);
                openInviteModal('all');
              }}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:brightness-110 text-black font-semibold text-sm flex items-center gap-2.5 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer shadow-[0_8px_32px_rgba(255,183,3,0.3)]"
            >
              <DiscordIcon className="w-4 h-4" />
              <span>Add to Discord</span>
            </button>

            <AnimatedLink
              to="/dashboard"
              className="group px-8 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-white font-medium text-sm flex items-center gap-2 transition-all"
            >
              <span>View Dashboard</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </AnimatedLink>
          </div>

          <p className="font-outfit text-xs text-zinc-500 mt-6">
            Takes 20 seconds. Free forever on 1 server.
          </p>
        </div>
      </section>
    </div>
  );
}
