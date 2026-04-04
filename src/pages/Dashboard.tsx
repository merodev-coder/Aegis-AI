import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, FileSearch, Server, MessageSquare, Activity, 
  RefreshCw, 
  Zap} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import { glassPanel, glassInset } from '@/lib/aegis-styles';

const performanceData = [
  { name: 'Mon', threats: 4, attempts: 24 },
  { name: 'Tue', threats: 7, attempts: 35 },
  { name: 'Wed', threats: 5, attempts: 30 },
  { name: 'Thu', threats: 12, attempts: 55 },
  { name: 'Fri', threats: 8, attempts: 42 },
  { name: 'Sat', threats: 15, attempts: 60 },
  { name: 'Sun', threats: 10, attempts: 48 },
];

const distributionData = [
  { category: 'SQLi', value: 45, color: '#ff3b30' },
  { category: 'XSS', value: 30, color: '#ff9500' },
  { category: 'Brute', value: 25, color: '#ffcc00' },
  { category: 'NoSQL', value: 15, color: '#00d4c3' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 200, damping: 25 } 
  }
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const cards = [
    { id: 'logs', title: 'Log Scanner', icon: FileSearch, value: '1,284', label: 'Files Scanned', path: '/logs', trend: '+12%' },
    { id: 'stream', title: 'Live Stream', icon: Server, value: 'Online', label: 'Backend Status', path: '/fetch-logs', trend: 'Stable' },
    { id: 'audit', title: 'Code Auditor', icon: Shield, value: '14', label: 'Vulns Detected', path: '/audit', trend: '-2%' },
    { id: 'chat', title: 'Security Chat', icon: MessageSquare, value: '458', label: 'AI Responses', path: '/chat', trend: '+18%' }
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="rounded-full border-b-2 border-[#00d4c3] p-4"
        >
          <Shield className="h-8 w-8 text-[#00d4c3]" />
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      className="mx-auto max-w-7xl space-y-6 pb-10"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <div className="flex flex-wrap items-center justify-end gap-4">
        <div className="hidden md:flex flex-col items-end">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00d4c3]">System Live</span>
          </div>
          <span className="text-[9px] font-mono text-zinc-500">ID: AEGIS-77-BETA</span>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111318]/80 text-zinc-200 backdrop-blur-xl transition-all hover:border-[#00d4c3]/40 hover:text-[#00d4c3]"
          aria-label="Refresh dashboard"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            onClick={() => navigate(card.path)}
            className={`${glassPanel} group cursor-pointer p-5 transition-all hover:border-[#00d4c3]/30`}
          >
            <div className="flex items-start justify-between">
              <div className="rounded-lg bg-white/[0.03] p-2.5 text-[#00d4c3] transition-colors group-hover:bg-[#00d4c3]/10">
                <card.icon className="h-5 w-5" />
              </div>
              <span className={`text-[10px] font-bold ${card.trend.includes('+') ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {card.trend}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">{card.value}</h3>
              <p className="text-xs font-medium text-zinc-500">{card.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div variants={itemVariants} className={`${glassPanel} lg:col-span-2 p-6`}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-100">Threat Detection Overlay</h2>
              <p className="text-xs text-zinc-500">Weekly comparison of attempts vs confirmed threats</p>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d4c3]" /> Attempts
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b30]" /> Threats
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorAttempts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4c3" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00d4c3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 10}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="attempts" stroke="#00d4c3" strokeWidth={2} fillOpacity={1} fill="url(#colorAttempts)" />
                <Area type="monotone" dataKey="threats" stroke="#ff3b30" strokeWidth={2} fill="transparent" strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className={`${glassPanel} p-6`}>
          <h2 className="mb-6 text-lg font-semibold text-zinc-100">Attack Vectors</h2>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData}>
                <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 10}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
            {distributionData.map((item) => (
              <div key={item.category} className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">{item.category} Protection</span>
                <div className="h-1 w-24 rounded-full bg-white/[0.05]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div variants={itemVariants} className={`${glassPanel} p-6`}>
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#00d4c3]" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100">Live Engine Log</h3>
          </div>
          <div className={`space-y-3 rounded-xl p-4 font-mono text-[10px] ${glassInset}`}>
            <div className="flex justify-between text-emerald-400">
              <span>[SYSTEM]</span>
              <span>NEURAL_ENGINE_INIT: OK</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>[SYNC]</span>
              <span>CLOUD_HANDSHAKE: 24ms</span>
            </div>
            <div className="flex justify-between text-[#ff3b30] animate-pulse">
              <span>[WARN]</span>
              <span>UNUSUAL_TRAFFIC_DETECTED</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>[AUTH]</span>
              <span>USER_REFRESH: SUCCESS</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className={`${glassPanel} lg:col-span-2 p-0 overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-white/[0.05] bg-white/[0.01] px-6 py-4">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100">System Integrity</h3>
            </div>
            <span className="font-mono text-[10px] text-zinc-500">UPTIME: {Math.floor(uptime/60)}m {uptime%60}s</span>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: 'Neural Core', val: '98%', status: 'optimal' },
                { label: 'Log Indexer', val: 'Active', status: 'optimal' },
                { label: 'Audit Queue', val: '0', status: 'idle' },
                { label: 'AI Bridge', val: 'Connected', status: 'optimal' }
              ].map((s, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold">{s.label}</span>
                  <span className="text-sm font-medium text-zinc-200">{s.val}</span>
                  <div className="mt-1 h-0.5 w-full bg-white/[0.05]">
                    <div className="h-full w-2/3 bg-[#00d4c3]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}