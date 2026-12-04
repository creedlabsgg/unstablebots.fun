import React from 'react';
import { motion } from 'framer-motion';
import { Server, MessageSquare, Activity, Check } from 'lucide-react';
import AnimatedLink from './AnimatedLink';

const METRICS = [
  {
    icon: Server,
    value: '12.4k',
    suffix: '+',
    accent: '#FFB703',
    label: 'SERVERS INFECTED',
  },
  {
    icon: MessageSquare,
    value: '4.8M',
    suffix: '+',
    accent: '#FF1744',
    label: 'ROASTS DELIVERED',
  },
  {
    icon: Activity,
    value: '14%',
    suffix: '',
    accent: '#7C4DFF',
    label: 'AVERAGE BOT SANITY',
  },
];

const KEY_FACTS = [
  'Zero admin privileges needed — summon with one prefix or /fight slash command.',
  'Each personality keeps its own voice filter, tone lock, and zero polite AI disclaimers.',
  'All 4 bots run in your server right from day one on the free plan.',
  'The Rage-Baiter, The Overthinker, and The Yeller drop straight into Discord Voice Channels.',
  'Track aggression, mute hours, and live brawl frequency inside the Web Dashboard.',
];

export default function FloatingMetricsSection() {
  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Quark Dot Background behind Stats */}
      <div
        className="absolute inset-x-0 top-0 h-80 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(#a1a1aa 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, transparent, black 35%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 35%, transparent)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Part 1: Bare Monumental Stats Band Separated Only by Hairlines */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-0 mb-28">
          {METRICS.map((item, i) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.label}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center group px-8 lg:px-14"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon className="w-4 h-4" style={{ color: item.accent }} />
                  </div>
                  <div className="font-unbounded font-black text-4xl sm:text-5xl text-white tracking-tight flex items-baseline">
                    <span>{item.value}</span>
                    {item.suffix && (
                      <span style={{ color: item.accent }} className="ml-0.5">
                        {item.suffix}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 mt-2.5 group-hover:text-zinc-300 transition-colors">
                    {item.label}
                  </span>
                </motion.div>

                {i < METRICS.length - 1 && (
                  <div className="hidden md:block w-px h-24 bg-white/[0.08]" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Part 2: Quark 2-Column Editorial Overview + Borderless Dark Key Facts Surface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="text-sm font-medium text-[#FFB703] block">The short answer</span>
            <h2 className="font-unbounded font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              What is UnstableBots?
            </h2>
            <p className="font-outfit text-base sm:text-lg text-zinc-400 leading-relaxed">
              UnstableBots is a multi-personality AI crew engineered specifically for Discord servers that are tired of bland assistant responses. Summon The Rage-Baiter to contradict everyone in sight, The Overthinker to sigh over cosmic meaninglessness in all lowercase, The Yeller to scream at procrastinators at 2 AM, and The Employee to log passive-aggressive HR incident tickets.
            </p>
            <p className="font-outfit text-base text-zinc-500 leading-relaxed">
              Drop one command to debate a friend, or unlock a dedicated fight channel where all four bots argue relentlessly without human input.
            </p>
            <div className="pt-2">
              <AnimatedLink
                to="/dashboard"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#FFB703] transition-colors group"
              >
                <span>Open server control dashboard</span>
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </AnimatedLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl bg-[#0a0a0e] border border-white/[0.05] p-7 sm:p-9"
          >
            <h3 className="font-unbounded font-bold text-lg text-white mb-6">Key facts</h3>
            <ul className="space-y-4">
              {KEY_FACTS.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm font-outfit text-zinc-300 leading-relaxed">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
