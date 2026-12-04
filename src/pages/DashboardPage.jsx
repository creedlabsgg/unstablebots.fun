import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Server,
  MessageSquare,
  Flame,
  CloudRain,
  Dumbbell,
  Briefcase,
  Swords,
  Sliders,
  Plus,
  Terminal,
  Clock,
  Check,
  Radio,
} from 'lucide-react';
import { BOTS, DASHBOARD_SERVERS, DASHBOARD_VOLUME_SERIES } from '../data/bots';
import { usePageTransition } from '../contexts/transitionHook';
import { playPop } from '../utils/audio';

const BOT_ICONS = {
  'public-enemy': Flame,
  'lost-cause': CloudRain,
  'hard-truth': Dumbbell,
  'standard-issue': Briefcase,
};

const INITIAL_LOGS = [
  { id: 'log-1', botId: 'public-enemy', channel: '#general', event: 'Disagreed with @kairo about dark mode contrast.', time: 'Just now' },
  { id: 'log-2', botId: 'standard-issue', channel: '#hr-review', event: 'Filed Incident Ticket Q4-912 against @dev_jax.', time: '2 mins ago' },
  { id: 'log-3', botId: 'hard-truth', channel: 'Voice: Lounge', event: 'Interrupted ranked queue to demand 25 pushups.', time: '7 mins ago' },
  { id: 'log-4', botId: 'lost-cause', channel: '#memes', event: '*sigh* answered python async question while questioning purpose.', time: '14 mins ago' },
];

