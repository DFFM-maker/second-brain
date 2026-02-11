import { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { SettingsModal } from "../modals/SettingsModal";
import { useUIStore } from "../../stores/uiStore";
import { useSidebarSwipe } from "../../hooks/useMobileOptimizations";
import { Menu, LogOut } from "lucide-react";
import { Avatar } from "../ui/Avatar";

export function MainLayout() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { sidebarOpen, toggleSidebar, closeSidebar } = useUIStore();
  
  // Enable swipe gestures for sidebar on mobile
  useSidebarSwipe(toggleSidebar, closeSidebar, sidebarOpen);
  const [user, setUser] = useState<{ 
    displayName: string; 
    photo: string; 
    email: string;
    name: string;
  } | null>(null);
  const location = useLocation();
  const [showLogout, setShowLogout] = useState(false);
  const logoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/me", { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        console.log('[MainLayout] User data:', data);
        setUser({
          displayName: data.name || data.email?.split('@')[0] || 'User',
          photo: data.photo || '',
          email: data.email || '',
          name: data.name || ''
        });
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (logoutRef.current && !logoutRef.current.contains(e.target as Node)) {
        setShowLogout(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/auth/logout', { method: 'POST', credentials: 'include' });
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case "/": return "Analysis: Monorepo Transition";
      case "/library": return "Knowledge Base";
      case "/neural-map": return "Neural Map";
      case "/api-management": return "API Settings";
      default: return "Second Brain";
    }
  };

  return (
    <div className="flex h-screen w-full bg-black text-zinc-100 font-sans selection:bg-primary/30">
      <Sidebar
        onOpenSettings={() => setIsSettingsOpen(true)}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="flex flex-col flex-1 min-w-0 relative">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-zinc-900 bg-black relative">
          <div className="flex items-center gap-4">
             <button onClick={toggleSidebar} className="md:hidden text-zinc-500 hover:text-white">
               <Menu className="w-5 h-5" />
             </button>
             <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-zinc-500 !text-[20px]">chat_bubble</span>
               <h1 className="text-[14px] font-medium text-zinc-100">{getPageTitle()}</h1>
             </div>
          </div>

           <div className="flex items-center gap-4 relative z-50" ref={logoutRef}>
             <button 
               onClick={() => setShowLogout(!showLogout)}
               className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-zinc-800/50 transition-colors cursor-pointer"
             >
               {user?.photo ? (
                 <img 
                   src={user.photo} 
                   alt={user.name || user.email || 'User'} 
                   className="w-7 h-7 rounded-full object-cover border border-zinc-700" 
                 />
               ) : (
                 <Avatar fallback={user?.name?.[0]?.toUpperCase() || 'U'} size="sm" className="border-zinc-700" />
               )}
               <span className="material-symbols-outlined !text-[16px] text-zinc-500 cursor-pointer">expand_more</span>
             </button>
             
             {showLogout && (
               <div className="absolute right-0 top-full mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-[100] overflow-hidden">
                 {user && (
                   <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-3">
                      {user.photo ? (
                        <img 
                          src={user.photo} 
                          alt={user.name || 'User'} 
                          className="w-10 h-10 rounded-full object-cover" 
                        />
                     ) : (
                       <Avatar fallback={user.name?.[0]?.toUpperCase() || 'U'} size="md" />
                     )}
                     <div className="flex flex-col">
                       <span className="text-sm font-medium text-zinc-200">{user.name || user.email?.split('@')[0]}</span>
                       <span className="text-xs text-zinc-500">{user.email}</span>
                     </div>
                   </div>
                 )}
                 <button
                   onClick={handleLogout}
                   className="w-full px-4 py-2.5 text-left text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                 >
                   <LogOut className="w-4 h-4" />
                   Logout
                 </button>
               </div>
             )}
           </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden relative">
          <Outlet />
        </main>
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div >
  );
}
