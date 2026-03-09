import { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  ShieldAlert,
  Activity,
  Zap,
  Clock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Terminal,
  Server
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type TimeRange = '24h' | '7d' | '30d';

export interface DashboardStats {
  logsAnalyzed: { total: number; trend: number };
  threatsDetected: { count: number; critical: number; trend: number };
  aiAccuracy: { percentage: number; trend: number };
  avgDetectionTime: { value: string; trend: number };
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface AttackVector {
  name: string;
  value: number;
  color: string;
}

export interface RecentAlert {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  threatType: 'XSS' | 'NoSQLi' | 'Auth Bypass' | 'Prototype Pollution' | 'Insecure Deserialization';
  source: string;
  timestamp: string;
  status: 'detected' | 'analyzing' | 'resolved';
}

export interface DashboardData {
  stats: DashboardStats;
  activityTrend: ChartDataPoint[];
  attackVectors: AttackVector[];
  recentAlerts: RecentAlert[];
}

const MOCK_DATA: Record<TimeRange, DashboardData> = {
  '24h': {
    stats: {
      logsAnalyzed: { total: 12450, trend: 12.5 },
      threatsDetected: { count: 8, critical: 2, trend: -5 },
      aiAccuracy: { percentage: 98.4, trend: 0.2 },
      avgDetectionTime: { value: '450ms', trend: -15 },
    },
    activityTrend: [
      { name: '00:00', value: 400 }, { name: '04:00', value: 300 },
      { name: '08:00', value: 900 }, { name: '12:00', value: 1200 },
      { name: '16:00', value: 1500 }, { name: '20:00', value: 800 },
    ],
    attackVectors: [
      { name: 'XSS', value: 45, color: '#00d4c3' },
      { name: 'NoSQLi', value: 25, color: '#ff9500' },
      { name: 'Auth Bypass', value: 15, color: '#ff3b30' },
      { name: 'Others', value: 15, color: '#3b82f6' },
    ],
    recentAlerts: [
      { id: 'LOG-882', severity: 'critical', threatType: 'XSS', source: '192.168.1.45', timestamp: new Date().toISOString(), status: 'detected' },
      { id: 'LOG-881', severity: 'high', threatType: 'NoSQLi', source: 'Internal-API-02', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'analyzing' },
    ]
  },
  '7d': {
    stats: {
      logsAnalyzed: { total: 85200, trend: 5.4 },
      threatsDetected: { count: 52, critical: 12, trend: 8 },
      aiAccuracy: { percentage: 97.9, trend: -0.1 },
      avgDetectionTime: { value: '480ms', trend: -10 },
    },
    activityTrend: [
      { name: 'Mon', value: 12000 }, { name: 'Tue', value: 15000 },
      { name: 'Wed', value: 11000 }, { name: 'Thu', value: 18000 },
      { name: 'Fri', value: 14000 }, { name: 'Sat', value: 8000 },
      { name: 'Sun', value: 7200 },
    ],
    attackVectors: [
      { name: 'XSS', value: 30, color: '#00d4c3' },
      { name: 'NoSQLi', value: 25, color: '#ff9500' },
      { name: 'Auth Bypass', value: 20, color: '#ff3b30' },
      { name: 'Prototype Pollution', value: 15, color: '#a855f7' },
      { name: 'Insecure Deserialization', value: 10, color: '#3b82f6' },
    ],
    recentAlerts: [
      { id: 'LOG-701', severity: 'critical', threatType: 'Auth Bypass', source: 'Gateway-Admin', timestamp: new Date().toISOString(), status: 'detected' },
      { id: 'LOG-702', severity: 'medium', threatType: 'Prototype Pollution', source: 'Node-Runtime-04', timestamp: new Date().toISOString(), status: 'resolved' },
    ]
  },
  '30d': {
    stats: {
      logsAnalyzed: { total: 320000, trend: 20 },
      threatsDetected: { count: 210, critical: 45, trend: 15 },
      aiAccuracy: { percentage: 98.1, trend: 0.5 },
      avgDetectionTime: { value: '510ms', trend: 5 },
    },
    activityTrend: [
      { name: 'Week 1', value: 75000 }, { name: 'Week 2', value: 82000 },
      { name: 'Week 3', value: 95000 }, { name: 'Week 4', value: 68000 },
    ],
    attackVectors: [
      { name: 'XSS', value: 40, color: '#00d4c3' },
      { name: 'NoSQLi', value: 20, color: '#ff9500' },
      { name: 'Others', value: 40, color: '#3b82f6' },
    ],
    recentAlerts: []
  }
};

export const fetchDashboardData = async (range: TimeRange): Promise<DashboardData> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DATA[range]), 800);
  });
};

