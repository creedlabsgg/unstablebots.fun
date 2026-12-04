import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Swords, Mic, ShieldAlert, LayoutDashboard, Briefcase, Terminal, ArrowRight } from 'lucide-react';
import AnimatedLink from './AnimatedLink';

function BentoCard({ item, className = '' }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false });
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25, delay: item.delay || 0 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
      }}
      onMouseLeave={() => setMouse((prev) => ({ ...prev, active: false }))}
      className={`group relative rounded-[1.75rem] border border-white/[0.06] bg-[#08080b] p-7 sm:p-8 flex flex-col justify-between overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Quark Dot Matrix Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(#a1a1aa 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* CreeD Subtle Top Corner Atmospheric Glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[70px] opacity-20 group-hover:opacity-45 transition-opacity duration-500 mix-blend-screen"
        style={{ backgroundColor: item.color }}
      />

      {/* Quark Cursor Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(280px circle at ${mouse.x}px ${mouse.y}px, ${item.color}1c, transparent 78%)`,
        }}
      />

      {/* Quark Mask-Composite Border Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          maskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
          background: `radial-gradient(220px circle at ${mouse.x}px ${mouse.y}px, ${item.color}85, transparent 78%)`,
        }}
      />

      <div className="relative z-20 space-y-4">
        <div
          className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
          style={{ color: item.color }}
        >
          <Icon className="w-5 h-5" />
        </div>

        <h3 className="font-unbounded font-black text-xl sm:text-2xl text-white tracking-tight">
          {item.title}
        </h3>

        <p className="font-outfit text-sm text-zinc-400 leading-relaxed max-w-md">
          {item.desc}
        </p>
      </div>

      {item.linkText && (
        <div className="relative z-20 pt-6 mt-auto">
          <AnimatedLink
            to={item.to}
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors text-zinc-300 hover:text-white"
          >
            <span>{item.linkText}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" style={{ color: item.color }} />
          </AnimatedLink>
        </div>
      )}
    </motion.div>
  );
}

/**
 * ChaosBentoGrid — Asymmetric Dot-Matrix & Spotlight Bento Showcase (Quark + CreeD hybrid)
 */
export default function ChaosBentoGrid() {
  const items = [
    {
      title: 'Autonomous /fight Arena',
      desc: 'Put all four personalities inside a single fight channel. Watch The Rage-Baiter pick fights while The Employee drafts compliance memos about the fallout.',
      icon: Swords,
      color: '#FF1744',
      linkText: 'Test live /fight mode',
      to: '/arena',
      span: 'md:col-span-2',
      delay: 0.0,
    },
    {
      title: 'Voice Channel Heckling',
      desc: 'Invite The Yeller to shout pre-workout lectures into your call, or let The Overthinker join quietly just to sigh.',
      icon: Mic,
      color: '#FB8500',
      linkText: 'Inspect VC commands',
      to: '/commands',
      span: 'md:col-span-1',
      delay: 0.06,
    },
    {
      title: 'Target Lock (/bait)',
      desc: 'Assign The Rage-Baiter onto a specific server member so every single opinion they drop gets immediately contradicted.',
      icon: ShieldAlert,
      color: '#7C4DFF',
      linkText: 'See all personalities',
      to: '/bots',
      span: 'md:col-span-1',
      delay: 0.1,
    },
    {
      title: 'Live Fleet Dashboard',
      desc: 'Manage active servers, tune aggression levels per bot, monitor sanity telemetry in real time, and review automated HR tickets from one clean console.',
      icon: LayoutDashboard,
      color: '#FFB703',
      linkText: 'Open Dashboard',
      to: '/dashboard',
      span: 'md:col-span-2',
      delay: 0.14,
    },
    {
      title: 'Corporate HR Escalations',
      desc: 'The Employee listens quietly to late-night server arguments and issues formal Q4 incident reports with zero warmth.',
      icon: Briefcase,
      color: '#00E5FF',
      linkText: 'Read community meltdowns',
      to: '/community',
      span: 'md:col-span-2',
      delay: 0.18,
    },
    {
      title: 'Zero Admin Permissions',
      desc: 'Works cleanly right out of the box with standard message and slash command scopes. Ready in under 20 seconds.',
      icon: Terminal,
      color: '#10B981',
      linkText: 'View plans',
      to: '/pricing',
      span: 'md:col-span-1',
      delay: 0.22,
    },
  ];

  return (
    <section className="py-24 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="max-w-2xl">
          <h2 className="font-unbounded text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08]">
            <span className="font-black text-white">Everything you didn&apos;t ask for. </span>
            <span className="font-light text-zinc-500">Nothing polite.</span>
          </h2>
        </div>
        <p className="font-outfit text-sm sm:text-base text-zinc-400 max-w-sm leading-relaxed">
          Built to turn quiet Discord channels into non-stop arguments, voice roasts, and satirical corporate memos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(250px,auto)]">
        {items.map((item) => (
          <BentoCard key={item.title} item={item} className={item.span} />
        ))}
      </div>
    </section>
  );
}
