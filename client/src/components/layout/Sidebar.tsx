import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { useChatStore } from "../../stores/chatStore";
import { SidebarSkeleton } from "../ui/SidebarSkeleton";
import logoImg from "../../assets/logo_dark.png";
import { Plus, Archive } from "lucide-react";

interface SidebarProps {
  onOpenSettings: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [, setRecents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { clearMessages } = useChatStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/documents")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRecents(data.slice(0, 5).map(doc => ({
            name: doc.filename,
            icon: "description"
          })));
        }
      })
      .catch((err) => console.error("Error fetching documents:", err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleNewChat = () => {
    clearMessages();
    navigate("/");
  };

  if (isLoading) {
    return (
      <>
        {isOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={onClose}
          />
        )}
        <aside className={cn(
          "flex flex-col h-full bg-black border-r border-zinc-900 shrink-0",
          "fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 md:translate-x-0 md:static md:h-full",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <SidebarSkeleton />
        </aside>
      </>
    );
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "flex flex-col h-full bg-black border-r border-zinc-900 shrink-0",
        "fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 md:translate-x-0 md:static md:h-full",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-6">
          {/* App Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
              <img src={logoImg} alt="Logo" className="w-5 h-5 object-contain opacity-50" />
            </div>
            <h1 className="text-[18px] font-bold text-zinc-100 tracking-tight">Defra Maker</h1>
          </div>

          {/* Recents Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Recents</span>
              <button className="text-zinc-600 hover:text-white transition-colors">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3">
               <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center">
                  <span className="material-symbols-outlined text-zinc-800 !text-[20px]">hub</span>
               </div>
               <p className="text-[11px] text-zinc-700 font-medium">No active threads</p>
            </div>
          </div>

          {/* History Section */}
          <div className="flex-1 overflow-y-auto mb-8">
            <div className="flex items-center justify-between mb-4 px-2">
              <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">History</span>
            </div>
            
            <div className="flex flex-col items-center justify-center py-12 text-center gap-3">
               <Archive className="w-8 h-8 text-zinc-900" />
               <p className="text-[11px] text-zinc-800 font-medium italic">Archive is currently empty</p>
            </div>
          </div>

          {/* Navigation Items (Moved to list) */}
          <div className="flex flex-col gap-1 mb-8">
             <Button 
               variant="ghost" 
               className="w-full justify-start gap-3 text-zinc-400 hover:text-white hover:bg-zinc-900/50 rounded-xl"
               onClick={handleNewChat}
             >
               <Plus className="w-4 h-4" />
               <span>New Chat</span>
             </Button>
          </div>

          {/* Bottom Context Box */}
          <div className="mt-auto pt-6 border-t border-zinc-900">
             <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-4 flex items-center gap-4 group cursor-pointer hover:bg-zinc-900/60 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                   <span className="material-symbols-outlined text-zinc-500 !text-[18px]">database</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-[13px] font-bold text-zinc-100">Workspace V2</span>
                   <span className="text-[10px] text-zinc-500 font-medium">Connected to RAG</span>
                </div>
             </div>
          </div>
        </div>
      </aside>
    </>
  );
}
