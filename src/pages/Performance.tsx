import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Cpu, 
  Zap, 
  Target, 
  BarChart3, 
  BrainCircuit,
  Database
} from 'lucide-react';
import { Card } from '@/components/ui/card';

const trainingData = [
  { step: 0, loss: 2.5, accuracy: 45 },
  { step: 100, loss: 1.8, accuracy: 62 },
  { step: 200, loss: 1.2, accuracy: 78 },
  { step: 300, loss: 0.8, accuracy: 85 },
  { step: 400, loss: 0.5, accuracy: 91 },
  { step: 500, loss: 0.3, accuracy: 94 },
  { step: 600, loss: 0.2, accuracy: 96.5 },
];

const ModelMetric = ({ icon: Icon, label, value, subtext, color }: any) => (
  <Card className="bg-[#111318]/50 backdrop-blur-xl border-white/[0.05] p-6 overflow-hidden relative group">
    <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity"
         style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }} />
    <div className="flex items-start gap-4">
      <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <div>
        <p className="text-[10px] text-[#6b7280] uppercase tracking-widest font-bold mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-[#f4f6fb] tracking-tight">{value}</h3>
        <p className="text-xs text-[#00d4c3] mt-1 font-medium">{subtext}</p>
      </div>
    </div>
  </Card>
);

export default function Performance() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-[#f4f6fb] flex items-center gap-3">
          <BrainCircuit className="text-[#00d4c3] w-8 h-8" />
          Model Performance
        </h1>
        <p className="text-[#6b7280]">Analysis of Llama 3 training metrics and inference capabilities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <ModelMetric icon={Cpu} label="Base Model" value="Llama 3 8B" subtext="Unsloth Optimized" color="#00d4c3" />
        <ModelMetric icon={Target} label="Model Accuracy" value="96.5%" subtext="+12% vs Base" color="#34c759" />
        <ModelMetric icon={Zap} label="Latency" value="142ms" subtext="Inference Time" color="#ff9500" />
        <ModelMetric icon={Database} label="Training Set" value="45k Logs" subtext="Security-Focused" color="#af52de" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-[#111318]/50 backdrop-blur-xl border-white/[0.05] p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-[#f4f6fb] flex items-center gap-2">
              <BarChart3 size={18} className="text-[#00d4c3]" />
              Training Loss
            </h3>
            <span className="text-[10px] text-[#6b7280] font-mono">STEPS 0 - 600</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trainingData}>
                <defs>
                  <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff3b30" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff3b30" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="step" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#ff3b30' }}
                />
                <Area type="monotone" dataKey="loss" stroke="#ff3b30" fillOpacity={1} fill="url(#colorLoss)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="bg-[#111318]/50 backdrop-blur-xl border-white/[0.05] p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-[#f4f6fb] flex items-center gap-2">
              <Target size={18} className="text-[#34c759]" />
              Validation Accuracy
            </h3>
            <span className="text-[10px] text-[#6b7280] font-mono">EPOCHS 1 - 5</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trainingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="step" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#34c759' }}
                />
                <Line type="monotone" dataKey="accuracy" stroke="#34c759" strokeWidth={3} dot={{ fill: '#34c759', r: 4 }} activeDot={{ r: 6, stroke: '#111318', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-[#00d4c3]/10 to-transparent border-white/[0.05] p-8 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-[#f4f6fb]">Hyperparameters</h3>
            <p className="text-[#a6acb8] text-sm max-w-xl">
              LoRA adaptation parameters used during the fine-tuning process with the Unsloth framework.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-[#00d4c3]">Rank: 16</div>
            <div className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-[#00d4c3]">Alpha: 32</div>
            <div className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-[#00d4c3]">LR: 2e-4</div>
          </div>
        </div>
      </Card>
    </div>
  );
}