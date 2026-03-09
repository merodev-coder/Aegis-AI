import { useState, useRef, useEffect } from 'react';
import { Shield, Lock, User as UserIcon, Eye, EyeOff, AlertCircle, Fingerprint, Zap, BrainCircuit } from 'lucide-react';
import { useData } from '@/context/DataContext';
import gsap from 'gsap';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { login } = useData();

  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      .fromTo(leftPanelRef.current, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, '-=0.1')
      .fromTo(glowRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }, '-=0.8')
      .fromTo(logoRef.current, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, '-=1')
      .fromTo(rightPanelRef.current, { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
      .fromTo(formRef.current?.children || [], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.5');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = login(username, password);

    if (user) {
      gsap.to([leftPanelRef.current, rightPanelRef.current], {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: 'power3.in',
        onComplete: onLogin,
      });
    } else {
      setError('Access Denied. Check your credentials.');
      setIsLoading(false);
      const tl = gsap.timeline();
      tl.to(formRef.current, { x: -12, duration: 0.06 }).to(formRef.current, { x: 12, duration: 0.06 }).to(formRef.current, { x: 0, duration: 0.06 });
    }
  };

  const features = [
    { icon: BrainCircuit, text: 'Llama 3.1 Neural Analysis' },
    { icon: Zap, text: 'Real-time Threat Detection' },
    { icon: Shield, text: 'Automated Incident Response' },
  ];

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col lg:flex-row bg-[#050505] overflow-hidden relative font-sans">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#00d4c3]/30 animate-pulse" />
        <div className="absolute top-1/2 left-1/5 w-1.5 h-1.5 rounded-full bg-[#ff3b30]/20 animate-pulse" />
      </div>

      {/* Left Panel */}
      <div ref={leftPanelRef} className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d4c3]/5 via-transparent to-[#ff3b30]/5" />
        <div ref={glowRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,212,195,0.15)_0%,transparent_60%)] rounded-full animate-pulse" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 w-full">
          <div ref={logoRef} className="mb-10">
            <div className="flex items-center gap-5 mb-8">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00d4c3] to-[#00a896] flex items-center justify-center shadow-2xl shadow-[#00d4c3]/30">
                  <Shield className="w-10 h-10 text-[#050505]" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-[#f4f6fb] tracking-tight">Aegis AI</h1>
                <p className="text-[#6b7280] text-sm uppercase tracking-[0.2em] mt-1">Next-Gen SIEM Platform</p>
              </div>
            </div>
          </div>

          <h2 className="text-4xl xl:text-5xl font-bold text-[#f4f6fb] mb-6 leading-[1.1]">
            AI-Powered Security.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4c3] to-[#00a896]">Detected by Llama 3.</span>
          </h2>

          <div className="space-y-4 mt-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-[rgba(0,212,195,0.1)] flex items-center justify-center border border-[rgba(0,212,195,0.2)]">
                  <feature.icon className="w-5 h-5 text-[#00d4c3]" />
                </div>
                <span className="text-[#e5e7eb] font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div ref={rightPanelRef} className="w-full lg:w-1/2 flex items-center justify-center p-4 relative min-h-screen">
        <div className="w-full max-w-md relative z-10">
          <div className="relative bg-[#111318]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Fingerprint className="w-8 h-8 text-[#00d4c3]" />
              <div>
                <h2 className="text-2xl font-bold text-[#f4f6fb]">Secure Login</h2>
                <p className="text-[#6b7280] text-xs">Enter your Aegis credentials</p>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#ff3b30]/10 border border-[#ff3b30]/30 text-[#ff3b30] text-xs mb-6">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className={focusedField === 'username' ? 'scale-[1.02] transition-transform' : ''}>
                <label className="block text-[10px] font-bold text-[#6b7280] uppercase tracking-widest mb-2 ml-1">Username</label>
                <div className="relative">
                  <UserIcon className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'username' ? 'text-[#00d4c3]' : 'text-[#4b5563]'}`} />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onFocus={() => setFocusedField('username')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-[#0a0a0c] border border-white/[0.08] text-[#f4f6fb] focus:border-[#00d4c3]/50 outline-none transition-all"
                    placeholder="Admin / SOC"
                    required
                  />
                </div>
              </div>

              <div className={focusedField === 'password' ? 'scale-[1.02] transition-transform' : ''}>
                <label className="block text-[10px] font-bold text-[#6b7280] uppercase tracking-widest mb-2 ml-1">Password</label>
                <div className="relative">
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'password' ? 'text-[#00d4c3]' : 'text-[#4b5563]'}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-12 pr-12 py-4 rounded-xl bg-[#0a0a0c] border border-white/[0.08] text-[#f4f6fb] focus:border-[#00d4c3]/50 outline-none transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4b5563] hover:text-[#9ca3af]">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-[#00d4c3] to-[#00a896] text-[#050505] font-bold rounded-xl shadow-lg shadow-[#00d4c3]/20 hover:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isLoading ? 'Decrypting Access...' : 'Authorize Session'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/[0.05]">
              <div className="grid grid-cols-3 gap-2">
                {['admin', 'soc', 'user'].map((u) => (
                  <button key={u} onClick={() => { setUsername(u); setPassword('00000000'); }} className="text-[10px] py-2 bg-white/[0.03] border border-white/[0.05] rounded-lg text-[#6b7280] hover:text-[#00d4c3] hover:border-[#00d4c3]/30 transition-all uppercase font-bold tracking-tighter">
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}