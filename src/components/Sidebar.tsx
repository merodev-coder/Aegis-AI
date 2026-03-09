import { useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Bell,
  AlertTriangle,
  Monitor,
  BarChart3,
  Settings,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Activity,
  History,
  FileSearch,
  Cpu
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { getNavItemsForRole } from '@/config/navigation';
import gsap from 'gsap';
import type { NavItem, User } from '@/types';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onLogout: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  overview: LayoutDashboard,
  scanner: FileSearch,
  logs: History,
  alerts: Bell,
  threats: AlertTriangle,
  ai_stats: BarChart3,
  settings: Settings,
  dashboard: Activity,
  Search: FileSearch
};

interface NavContentProps {
  isMobile?: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  logoRef?: React.RefObject<HTMLDivElement | null>;
  itemsRef?: React.RefObject<HTMLDivElement | null>;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  user: User | null;
  navItems: NavItem[];
}

const NavContent = ({
  isMobile = false,
  isCollapsed,
  onToggleCollapse,
  onCloseMobile,
  logoRef,
  itemsRef,
  currentPage,
  onNavigate,
  onLogout,
  user,
  navItems
}: NavContentProps) => (
  <>
    <div
      ref={isMobile ? null : logoRef}
      className={`flex items-center justify-between border-b border-white/[0.04] ${
        isMobile ? 'h-16 px-4' : isCollapsed ? 'h-16 px-3' : 'h-20 px-5'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`rounded-xl bg-gradient-to-br from-[#00d4c3] to-[#00a896] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#00d4c3]/20 ${
          isMobile || !isCollapsed ? 'w-11 h-11' : 'w-10 h-10'
        }`}>
          <Shield className={`text-[#050505] ${isMobile || !isCollapsed ? 'w-6 h-6' : 'w-5 h-5'}`} />
        </div>
        {(isMobile || !isCollapsed) && (
          <div className="overflow-hidden">
            <h1 className="text-sm font-bold text-[#f4f6fb] tracking-tight">AI SIEM</h1>
            <p className="text-[10px] text-[#00d4c3] font-bold uppercase tracking-widest opacity-80">Core System</p>
          </div>
        )}
      </div>
      {isMobile && (
        <button
          onClick={onCloseMobile}
          className="p-2 rounded-lg text-[#6b7280] hover:text-[#f4f6fb] hover:bg-white/[0.05] transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      )}
      {!isMobile && (
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#f4f6fb] hover:bg-white/[0.05] transition-all hidden xl:block"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      )}
    </div>

    <div ref={itemsRef} className={`flex-1 overflow-y-auto ${isMobile ? 'py-4 px-3' : isCollapsed ? 'py-4 px-2' : 'py-6 px-3'}`}>
      <nav className="space-y-1.5">
        {navItems.map((item) => {
          const Icon = iconMap[item.id] || iconMap[item.icon] || Monitor;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                nav-item w-full flex items-center rounded-xl
                transition-all duration-300 group relative overflow-hidden
                ${isMobile || !isCollapsed ? 'gap-3.5 px-4 py-3.5' : 'justify-center px-2 py-3'}
                ${isActive
                  ? 'bg-gradient-to-r from-[#00d4c3]/15 to-transparent text-[#00d4c3] border border-[#00d4c3]/20 shadow-[inset_0_0_12px_rgba(0,212,195,0.05)]'
                  : 'text-[#6b7280] hover:bg-white/[0.03] hover:text-[#f4f6fb] border border-transparent'
                }
              `}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#00d4c3] rounded-r-full shadow-[0_0_8px_#00d4c3]" />
              )}
              <Icon className={`flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                isActive ? 'text-[#00d4c3]' : ''
              } w-5 h-5`} />
              {(isMobile || !isCollapsed) && (
                <span className="text-sm font-medium tracking-wide">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>

    <div className={`border-t border-white/[0.04] ${isMobile ? 'p-4' : isCollapsed ? 'p-3' : 'p-4'}`}>
      {user && (isMobile || !isCollapsed) && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
          <div className="flex items-center gap-2 mb-1">
            <Cpu size={10} className="text-[#00d4c3]" />
            <p className="text-[10px] text-[#6b7280] uppercase tracking-wider font-bold">Llama 3 Active</p>
          </div>
          <p className="text-sm font-semibold text-[#f4f6fb] truncate">{user.name}</p>
          <p className="text-[10px] text-[#00d4c3] font-mono mt-0.5">{user.role}</p>
        </div>
      )}

      <button
        onClick={onLogout}
        className={`
          w-full flex items-center rounded-xl
          text-[#6b7280] hover:bg-red-500/10 hover:text-red-500
          transition-all duration-300 border border-transparent group
          ${isMobile || !isCollapsed ? 'gap-3.5 px-4 py-3.5' : 'justify-center px-2 py-3'}
        `}
      >
        <LogOut className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 w-5 h-5" />
        {(isMobile || !isCollapsed) && <span className="text-sm font-medium">End Session</span>}
      </button>
    </div>
  </>
);

export default function Sidebar({
  currentPage,
  onNavigate,
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onLogout,
}: SidebarProps) {
  const { user } = useData();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const mobileSidebarRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  const navItems = user ? getNavItemsForRole(user.role) : [];

  useEffect(() => {
    if (itemsRef.current && !isCollapsed) {
      const items = itemsRef.current.querySelectorAll('.nav-item');
      gsap.fromTo(
        items,
        { opacity: 0, x: -15 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out' }
      );
    }
  }, [isCollapsed, currentPage]);

  useEffect(() => {
    if (mobileSidebarRef.current && isMobileOpen) {
      gsap.fromTo(
        mobileSidebarRef.current,
        { x: '-100%' },
        { x: 0, duration: 0.3, ease: 'power3.out' }
      );
    }
  }, [isMobileOpen]);

  useEffect(() => {
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  }, []);

  const handleLogout = () => {
    if (window.innerWidth < 1024) {
      gsap.to(mobileSidebarRef.current, {
        x: '-100%',
        duration: 0.3,
        ease: 'power3.in',
        onComplete: onLogout,
      });
    } else {
      gsap.to(sidebarRef.current, {
        opacity: 0,
        x: -100,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: onLogout,
      });
    }
  };

  const handleNavigate = (page: string) => {
    onNavigate(page);
    onCloseMobile();
  };

  const handleCloseMobile = () => {
    if (mobileSidebarRef.current) {
      gsap.to(mobileSidebarRef.current, {
        x: '-100%',
        duration: 0.3,
        ease: 'power3.in',
        onComplete: onCloseMobile,
      });
    } else {
      onCloseMobile();
    }
  };

  return (
    <>
      <button
        onClick={() => {
          gsap.fromTo(
            mobileSidebarRef.current,
            { x: '-100%' },
            { x: 0, duration: 0.3, ease: 'power3.out' }
          );
        }}
        className="lg:hidden fixed top-3 left-3 z-40 p-2.5 rounded-xl bg-[#111318] border border-white/[0.12] text-[#f4f6fb] shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={handleCloseMobile}
        />
      )}

      <div
        ref={mobileSidebarRef}
        className="lg:hidden fixed inset-y-0 left-0 z-50 w-[280px] bg-gradient-to-b from-[#111318] to-[#0d0f12] border-r border-white/[0.08] flex flex-col transform -translate-x-full"
      >
        <NavContent
          isMobile
          isCollapsed={isCollapsed}
          onToggleCollapse={onToggleCollapse}
          onCloseMobile={handleCloseMobile}
          logoRef={logoRef}
          itemsRef={itemsRef}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          user={user}
          navItems={navItems}
        />
      </div>

      <div
        ref={sidebarRef}
        className={`hidden lg:flex flex-col bg-gradient-to-b from-[#111318] to-[#0d0f12] border-r border-white/[0.08] transition-all duration-500 h-screen sticky top-0 ${
          isCollapsed ? 'w-20' : 'w-64 xl:w-72'
        }`}
      >
        <NavContent
          isCollapsed={isCollapsed}
          onToggleCollapse={onToggleCollapse}
          onCloseMobile={handleCloseMobile}
          logoRef={logoRef}
          itemsRef={itemsRef}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          user={user}
          navItems={navItems}
        />
      </div>
    </>
  );
}