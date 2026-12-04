import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, Dices, ChevronLeft, ChevronRight, Flame, CloudRain, Dumbbell, Briefcase } from 'lucide-react';
import { BOTS } from '../data/bots';
import { usePageTransition } from '../contexts/transitionHook';
import { playPop, playSlotTick, playSlotWin, playGrab } from '../utils/audio';

const BOT_THEMES = {
  'public-enemy': {
    primary: '#FF1744',
    mist: ['#FF1744', '#FB8500', '#FFB703'],
    code: '01 · TR',
    icon: Flame,
  },
  'lost-cause': {
    primary: '#7C4DFF',
    mist: ['#7C4DFF', '#3D5AFE', '#00E5FF'],
    code: '02 · TO',
    icon: CloudRain,
  },
  'hard-truth': {
    primary: '#FB8500',
    mist: ['#FB8500', '#FFB703', '#FFD166'],
    code: '03 · TY',
    icon: Dumbbell,
  },
  'standard-issue': {
    primary: '#00E5FF',
    mist: ['#00E5FF', '#00B0FF', '#10B981'],
    code: '04 · TE',
    icon: Briefcase,
  },
};

const WHEEL_ANGLES = [-3.2, -1.0, 1.0, 3.2];
const WHEEL_Y = [10, 0, 0, 10];

function SlotWheelCard({
  bot,
  index,
  theme,
  isHovered,
  isFaded,
  isSlotTarget,
  effectiveHovered,
  audioPlayingBot,
  onHover,
  onLeave,
  onPlayAudio,
  onInvite,
}) {
  const [mouse, setMouse] = useState({ x: 0, y: 0, active: false });
  const Icon = theme.icon;
  const activeHighlight = isHovered || (effectiveHovered === null && isSlotTarget);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.div
      onMouseEnter={onHover}
      onMouseLeave={() => {
        onLeave();
        setMouse((prev) => ({ ...prev, active: false }));
      }}
      onMouseMove={handleMouseMove}
      animate={{
        rotateZ: isHovered ? 0 : WHEEL_ANGLES[index],
        y: isHovered ? -14 : isSlotTarget ? -6 : WHEEL_Y[index],
        scale: isHovered ? 1.025 : isFaded ? 0.96 : 1,
        opacity: isFaded ? 0.34 : 1,
        filter: isFaded ? 'blur(1px)' : 'blur(0px)',
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      onClick={() => {
        playPop(1.1);
        onInvite(bot.id);
      }}
      className="relative rounded-[1.75rem] bg-[#08080b] border border-white/[0.06] flex flex-col justify-between overflow-hidden cursor-pointer group select-none transition-colors duration-300"
      style={{
        minHeight: '470px',
        transformStyle: 'preserve-3d',
        boxShadow: activeHighlight
          ? `0 25px 60px -15px rgba(0,0,0,0.9), 0 0 40px -10px ${theme.primary}38`
          : '0 20px 50px -15px rgba(0,0,0,0.85)',
      }}
    >
      {/* Subtle Quark Dot Matrix Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(#a1a1aa 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* CreeD Labs Top Masked Flame/Mist Atmospheric Glow */}
      <div
        className={`absolute top-0 inset-x-0 h-[68%] pointer-events-none mix-blend-screen transition-opacity duration-500 ${
          isHovered ? 'opacity-85' : isSlotTarget ? 'opacity-55' : 'opacity-25'
        }`}
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 15%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 15%, transparent 100%)',
        }}
      >
        <div
          className="absolute -top-16 -left-12 w-56 h-56 blur-[55px] rounded-full"
          style={{ backgroundColor: theme.mist[0], opacity: 0.6 }}
        />
        <div
          className="absolute -top-16 -right-12 w-56 h-56 blur-[55px] rounded-full"
          style={{ backgroundColor: theme.mist[1], opacity: 0.55 }}
        />
        <div
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-64 h-48 blur-[65px] rounded-full"
          style={{ backgroundColor: theme.mist[2], opacity: 0.4 }}
        />
      </div>

      {/* Quark Cursor Radial Spotlight Fill */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(280px circle at ${mouse.x}px ${mouse.y}px, ${theme.primary}1e, transparent 78%)`,
        }}
      />

      {/* Quark Cursor Mask-Composite Crisp Border Glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          maskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
          background: mouse.active
            ? `radial-gradient(220px circle at ${mouse.x}px ${mouse.y}px, ${theme.primary}, transparent 75%)`
            : `linear-gradient(180deg, ${theme.primary}70, transparent)`,
        }}
      />

      {/* Top Hairline Glint on Active/SlotTarget */}
      <div
        className="absolute top-0 inset-x-8 h-px pointer-events-none transition-opacity duration-500 z-10"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)`,
          opacity: activeHighlight ? 0.9 : 0.15,
        }}
      />

      {/* Clean Editorial Card Body */}
      <div className="p-6 sm:p-7 relative z-20 flex flex-col flex-grow">
        {/* Top Row: Minimal Icon + Index + Audio Trigger */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{ color: theme.primary }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-widest text-zinc-500 uppercase">
              {theme.code}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPlayAudio(bot.id);
            }}
            className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Play audio cue"
            aria-label={`Play ${bot.name} voice preview`}
          >
            <Volume2
              className={`w-4 h-4 ${audioPlayingBot === bot.id ? 'animate-bounce text-[#FFB703]' : ''}`}
            />
          </button>
        </div>

        {/* Name & Evocative Subtitle */}
        <div className="mb-3.5">
          <h3 className="font-unbounded font-black text-xl sm:text-2xl text-white tracking-tight">
            {bot.name}
          </h3>
          <p className="font-outfit text-xs font-medium mt-1" style={{ color: theme.primary }}>
            {bot.subtitle}
          </p>
        </div>

        {/* Full Rich Character Description */}
        <p className="font-outfit text-[13px] text-zinc-400 leading-relaxed flex-grow">
          {bot.description}
        </p>

        {/* Clean Borderless Sample Quote */}
        <div className="mt-5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] text-xs font-outfit text-zinc-300 italic line-clamp-2">
          &ldquo;{bot.sampleMessages?.[0]}&rdquo;
        </div>
      </div>

      {/* Minimal Quark-Style Bottom Action Footer */}
      <div className="px-6 sm:px-7 py-4 relative z-20 border-t border-white/[0.05] flex items-center justify-between text-xs">
        <span className="font-mono text-[11px] text-zinc-500">
          {bot.prefix} · {bot.slash}
        </span>

        <span
          className="inline-flex items-center gap-1.5 font-medium transition-colors"
          style={{ color: activeHighlight ? '#ffffff' : theme.primary }}
        >
          <span>Invite bot</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </motion.div>
  );
}

