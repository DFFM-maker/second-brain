import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { SettingsModal } from "../modals/SettingsModal";
import { useUIStore } from "../../stores/uiStore";
import { Menu, Settings } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import avatarImg from "../../assets/avatar.png";

export function MainLayout() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { sidebarOpen, toggleSidebar, closeSidebar } = useUIStore();
  const [, setUser] = useState<{ displayName: string; photo: string } | null>(null);
  const location = useLocation();

  useEffect(() => {
    fetch("/api/me")
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error(err));
  }, []);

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
        <header className="h-16 flex items-center justify-between px-8 border-b border-zinc-900 bg-black">
          <div className="flex items-center gap-4">
             <button onClick={toggleSidebar} className="md:hidden text-zinc-500 hover:text-white">
               <Menu className="w-5 h-5" />
             </button>
             <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-zinc-500 !text-[20px]">chat_bubble</span>
               <h1 className="text-[14px] font-medium text-zinc-100">{getPageTitle()}</h1>
             </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2">
               <Avatar src={avatarImg} fallback="AR" size="sm" className="border-zinc-800" />
               <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                 <span className="text-[10px] text-primary font-bold">+1</span>
               </div>
             </div>
             <button 
               onClick={() => setIsSettingsOpen(true)}
               className="text-zinc-500 hover:text-white transition-colors"
             >
               <Settings className="w-5 h-5" />
             </button>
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
