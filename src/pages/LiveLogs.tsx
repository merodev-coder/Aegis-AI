import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw,
  MoreVertical
} from 'lucide-react';
import { Card } from '@/components/ui/card';

interface LogEntry {
  id: string;
  timestamp: string;
  sourceIp: string;
  attackType: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Blocked' | 'Detected' | 'Monitored';
  payload: string;
}

const mockLogs: LogEntry[] = [
  { id: '1', timestamp: '2026-03-09 22:15:03', sourceIp: '192.168.1.45', attackType: 'XSS Injection', severity: 'High', status: 'Blocked', payload: '<script>alert(1)</script>' },
  { id: '2', timestamp: '2026-03-09 22:14:55', sourceIp: '45.12.88.10', attackType: 'NoSQL Injection', severity: 'Critical', status: 'Detected', payload: '{"$ne": null}' },
  { id: '3', timestamp: '2026-03-09 22:14:30', sourceIp: '10.0.0.12', attackType: 'System Check', severity: 'Low', status: 'Monitored', payload: 'GET /api/v1/health' },
  { id: '4', timestamp: '2026-03-09 22:13:12', sourceIp: '172.16.254.1', attackType: 'Auth Bypass', severity: 'Critical', status: 'Blocked', payload: 'admin=true; user_id=0' },
  { id: '5', timestamp: '2026-03-09 22:12:45', sourceIp: '192.168.1.102', attackType: 'Prototype Pollution', severity: 'High', status: 'Detected', payload: '{"__proto__": {"polluted": true}}' },
];

const SeverityBadge = ({ level }: { level: LogEntry['severity'] }) => {
  const styles = {
    Critical: 'bg-red-500/10 text-red-500 border-red-500/20',
    High: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    Medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Low: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${styles[level]}`}>
      {level}
    </span>
  );
};

export default function LiveLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshLogs = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#f4f6fb] flex items-center gap-2">
            <RefreshCw className={`text-[#00d4c3] w-6 h-6 ${isRefreshing ? 'animate-spin' : ''}`} />
            Real-time System Logs
          </h1>
          <p className="text-[#6b7280] text-sm">Monitoring live traffic and AI-detected anomalies.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/[0.05] border border-white/[0.1] rounded-xl text-sm text-[#a6acb8] hover:bg-white/[0.08] transition-all">
            <Download size={16} /> Export CSV
          </button>
          <button 
            onClick={refreshLogs}
            className="p-2 bg-[#00d4c3] rounded-xl text-[#050505] hover:bg-[#00bfae] transition-all shadow-lg shadow-[#00d4c3]/20"
          >
            <RefreshCw size={18} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <Card className="bg-[#111318]/50 backdrop-blur-xl border-white/[0.05] overflow-hidden">
        <div className="p-4 border-b border-white/[0.05] flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280]" size={18} />
            <input 
              type="text"
              placeholder="Search by IP, Attack Type or Payload..."
              className="w-full bg-[#050505] border border-white/[0.1] rounded-xl py-2 pl-10 pr-4 text-sm text-[#f4f6fb] focus:border-[#00d4c3]/50 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05] text-[#6b7280] hover:text-[#f4f6fb]">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/[0.05] bg-white/[0.01]">
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Source IP</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Attack Vector</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Severity</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Payload</th>
                <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              {mockLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 text-xs font-mono text-[#a6acb8]">{log.timestamp}</td>
                  <td className="px-6 py-4 text-sm font-medium text-[#f4f6fb]">{log.sourceIp}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${log.severity === 'Critical' ? 'bg-red-500' : 'bg-[#00d4c3]'}`} />
                      <span className="text-sm text-[#f4f6fb]">{log.attackType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <SeverityBadge level={log.severity} />
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <span className={`flex items-center gap-1.5 ${log.status === 'Blocked' ? 'text-red-400' : 'text-[#00d4c3]'}`}>
                      {log.status === 'Blocked' ? <ShieldAlert size={14} /> : <ShieldCheck size={14} />}
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-[200px]">
                    <code className="text-[10px] bg-[#050505] p-1 rounded border border-white/[0.05] text-[#6b7280] block truncate">
                      {log.payload}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 rounded-lg hover:bg-white/5 text-[#6b7280] transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-white/[0.05] bg-white/[0.01] flex items-center justify-between text-[10px] text-[#6b7280] uppercase font-bold tracking-widest">
          <span>Active Streams: 14</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4c3] animate-pulse" />
            Live Data Feed
          </span>
        </div>
      </Card>
    </div>
  );
}