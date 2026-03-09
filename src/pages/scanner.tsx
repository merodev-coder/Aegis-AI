import React, { useState, useRef } from 'react';
import { 
  Upload, 
  AlertTriangle, 
  Search, 
  FileText, 
  Cpu, 
  Terminal as TerminalIcon, 
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AnalysisResult {
  id: string;
  timestamp: string;
  vulnerability: 'XSS' | 'NoSQLi' | 'Auth Bypass' | 'Prototype Pollution' | 'Insecure Deserialization' | 'Clean';
  confidence: number;
  lineContent: string;
  remediation: string;
}

export default function LogScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateAnalysis = () => {
    setIsScanning(true);
    setResults([]);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsScanning(false);
          setResults([
            {
              id: '1',
              timestamp: new Date().toISOString(),
              vulnerability: 'XSS',
              confidence: 0.98,
              lineContent: 'GET /search?q=<script>alert(1)</script> HTTP/1.1',
              remediation: 'Sanitize input using DOMPurify and implement Content Security Policy (CSP).'
            },
            {
              id: '2',
              timestamp: new Date().toISOString(),
              vulnerability: 'NoSQLi',
              confidence: 0.94,
              lineContent: 'POST /api/login {"username": {"$ne": null}, "password": {"$ne": null}}',
              remediation: 'Avoid passing objects directly to Mongoose queries. Use schema validation.'
            }
          ]);
        }, 500);
      } else {
        setProgress(currentProgress);
      }
    }, 300);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <header>
        <h1 className="text-2xl font-bold text-[#f4f6fb]">AI Log Scanner</h1>
        <p className="text-xs text-[#a6acb8] mt-1">Llama 3.1 Neural Engine • Real-time Threat Identification</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div 
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            className={cn(
              "relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all min-h-[300px]",
              dragActive ? "border-[#00d4c3] bg-[#00d4c3]/5" : "border-white/10 bg-[#0b0c0f]",
              isScanning && "opacity-50 pointer-events-none"
            )}
          >
            <input ref={fileInputRef} type="file" className="hidden" accept=".log,.txt,.json" />
            <div className="p-4 rounded-full bg-white/5 mb-4">
              <Upload className="text-[#00d4c3]" size={32} />
            </div>
            <h3 className="text-[#f4f6fb] font-semibold">Upload System Logs</h3>
            <p className="text-[10px] text-[#a6acb8] mt-2 max-w-[200px]">
              Drag and drop your .log or .txt files here for AI deep-scan analysis
            </p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="mt-6 px-6 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-[#00d4c3] transition-colors"
            >
              Select File
            </button>
          </div>

          <div className="bg-[#0b0c0f] border border-white/5 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-[#f4f6fb] uppercase tracking-widest flex items-center gap-2">
              <Cpu size={14} className="text-[#00d4c3]" />
              Scanner Configuration
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Deep Packet Inspection', active: true },
                { label: 'Pattern Matching', active: true },
                { label: 'Neural Log Parsing', active: true },
                { label: 'Auto-Remediation', active: false },
              ].map((opt) => (
                <div key={opt.label} className="flex items-center justify-between">
                  <span className="text-xs text-[#a6acb8]">{opt.label}</span>
                  <div className={cn("w-8 h-4 rounded-full relative transition-colors", opt.active ? "bg-[#00d4c3]" : "bg-white/10")}>
                    <div className={cn("absolute top-1 w-2 h-2 rounded-full bg-black transition-all", opt.active ? "right-1" : "left-1")} />
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={simulateAnalysis}
              disabled={isScanning}
              className="w-full py-3 bg-[#00d4c3] text-black text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all"
            >
              <Search size={16} />
              {isScanning ? 'SCANNING...' : 'START ANALYSIS'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0b0c0f] border border-white/5 rounded-2xl overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-4 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TerminalIcon size={14} className="text-[#a6acb8]" />
                <span className="text-[10px] font-mono text-[#a6acb8] uppercase tracking-tighter">Analysis Terminal</span>
              </div>
              {isScanning && (
                <div className="flex items-center gap-3">
                   <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00d4c3] transition-all duration-300" style={{ width: `${progress}%` }} />
                   </div>
                   <span className="text-[10px] font-mono text-[#00d4c3]">{Math.round(progress)}%</span>
                </div>
              )}
            </div>

            <div className="flex-1 p-6 font-mono text-xs overflow-y-auto space-y-2">
              {!isScanning && results.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-[#52525b]">
                  <FileText size={40} strokeWidth={1} className="mb-4 opacity-20" />
                  <p>System idle. Waiting for log input...</p>
                </div>
              )}

              {isScanning && (
                <div className="space-y-1 text-[#00d4c3]">
                  <p className="animate-pulse">{'>'} INITIATING LLAMA 3.1 KERNEL...</p>
                  {progress > 20 && <p>{'>'} LOADING PRE-TRAINED WEIGHTS (UNSLOTH)...</p>}
                  {progress > 40 && <p>{'>'} TOKENIZING LOG STREAM...</p>}
                  {progress > 60 && <p className="text-[#ff9500]">{'>'} ATTENTION: ANOMALY DETECTED IN BLOCK 0x442...</p>}
                  {progress > 80 && <p>{'>'} PERFORMING INFERENCE...</p>}
                </div>
              )}

              {!isScanning && results.map((result) => (
                <div key={result.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-4 animate-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-red-500/10">
                        <AlertTriangle size={18} className="text-red-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white flex items-center gap-2">
                          {result.vulnerability} Detected
                          <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/20">
                            CRITICAL
                          </span>
                        </h4>
                        <p className="text-[10px] text-[#a6acb8]">{new Date(result.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-[#a6acb8] uppercase">AI Confidence</p>
                      <p className="text-sm font-bold text-[#00d4c3]">{(result.confidence * 100).toFixed(1)}%</p>
                    </div>
                  </div>

                  <div className="p-3 bg-black rounded-lg border border-white/5">
                    <p className="text-[#00d4c3] leading-relaxed break-all font-mono">{result.lineContent}</p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#00d4c3]/5 border border-[#00d4c3]/10">
                    <p className="text-[10px] font-bold text-[#00d4c3] uppercase flex items-center gap-1 mb-1">
                      <CheckCircle2 size={10} />
                      AI Suggested Remediation
                    </p>
                    <p className="text-[11px] text-[#a6acb8] leading-relaxed">{result.remediation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}