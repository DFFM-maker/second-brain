import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Avatar } from "../ui/Avatar";
import { useChatStore } from "../../stores/chatStore";
import avatarImg from "../../assets/avatar.png";
import logoImg from "../../assets/logo_dark.png";

interface SidebarProps {
  onOpenSettings: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ onOpenSettings, isOpen, onClose }: SidebarProps) {
  const [recents, setRecents] = useState<any[]>([]);
  const [chats, setChats] = useState<any[]>([]);
  const { clearMessages } = useChatStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch Documents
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
      .catch((err) => console.error("Error fetching documents:", err));

    // Fetch Chats
    fetch("/api/chats")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setChats(data.map(chat => ({
            id: chat.id,
            name: chat.title || "New Chat",
            icon: "chat_bubble_outline"
          })));
        }
      })
      .catch(err => console.error("Error fetching chats:", err));
  }, []);

  const handleNewChat = () => {
    clearMessages();
    navigate("/");
  };

  const navItems = [
    { to: "/", label: "Chat", icon: "chat_bubble" },
    { to: "/library", label: "Library", icon: "library_books" },
    { to: "/neural-map", label: "Neural Map", icon: "account_tree" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "flex flex-col h-full bg-zinc-50 dark:bg-black border-r border-zinc-200 dark:border-zinc-800 shrink-0",
        "fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 md:translate-x-0 md:static md:h-full",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 flex flex-col h-full">
          {/* App Header */}
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center overflow-hidden">
              <img src={logoImg} alt="Logo" className="size-full object-cover" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-sm font-semibold leading-none text-white">Second Brain</h1>
              <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider font-bold">Personal Space</p>
            </div>
            <button className="ml-auto text-zinc-500 hover:text-white transition-colors">
              <span className="material-symbols-outlined !text-[18px]">unfold_more</span>
            </button>
          </div>

          {/* New Chat Button */}
          <div className="px-2 mb-6">
            <Button variant="outline" className="w-full justify-start gap-2 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary hover:border-primary/50" onClick={handleNewChat}>
              <span className="material-symbols-outlined">add</span>
              <span>New Chat</span>
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-1 px-2 mb-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-white border border-primary/20"
                      : "text-zinc-500 hover:text-white hover:bg-zinc-900"
                  )
                }
              >
                <span className="material-symbols-outlined !text-[20px]">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}

            <NavLink
              to="/api-management"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-white border border-primary/20"
                    : "text-zinc-500 hover:text-white hover:bg-zinc-900"
                )
              }
            >
              <span className="material-symbols-outlined !text-[20px]">key</span>
              <span>API Management</span>
            </NavLink>
          </nav>

          {/* Recents */}
          <div className="flex flex-col gap-1 px-2 mb-6">
            <p className="px-3 text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2">
              Recents
            </p>
            {recents.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <span className="material-symbols-outlined text-zinc-700 !text-4xl mb-2 block">description</span>
                <p className="text-xs text-zinc-600 mb-1">No recent documents</p>
                <p className="text-xs text-zinc-700">Upload files to get started</p>
              </div>
            ) : (
              recents.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all hover:bg-zinc-900 text-zinc-500 hover:text-white"
                >
                  <span className="material-symbols-outlined !text-[20px]">{item.icon}</span>
                  <p className="text-sm font-medium truncate flex-1">{item.name}</p>
                </div>
              ))
            )}
          </div>

          {/* History */}
          <div className="flex flex-col gap-1 px-2 flex-1 overflow-y-auto">
            <p className="px-3 text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2">
              History
            </p>
            {chats.length === 0 ? (
              <div className="px-3 py-8 text-center">
                <span className="material-symbols-outlined text-zinc-700 !text-4xl mb-2 block">chat_bubble</span>
                <p className="text-xs text-zinc-600 mb-1">No chat history</p>
                <p className="text-xs text-zinc-700">Start chatting to see history</p>
              </div>
            ) : (
              chats.map((chat) => (
                <div
                  key={chat.id}
                  className="flex items-center gap-3 px-3 py-1.5 text-zinc-500 hover:text-white cursor-pointer text-sm transition-colors group"
                >
                  <span className="material-symbols-outlined !text-[18px] group-hover:text-primary transition-colors">
                    {chat.icon}
                  </span>
                  <span className="truncate">{chat.name}</span>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-4 border-t border-zinc-800 flex flex-col gap-2">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const formData = new FormData();
                  formData.append("file", file);
                  try {
                    const res = await fetch("/api/ingest", {
                      method: "POST",
                      body: formData,
                    });
                    if (res.ok) {
                      alert("Document indexed successfully!");
                      // Refresh documents
                      fetch("/api/documents")
                        .then((res) => res.json())
                        .then((data) => {
                          if (Array.isArray(data)) {
                            setRecents(data.slice(0, 5).map(doc => ({
                              name: doc.filename,
                              icon: "description"
                            })));
                          }
                        });
                    } else {
                      alert("Failed to index document.");
                    }
                  } catch (err) {
                    console.error(err);
                    alert("Error uploading file.");
                  }
                }
              }}
            />
            <Button
              className="w-full justify-center gap-2 py-2.5 shadow-lg shadow-primary/20"
              onClick={() => document.getElementById("file-upload")?.click()}
            >
              <span className="material-symbols-outlined !text-[18px]">add</span>
              <span>New Note</span>
            </Button>

            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-900 transition-colors group cursor-pointer" onClick={onOpenSettings}>
              <div className="flex items-center gap-2">
                <Avatar fallback="AR" src={avatarImg} size="sm" className="border-zinc-700" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">Settings</span>
              </div>
              <span className="material-symbols-outlined text-zinc-500 !text-[18px]">keyboard_command_key</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
