import { Avatar } from "../ui/Avatar";
import avatarImg from "../../assets/avatar.png";
import { useUIStore } from "../../stores/uiStore";
import { Menu, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface HeaderProps {
  title?: string;
  breadcrumbs?: { label: string; active?: boolean }[];
}

export function Header({ breadcrumbs }: HeaderProps) {
  const { toggleSidebar } = useUIStore();
  const [showLogout, setShowLogout] = useState(false);
  const defaultBreadcrumbs = [
    { label: "Workspace" },
    { label: "AI Research Assistant", active: true }
  ];

  const displayBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

  const handleLogout = async () => {
    try {
      const res = await fetch('/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      if (res.ok) {
        window.location.href = '/login';
      }
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const logoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (logoutRef.current && !logoutRef.current.contains(e.target as Node)) {
        setShowLogout(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-zinc-800 backdrop-blur-md bg-black/70 sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        {/* Mobile Hamburger */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-1 text-zinc-500 hover:text-zinc-100 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
          {displayBreadcrumbs.map((bc, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={bc.active ? "text-zinc-100" : ""}>{bc.label}</span>
              {i < displayBreadcrumbs.length - 1 && <span className="text-zinc-800">/</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded px-2 py-0.5 mr-4">
            <span className="text-[10px] text-zinc-500 font-mono tracking-tighter uppercase font-bold">CMD+/</span>
            <span className="text-[9px] text-zinc-700 font-mono">Shortcuts</span>
          </div>
          <button className="p-1.5 text-zinc-500 hover:text-white rounded-md hover:bg-zinc-900 transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-1.5 text-zinc-500 hover:text-white rounded-md hover:bg-zinc-900 transition-colors">
            <span className="material-symbols-outlined">help</span>
          </button>
          <div className="relative" ref={logoutRef}>
            <button 
              onClick={() => {
                console.log('Avatar clicked, showLogout:', !showLogout)
                setShowLogout(!showLogout)
              }}
              className="ml-2 flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-zinc-800/50 transition-colors"
              title="Click for menu"
            >
              <Avatar src={avatarImg} fallback="AR" size="sm" className="border-zinc-700 hover:ring-2 hover:ring-zinc-600 transition-all cursor-pointer" />
              <span className="material-symbols-outlined !text-[16px] text-zinc-500">expand_more</span>
            </button>
            
            {showLogout && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-50 overflow-hidden">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-left text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