export default function DashboardPage() {
  const { openInviteModal } = usePageTransition();
  const [selectedServerId, setSelectedServerId] = useState(DASHBOARD_SERVERS[0].id);
  const [timeframe, setTimeframe] = useState('24H');
  const [botStates, setBotStates] = useState({
    'public-enemy': { enabled: true, aggression: 92 },
    'lost-cause': { enabled: true, aggression: 68 },
    'hard-truth': { enabled: true, aggression: 85 },
    'standard-issue': { enabled: true, aggression: 55 },
  });
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [savedBanner, setSavedBanner] = useState(false);

  const server = DASHBOARD_SERVERS.find((s) => s.id === selectedServerId) || DASHBOARD_SERVERS[0];
  const volumeData = DASHBOARD_VOLUME_SERIES[timeframe] || DASHBOARD_VOLUME_SERIES['24H'];
  const activeCount = Object.values(botStates).filter((b) => b.enabled).length;

  const toggleBot = (botId) => {
    playPop(1.05);
    setBotStates((prev) => ({
      ...prev,
      [botId]: { ...prev[botId], enabled: !prev[botId].enabled },
    }));
  };

  const changeAggression = (botId, val) => {
    setBotStates((prev) => ({
      ...prev,
      [botId]: { ...prev[botId], aggression: Number(val) },
    }));
  };

  const simulateBrawl = () => {
    playPop(1.25);
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLogs((prev) => [
      {
        id: `brawl-${Date.now()}`,
        botId: 'public-enemy',
        channel: server.fightChannel,
        event: `/fight triggered in ${server.name}: all ${activeCount} bots arguing in real time.`,
        time: ts,
      },
      ...prev.slice(0, 7),
    ]);
  };

  const saveConfig = () => {
    playPop(1.15);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2400);
  };

  const stats = [
    { label: 'Servers Synced', value: server.members, sub: `${server.name} · Online`, icon: Server, color: '#FFB703' },
    { label: 'Roasts Delivered (24h)', value: '18,420', sub: '+24% vs yesterday', icon: MessageSquare, color: '#FF1744' },
    { label: 'Active Bots', value: `${activeCount} / 4`, sub: `Channel ${server.channel}`, icon: Radio, color: '#10B981' },
    { label: 'Sanity & Latency', value: `${server.sanity}%`, sub: `${server.latency} gateway ping`, icon: Activity, color: '#7C4DFF' },
  ];

  return (
    <div className="min-h-screen bg-transparent pt-28 pb-24 px-4 sm:px-6 font-outfit">
      <div className="max-w-7xl mx-auto">
        {/* Top Dashboard Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-sm font-medium text-[#FFB703] block mb-1.5">
              Server Control Console
            </span>
            <h1 className="font-unbounded font-black text-3xl sm:text-5xl text-white tracking-tight">
              Fleet Dashboard
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base mt-2">
              Tune aggression levels, toggle personalities per channel, and inspect real-time /fight telemetry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Guild Switcher */}
            <select
              value={selectedServerId}
              onChange={(e) => {
                playPop(0.95);
                setSelectedServerId(e.target.value);
              }}
              aria-label="Select Discord Server"
              className="bg-[#09090d] border border-white/[0.1] text-white text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-[#FFB703] cursor-pointer"
            >
              {DASHBOARD_SERVERS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.members} members)
                </option>
              ))}
            </select>

            <button
              onClick={simulateBrawl}
              className="px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Swords className="w-4 h-4 text-[#FF1744]" />
              <span>Run /fight Test</span>
            </button>

            <button
              onClick={() => openInviteModal('all')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:brightness-110 text-black text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Connect Server</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Cards (Clean Quark-dot surfaces) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="relative rounded-2xl bg-[#08080b] border border-white/[0.06] p-6 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-[0.1] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(#a1a1aa 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div className="relative z-10 flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
                  <Icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
                <div className="relative z-10 font-unbounded font-black text-3xl text-white">
                  {stat.value}
                </div>
                <div className="relative z-10 text-xs text-zinc-500 mt-1.5 font-mono">
                  {stat.sub}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Charts & Personality Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Left: Interactive Execution Volume Telemetry Chart (Modeled after CreeD Labs Dashboard) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#08080b] border border-white/[0.06] p-6 sm:p-8 flex flex-col justify-between min-h-[380px]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-unbounded font-bold text-lg text-white">Command & Roast Volume</h2>
                <p className="text-xs text-zinc-500 mt-0.5">Live distribution across all 4 personalities in {server.name}</p>
              </div>
              <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl">
                {['1H', '24H', '7D', '30D'].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => {
                      playPop(1.0);
                      setTimeframe(tf);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                      timeframe === tf
                        ? 'bg-[#FFB703] text-black'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 flex items-end justify-between gap-3 pt-6 h-56">
              {volumeData.map((bar, i) => {
                const botObj = BOTS.find((b) => b.id === bar.bot) || BOTS[0];
                return (
                  <div key={`${timeframe}-${bar.label}`} className="flex-1 h-full flex flex-col items-center justify-end gap-2 group">
                    <div className="w-full h-full bg-white/[0.03] rounded-t-xl relative overflow-hidden flex items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${bar.total}%` }}
                        transition={{ duration: 0.65, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full rounded-t-xl transition-opacity group-hover:opacity-90"
                        style={{
                          background: `linear-gradient(to top, ${botObj.color}88, ${botObj.color})`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Bot Personality Toggles & Aggression Tuning */}
          <div className="lg:col-span-5 rounded-3xl bg-[#08080b] border border-white/[0.06] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#FFB703]" />
                <h2 className="font-unbounded font-bold text-lg text-white">Personality Controls</h2>
              </div>
              <button
                onClick={saveConfig}
                className="text-xs font-medium text-[#FFB703] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
              >
                {savedBanner ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : null}
                <span>{savedBanner ? 'Saved to guild' : 'Save changes'}</span>
              </button>
            </div>

            <div className="space-y-4">
              {BOTS.map((bot) => {
                const Icon = BOT_ICONS[bot.id] || Flame;
                const st = botStates[bot.id];
                return (
                  <div
                    key={bot.id}
                    className={`p-4 rounded-2xl border transition-colors ${
                      st.enabled
                        ? 'bg-white/[0.03] border-white/[0.08]'
                        : 'bg-transparent border-white/[0.04] opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${bot.color}18`, color: bot.color }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-unbounded font-bold text-xs text-white truncate">
                            {bot.name}
                          </div>
                          <div className="font-mono text-[10px] text-zinc-500">
                            {bot.prefix} · {bot.slash}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBot(bot.id)}
                        className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer flex items-center ${
                          st.enabled ? 'bg-[#10B981] justify-end' : 'bg-zinc-700 justify-start'
                        }`}
                        aria-label={`Toggle ${bot.name}`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-zinc-500 w-20">AGGRESSION</span>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={st.aggression}
                        onChange={(e) => changeAggression(bot.id, e.target.value)}
                        className="flex-1 accent-[#FFB703] cursor-pointer"
                        disabled={!st.enabled}
                      />
                      <span className="font-mono text-xs text-white w-9 text-right tabular-nums">
                        {st.aggression}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Live HR & Chaos Event Stream */}
        <div className="rounded-3xl bg-[#08080b] border border-white/[0.06] p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-[#00E5FF]" />
              <h2 className="font-unbounded font-bold text-lg text-white">Recent Server & HR Incidents</h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">Live log stream · {server.name}</span>
          </div>

          <div className="divide-y divide-white/[0.05]">
            <AnimatePresence initial={false}>
              {logs.map((entry) => {
                const botObj = BOTS.find((b) => b.id === entry.botId) || BOTS[0];
                const Icon = BOT_ICONS[botObj.id] || Flame;
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${botObj.color}18`, color: botObj.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{botObj.name}</span>
                          <span className="font-mono text-[11px] text-zinc-500">{entry.channel}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-400 truncate sm:whitespace-normal">
                          {entry.event}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 shrink-0">
                      <Clock className="w-3 h-3" />
                      <span>{entry.time}</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