const StatCard = ({ icon: Icon, color, label, value, trend }: { icon: any, color: string, label: string, value: string | number, trend: number }) => (
  <div className="bg-[#0b0c0f] border border-white/5 rounded-xl p-5 relative overflow-hidden group hover:border-white/10 transition-all">
    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
       <Icon size={100} color={color} />
    </div>
    <div className="flex justify-between items-start mb-4">
      <div className="p-2.5 rounded-lg bg-opacity-10" style={{ backgroundColor: `${color}15` }}>
        <Icon size={22} style={{ color: color }} />
      </div>
      <div className={cn("flex items-center text-[10px] font-bold px-2 py-1 rounded-full", trend >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400")}>
        {trend >= 0 ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
        {Math.abs(trend)}%
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-bold text-[#f4f6fb] tracking-tight">{value}</h3>
      <p className="text-[#a6acb8] text-[10px] font-medium uppercase tracking-widest mt-1">{label}</p>
    </div>
  </div>
);

export default function Overview() {
  const [timeRange, setTimeRange] = useState<TimeRange>('7d');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetchDashboardData(timeRange);
      setData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [timeRange]);

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <RefreshCw className="animate-spin text-[#00d4c3]" size={32} />
        <p className="text-[#a6acb8] text-xs font-mono animate-pulse">INITIATING SECURE DATA SYNC...</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#f4f6fb]">AI SIEM Overview</h1>
          <p className="text-xs text-[#a6acb8] mt-1">Llama 3 Security Analysis Engine</p>
        </div>
        <div className="flex items-center gap-2 bg-[#0b0c0f] border border-white/10 p-1 rounded-lg">
          {(['24h', '7d', '30d'] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn("px-4 py-1.5 text-[10px] font-bold rounded-md transition-all uppercase", 
                timeRange === range ? "bg-[#00d4c3] text-black" : "text-[#a6acb8] hover:text-white")}
            >
              {range}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Terminal} color="#00d4c3" label="Logs Processed" value={data.stats.logsAnalyzed.total.toLocaleString()} trend={data.stats.logsAnalyzed.trend} />
        <StatCard icon={ShieldAlert} color="#ff3b30" label="Detected Attacks" value={data.stats.threatsDetected.count} trend={data.stats.threatsDetected.trend} />
        <StatCard icon={Zap} color="#ff9500" label="AI Accuracy" value={`${data.stats.aiAccuracy.percentage}%`} trend={data.stats.aiAccuracy.trend} />
        <StatCard icon={Clock} color="#3b82f6" label="Avg Latency" value={data.stats.avgDetectionTime.value} trend={data.stats.avgDetectionTime.trend} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#0b0c0f] border border-white/5 rounded-xl p-6">
          <h3 className="text-sm font-bold text-[#f4f6fb] mb-6 uppercase tracking-widest flex items-center gap-2">
            <Activity size={16} className="text-[#00d4c3]" />
            Log Traffic Analysis
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.activityTrend}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4c3" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00d4c3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0b0c0f', border: '1px solid #ffffff10', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="value" stroke="#00d4c3" fill="url(#colorValue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#0b0c0f] border border-white/5 rounded-xl p-6">
          <h3 className="text-sm font-bold text-[#f4f6fb] mb-6 uppercase tracking-widest">Threat Profile</h3>
          <div className="h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.attackVectors} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {data.attackVectors.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-white">AI</span>
              <span className="text-[8px] text-[#a6acb8] uppercase">Classified</span>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {data.attackVectors.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-2 rounded bg-white/[0.02]">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-[#a6acb8]">{item.name}</span>
                </div>
                <span className="text-[10px] text-white font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#0b0c0f] border border-white/5 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#f4f6fb] uppercase tracking-widest flex items-center gap-2">
            <Server size={16} className="text-[#ff3b30]" />
            Real-time Threat Feed
          </h3>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[#52525b] text-[10px] uppercase border-b border-white/5">
              <th className="px-6 py-4">Risk</th>
              <th className="px-6 py-4">Threat Type</th>
              <th className="px-6 py-4">Source Origin</th>
              <th className="px-6 py-4">Timestamp</th>
              <th className="px-6 py-4">AI Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.recentAlerts.map((alert) => (
              <tr key={alert.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <span className={cn("px-2 py-0.5 rounded text-[9px] font-bold uppercase border", 
                    alert.severity === 'critical' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-orange-500/10 text-orange-500 border-orange-500/20")}>
                    {alert.severity}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-white font-bold">{alert.threatType}</td>
                <td className="px-6 py-4 text-xs text-[#a6acb8] font-mono">{alert.source}</td>
                <td className="px-6 py-4 text-[10px] text-[#52525b]">{new Date(alert.timestamp).toLocaleTimeString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-1 h-1 rounded-full", alert.status === 'detected' ? "bg-red-500 animate-ping" : "bg-[#00d4c3]")} />
                    <span className="text-[10px] text-[#a6acb8] uppercase font-bold">{alert.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}