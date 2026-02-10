import { Avatar } from "../ui/Avatar";
import avatarImg from "../../assets/avatar.png";
import { useUIStore } from "../../stores/uiStore";
import { Menu } from "lucide-react";

interface HeaderProps {
  title?: string;
  breadcrumbs?: { label: string; active?: boolean }[];
}

export function Header({ breadcrumbs }: HeaderProps) {
  const { toggleSidebar } = useUIStore();
  const defaultBreadcrumbs = [
    { label: "Workspace" },
    { label: "AI Research Assistant", active: true }
  ];

  const displayBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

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
          <Avatar src={avatarImg} fallback="AR" size="sm" className="ml-2 border-zinc-800" />
        </div>
      </div>
    </header>
  );
}
