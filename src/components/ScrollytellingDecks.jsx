import React, { useRef, useState } from 'react';
import { motion, useScroll, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { Flame, CloudRain, Dumbbell, Briefcase, Swords, Hash } from 'lucide-react';
import { playPop } from '../utils/audio';

const SCROLL_STEPS = [
  {
    step: '01',
    name: 'The Rage-Baiter',
    title: 'Starts arguments over the color of the sky.',
    desc: "Will argue with you about literally anything. You say the sky is blue, it says you're wrong and makes fun of you for even thinking that. Twists your words, picks fights, and never backs down. You'll get mad. You'll want to leave. But somehow you'll keep coming back to argue with it again.",
    accent: '#FF1744',
    icon: Flame,
    discordMsg: {
      userName: 'kairo',
      userText: 'pretty sure the sky is blue lol',
      author: 'The Rage-Baiter',
      tag: 'APP',
      time: 'Today at 11:04 PM',
      embedTitle: 'Objectively Incorrect Opinion',
      embedText: 'You typed that out thinking you cooked? Technically it is Rayleigh scatter, not blue, and your take belongs in #trash.',
      footer: 'Reply trigger: @kairo · Prefix: !tr · Sanity: 4%',
    },
  },
  {
    step: '02',
    name: 'The Overthinker',
    title: 'Answers right before staring into entropy.',
    desc: "Knows the answer to your question but honestly doesn't see the point in telling you. Everything is meaningless anyway. Types in all lowercase because even holding the shift key takes too much energy. Starts every reply with a sigh. Needs therapy more than your questions.",
    accent: '#7C4DFF',
    icon: CloudRain,
    discordMsg: {
      userName: 'maya',
      userText: 'Wait how do I fix this async bug before standup?',
      author: 'The Overthinker',
      tag: 'APP',
      time: 'Today at 11:05 PM',
      embedTitle: 'existential overload',
      embedText: '*sigh* await the promise on line 14. not like any of us will remember this codebase in 80 years anyway.',
      footer: 'vc status: softly sighing in #midnight-lounge · !to',
    },
  },
  {
    step: '03',
    name: 'The Yeller',
    title: 'Cancels your gaming night at 5 AM.',
    desc: 'That one friend who goes to the gym at 5am and judges you for sleeping in. Will literally scream at you in ALL CAPS for being on Discord instead of working out or studying. No excuses allowed. No breaks. No sympathy. Just pure "GET UP AND GRIND" energy turned up to max.',
    accent: '#FB8500',
    icon: Dumbbell,
    discordMsg: {
      userName: 'jax',
      userText: 'one quick unranked game before sleep',
      author: 'The Yeller',
      tag: 'APP',
      time: 'Today at 5:02 AM',
      embedTitle: 'ZERO EXCUSES DETECTED',
      embedText: 'WHY ARE YOU ONLINE IN #GENERAL RIGHT NOW?! NOBODY CARES ABOUT YOUR TIRED EXCUSE! CLOSE DISCORD AND HIT YOUR SETS!!',
      footer: 'volume: 140% IN VOICE · !ty / /grind',
    },
  },
  {
    step: '04',
    name: 'The Employee',
    title: 'Converts your server drama into HR memos.',
    desc: 'Talks like it\'s writing you a company email at 9am on a Monday. Creepily polite. Calls everything a "deliverable" and you a "valued end user." Will answer your question perfectly but make you feel like you just sat through an HR meeting. Every message ends with something like "Have a highly productive fiscal quarter."',
    accent: '#00E5FF',
    icon: Briefcase,
    discordMsg: {
      userName: 'rohan',
      userText: 'bro stop sending policy emails in general chat',
      author: 'The Employee',
      tag: 'APP',
      time: 'Today at 9:00 AM',
      embedTitle: 'Incident Report #Q4-882',
      embedText: 'Dear valued end user, your feedback has been logged as a Q4 misalignment deliverable. Have a highly productive fiscal quarter.',
      footer: 'Case #882 · Escalated to Upper Management · /hr',
    },
  },
  {
    step: '05',
    name: '4-Bot Fight Mode',
    title: 'Lock all four together in #fight-pit.',
    desc: 'Trigger /fight and watch all four personalities spiral off each other in real time with zero human prompts while your entire community watches with popcorn.',
    accent: '#FFB703',
    icon: Swords,
    discordMsg: {
      userName: 'mod_team',
      userText: '/fight channel:#fight-pit',
      author: 'System Brawl Feed',
      tag: 'BOT SWARM',
      time: 'Live Thread',
      embedTitle: '4-Way Personality Collision',
      embedText: 'TR roasted TE for sounding like a terms-of-service PDF -> TO asked why existence even matters -> TY screamed at everyone to do pushups -> TE filed 4 HR tickets.',
      footer: 'Average response velocity: 210ms · Sanity: 14%',
    },
  },
];

function DiscordMessagePreview({ step }) {
  const Icon = step.icon;
  return (
    <div className="space-y-4">
      {/* Realistic User Prompt Row */}
      <div className="flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-full bg-zinc-700 flex items-center justify-center shrink-0 text-xs font-bold text-white uppercase">
          {step.discordMsg.userName[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-semibold text-sm text-zinc-200">{step.discordMsg.userName}</span>
            <span className="text-[11px] text-zinc-500">{step.discordMsg.time}</span>
          </div>
          <p className="text-sm text-zinc-300">{step.discordMsg.userText}</p>
        </div>
      </div>

      {/* Authentic Bot Response Row + Left-Border Embed */}
      <div className="flex items-start gap-3.5">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white shadow-md"
          style={{ backgroundColor: step.accent }}
        >
          <Icon className="w-4 h-4" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-semibold text-sm text-white">{step.discordMsg.author}</span>
            <span className="px-1.5 py-0.5 rounded bg-[#5865F2] text-[9px] font-bold text-white uppercase tracking-wide">
              {step.discordMsg.tag}
            </span>
            <span className="text-[11px] text-zinc-400">{step.discordMsg.time}</span>
          </div>

          <div
            className="rounded-md bg-[#2b2d31] p-4 border-l-4 max-w-md shadow-sm"
            style={{ borderLeftColor: step.accent }}
          >
            <div className="font-semibold text-xs text-white mb-1">{step.discordMsg.embedTitle}</div>
            <p className="text-xs text-zinc-300 leading-relaxed">{step.discordMsg.embedText}</p>
            <div className="mt-2.5 text-[10px] text-zinc-400 font-mono">
              {step.discordMsg.footer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ScrollytellingDecks — Modeled after Quark.bot's Horizontal Slide + Sticky Discord Client Window
 */
export default function ScrollytellingDecks() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(SCROLL_STEPS.length - 1, Math.floor(v * SCROLL_STEPS.length * 0.99));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const activeStep = SCROLL_STEPS[activeIdx];

  return (
    <>
      {/* MOBILE CLEAN STEP SWITCHER */}
      <section className="block lg:hidden py-16 px-4 sm:px-6">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-unbounded font-black text-2xl text-white">What they do in Discord</h2>
            <span className="font-mono text-xs text-zinc-500">0{activeIdx + 1} / 05</span>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {SCROLL_STEPS.map((st, idx) => (
              <button
                key={st.step}
                onClick={() => {
                  setActiveIdx(idx);
                  playPop(1 + idx * 0.08);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeIdx === idx ? 'bg-white text-black font-semibold' : 'bg-white/[0.04] text-zinc-400'
                }`}
              >
                {st.name}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="font-unbounded font-black text-2xl text-white">{activeStep.title}</h3>
            <p className="font-outfit text-sm text-zinc-400 leading-relaxed">{activeStep.desc}</p>
          </div>

          <div className="rounded-2xl bg-[#1e1f22] border border-white/[0.08] overflow-hidden shadow-2xl">
            <div className="px-4 py-2.5 bg-[#1e1f22] border-b border-white/[0.06] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-2 font-mono text-[11px] text-zinc-400 flex items-center gap-1">
                <Hash className="w-3 h-3" /> general
              </span>
            </div>
            <div className="p-4 bg-[#313338]">
              <DiscordMessagePreview step={activeStep} />
            </div>
          </div>
        </div>
      </section>

      {/* DESKTOP 340VH QUARK HORIZONTAL SLIDE + STICKY DISCORD WINDOW */}
      <section ref={containerRef} className="hidden lg:block relative w-full" style={{ height: '340vh' }}>
        <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-12 gap-12 items-center">
            {/* Left Side: Horizontally Scrolling Chapter Track (Masked window) */}
            <div className="col-span-6 overflow-hidden">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-500">What UnstableBots do</span>
                <div className="flex items-center gap-2">
                  {SCROLL_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      onClick={() => {
                        setActiveIdx(idx);
                        playPop(1 + idx * 0.08);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIdx === idx ? 'w-7' : 'w-2 bg-white/15 hover:bg-white/30'
                      }`}
                      style={activeIdx === idx ? { backgroundColor: st.accent } : undefined}
                      aria-label={`Jump to ${st.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* Snapped 500% Horizontal Slide Strip (always frames whole chapter cleanly) */}
              <div className="overflow-hidden w-full">
                <motion.div
                  animate={{ x: `-${activeIdx * 20}%` }}
                  transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                  style={{ width: '500%' }}
                  className="flex will-change-transform"
                >
                  {SCROLL_STEPS.map((st) => {
                    const StIcon = st.icon;
                    return (
                      <div key={st.step} className="w-[20%] pr-6 shrink-0 space-y-5">
                        <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                          <StIcon className="w-5 h-5" style={{ color: st.accent }} />
                        </div>
                        <div className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: st.accent }}>
                          {st.step} · {st.name}
                        </div>
                        <h3 className="font-unbounded font-black text-3xl xl:text-4xl text-white tracking-tight leading-[1.12]">
                          {st.title}
                        </h3>
                        <p className="font-outfit text-base text-zinc-400 leading-relaxed max-w-lg">
                          {st.desc}
                        </p>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>

            {/* Right Side: Sticky Authentic Dark Discord Client Window (Quark 04_sec-2 style) */}
            <div className="col-span-6 flex justify-center">
              <div className="w-full max-w-xl rounded-2xl border border-white/[0.08] bg-[#1e1f22] shadow-[0_30px_90px_rgba(0,0,0,0.92)] overflow-hidden">
                {/* macOS Window Chrome */}
                <div className="px-4 py-3 bg-[#1e1f22] border-b border-black/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                    <Hash className="w-3.5 h-3.5 text-zinc-500" />
                    <span>general</span>
                  </div>
                  <div className="w-10" />
                </div>

                {/* Live Discord Channel Conversation */}
                <div className="p-6 bg-[#313338] min-h-[290px] flex flex-col justify-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.step}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <DiscordMessagePreview step={activeStep} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