export default function SlotWheelBotCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [audioPlayingBot, setAudioPlayingBot] = useState(null);
  const { openInviteModal } = usePageTransition();
  const spinTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearInterval(spinTimerRef.current);
    };
  }, []);

  const handleSlotSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    playGrab();

    let steps = 0;
    const totalSteps = 14 + Math.floor(Math.random() * 6);
    let currentIdx = activeIndex;

    spinTimerRef.current = setInterval(() => {
      currentIdx = (currentIdx + 1) % BOTS.length;
      setActiveIndex(currentIdx);
      playSlotTick(1 + (steps % 4) * 0.15);
      steps++;

      if (steps >= totalSteps) {
        clearInterval(spinTimerRef.current);
        setIsSpinning(false);
        playSlotWin();
      }
    }, 75);
  };

  const handlePrev = () => {
    playPop(0.9);
    setActiveIndex((prev) => (prev === 0 ? BOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    playPop(1.1);
    setActiveIndex((prev) => (prev + 1) % BOTS.length);
  };

  const playVoiceSample = (botId) => {
    setAudioPlayingBot(botId);
    playPop(1.4);
    setTimeout(() => {
      playPop(0.8);
      setTimeout(() => setAudioPlayingBot(null), 1200);
    }, 200);
  };

  const effectiveHovered = hoveredIndex !== null ? hoveredIndex : null;

  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <div className="max-w-2xl">
          <h2 className="font-unbounded text-3xl sm:text-5xl tracking-tight leading-[1.1]">
            <span className="font-light text-zinc-400 block sm:inline">Pick your </span>
            <span className="font-black text-white">mental breakdown.</span>
          </h2>
          <p className="font-outfit text-zinc-400 text-base sm:text-lg mt-4 leading-relaxed">
            Hover to isolate a personality on the wheel, or roll the slot reel to drop an unfiltered AI into your server.
          </p>
        </div>

        {/* Clean Slot Reel Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleSlotSpin}
            disabled={isSpinning}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FFB703] via-[#FB8500] to-[#FF1744] text-black font-unbounded font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_24px_rgba(255,183,3,0.28)] hover:scale-[1.03] active:scale-95 ${
              isSpinning ? 'opacity-80' : ''
            }`}
          >
            <Dices className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Rolling...' : 'Spin Bot Slot'}</span>
          </button>

          <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-1">
            <button
              onClick={handlePrev}
              aria-label="Previous Bot"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-zinc-400 px-2 font-medium tabular-nums">
              {activeIndex + 1} / {BOTS.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next Bot"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 4-Card Horizontal Wheel Slot Machine */}
      <div className="relative w-full perspective-1200 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 preserve-3d">
          {BOTS.map((bot, index) => {
            const theme = BOT_THEMES[bot.id] || BOT_THEMES['public-enemy'];
            return (
              <SlotWheelCard
                key={bot.id}
                bot={bot}
                index={index}
                theme={theme}
                isHovered={effectiveHovered === index}
                isFaded={effectiveHovered !== null && effectiveHovered !== index}
                isSlotTarget={activeIndex === index}
                effectiveHovered={effectiveHovered}
                audioPlayingBot={audioPlayingBot}
                onHover={() => {
                  setHoveredIndex(index);
                  playPop(1 + index * 0.12);
                }}
                onLeave={() => setHoveredIndex(null)}
                onPlayAudio={playVoiceSample}
                onInvite={openInviteModal}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
