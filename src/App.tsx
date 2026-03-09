import { useState, useEffect, useRef, useCallback } from 'react';
import { DataProvider, useData } from './context/DataContext';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import Login from './pages/Login';
import Overview from './pages/Overview';
import Scanner from './pages/scanner';
import Encyclopedia from './pages/Encyclopedia';
import Performance from './pages/Performance';
import LiveLogs from './pages/LiveLogs';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type PageType =
  | 'overview'
  | 'scanner'
  | 'threats'
  | 'ai_stats'
  | 'logs';

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { user } = useData();
  const [currentPage, setCurrentPage] = useState<PageType>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setSidebarCollapsed(false);
      } else {
        setSidebarCollapsed(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [currentPage]);

  useEffect(() => {
    if (dashboardRef.current) {
      gsap.fromTo(
        dashboardRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  const handleLogout = useCallback(() => {
    gsap.to(dashboardRef.current, {
      opacity: 0,
      scale: 0.98,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: onLogout,
    });
  }, [onLogout]);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview />;
      case 'scanner':
        return <Scanner />;
      case 'threats':
        return <Encyclopedia />;
      case 'ai_stats':
        return <Performance />;
      case 'logs':
        return <LiveLogs />;
      default:
        return <Overview />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'overview': return 'Threat Overview';
      case 'scanner': return 'AI Log Scanner';
      case 'threats': return 'Vulnerability Encyclopedia';
      case 'ai_stats': return 'Model Performance';
      case 'logs': return 'Logs History';
      default: return 'Overview';
    }
  };

  return (
    <div ref={dashboardRef} className="min-h-screen bg-[#050505] flex">
      <Sidebar
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page as PageType)}
        isCollapsed={sidebarCollapsed}
        isMobileOpen={mobileSidebarOpen}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden w-full">
        <header className="h-14 sm:h-16 bg-[#111318]/90 backdrop-blur-md border-b border-white/[0.08] flex items-center justify-between px-3 sm:px-4 lg:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white/[0.05] text-[#a6acb8] hover:text-[#f4f6fb]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-semibold text-[#f4f6fb] truncate">{getPageTitle()}</h1>
              <p className="text-[10px] sm:text-xs text-[#00d4c3] font-bold uppercase tracking-wider hidden sm:block">AI SIEM Active</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00d4c3]/10 border border-[#00d4c3]/20">
              <div className="w-2 h-2 rounded-full bg-[#00d4c3] animate-pulse" />
              <span className="text-[10px] font-bold text-[#00d4c3] uppercase tracking-tighter">Llama 3 Security Engine</span>
            </div>

            <div className="flex items-center gap-2 pl-2 sm:pl-3 border-l border-white/[0.08]">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d4c3] to-[#00a896] flex items-center justify-center ring-2 ring-[#00d4c3]/20">
                <span className="text-sm font-bold text-[#050505]">{user?.name.charAt(0)}</span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-[#f4f6fb] leading-none">{user?.name}</p>
                <p className="text-[10px] text-[#00d4c3] font-mono mt-1">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main ref={contentRef} className="flex-1 overflow-auto p-3 sm:p-4 lg:p-6">
          {renderPage()}
        </main>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <DataProvider>
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </DataProvider>
  );
}

export default App;