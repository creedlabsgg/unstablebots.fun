import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, LayoutDashboard } from 'lucide-react';
import AnimatedLink from './AnimatedLink';
import UnstableEmblem from './UnstableEmblem';
import { DiscordIcon } from './BrandIcons';
import { playPop, playGrab, playBounce, toggleSound, isSoundEnabled } from '../utils/audio';

const NAV_LINKS = [
  { label: 'Bots', to: '/bots' },
  { label: 'Arena', to: '/arena' },
  { label: 'Commands', to: '/commands' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Community', to: '/community' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const location = useLocation();

  // Global scroll progress indicator (Quark-style top hairline)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 32, restDelta: 0.001 });

  // Interactive elastic slingshot drag emblem (Quark header motion physics)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const cordPath = useTransform([dragX, dragY], ([x, y]) => {
    const dist = Math.hypot(x, y);
    if (dist < 2) return '';
    return `M 0 0 Q ${x * 0.5} ${y * 0.5 + dist * 0.12} ${x} ${y}`;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 font-outfit border-b ${
        scrolled
          ? 'py-3 bg-[#040406]/82 backdrop-blur-xl border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.75)]'
          : 'py-5 bg-transparent border-transparent'
      }`}
    >
      {/* Top 2px Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#FF1744] via-[#FFB703] to-[#00E5FF] pointer-events-none z-50"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
        {/* Left: Elastic Draggable Slingshot Emblem + Clean Wordmark */}
        <div className="flex items-center gap-3 shrink-0 relative">
          <div className="relative flex items-center justify-center w-9 h-9">
            {/* Elastic Spring Tether SVG */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-px w-px overflow-visible"
            >
              <motion.path
                d={cordPath}
                fill="none"
                stroke="#FFB703"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>

            <motion.div
              drag
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              dragElastic={0.65}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 520, bounceDamping: 17 }}
              style={{ x: dragX, y: dragY, touchAction: 'none' }}
              onDragStart={() => playGrab()}
              onDragEnd={() => playBounce()}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94, cursor: 'grabbing' }}
              className="relative z-10 cursor-grab select-none"
              title="Drag me"
            >
              <UnstableEmblem className="w-9 h-9 drop-shadow-[0_0_12px_rgba(255,183,3,0.28)]" />
            </motion.div>
          </div>

          <AnimatedLink
            to="/"
            onMouseEnter={() => playPop(1.0)}
            className="flex items-baseline gap-1 font-unbounded font-black text-base sm:text-lg tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            <span>Unstable</span>
            <span className="text-gold-gradient">.fun</span>
          </AnimatedLink>
        </div>

        {/* Center: Clean Minimal Navigation (Zero pill boxes, smooth animated underline) */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <AnimatedLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => playPop(0.95)}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#FFB703] to-[#FF1744] rounded-full"
                  />
                )}
              </AnimatedLink>
            );
          })}
        </nav>

        {/* Right: Minimal Icon Controls + Clean Dashboard Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleSoundToggle}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              soundOn
                ? 'text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.09]'
                : 'text-zinc-600 hover:text-zinc-400 bg-transparent hover:bg-white/[0.04]'
            }`}
            title={soundOn ? 'Mute UI SFX' : 'Enable UI SFX'}
            aria-label="Toggle Sound"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <AnimatedLink
            to="/community"
            className="hidden sm:flex w-9 h-9 rounded-xl items-center justify-center text-zinc-400 hover:text-[#5865F2] bg-white/[0.04] hover:bg-white/[0.09] transition-colors"
            title="Community"
            aria-label="Community"
          >
            <DiscordIcon className="w-4 h-4" />
          </AnimatedLink>

          <AnimatedLink
            to="/dashboard"
            onClick={() => playPop(1.1)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border ${
              location.pathname === '/dashboard'
                ? 'bg-white text-black border-white font-semibold'
                : 'bg-white/[0.05] hover:bg-white/[0.11] text-white border-white/[0.1] hover:border-white/[0.2]'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </AnimatedLink>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/[0.06] bg-[#050507]/95 backdrop-blur-2xl"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {[{ label: 'Home', to: '/' }, ...NAV_LINKS, { label: 'Dashboard', to: '/dashboard' }].map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <AnimatedLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-[#FFB703] font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </AnimatedLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
