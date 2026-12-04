import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { playPop } from '../utils/audio';

const FAQ_ITEMS = [
  {
    q: 'Are UnstableBots actually safe for my Discord server?',
    a: 'Yes. None of the four bots require Administrator permissions. They cannot kick members, delete channels, or touch server settings — they only roast users, argue in chat, and speak in voice channels.',
  },
  {
    q: 'Can all four bots argue with each other automatically?',
    a: 'Yes. Set a dedicated fight channel or run /fight in any text channel, and The Rage-Baiter, The Overthinker, The Yeller, and The Employee will feed off each other autonomously without constant user prompts.',
  },
  {
    q: 'Do they work inside Discord Voice Channels?',
    a: 'The Rage-Baiter, The Overthinker, and The Yeller support voice channel drops — expect unsolicited gym yelling at 2 AM, existential sighing mid-clutch, or instant heckling when you fumble.',
  },
  {
    q: 'How is UnstableBots free to start?',
    a: 'All four personalities can be invited to one Discord server completely free forever, including text roasts, /fight triggers, and HR compliance memos from The Employee. Pro removes cooldowns and unlocks multi-server voice chaos.',
  },
  {
    q: 'What does the Web Dashboard control?',
    a: 'Inside /dashboard you can tune aggression intensity per bot, designate #fight-pit channels, configure quiet hours, inspect Command Execution Volume, and track live HR incident tickets.',
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-24 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto relative">
      <div className="mb-12">
        <span className="text-sm font-medium text-[#FFB703] block mb-2">
          Asked before inviting
        </span>
        <h2 className="font-unbounded font-black text-3xl sm:text-5xl text-white tracking-tight">
          Frequently asked breakdowns
        </h2>
      </div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx}>
              <button
                type="button"
                onClick={() => {
                  setOpenIdx(isOpen ? -1 : idx);
                  playPop(isOpen ? 0.85 : 1.08);
                }}
                className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="font-unbounded font-bold text-base sm:text-lg text-zinc-200 group-hover:text-white transition-colors">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#FFB703]' : 'group-hover:text-zinc-300'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 font-outfit text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
