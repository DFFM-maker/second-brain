import { cn } from '../../lib/utils'

interface RAGToggleProps {
  enabled: boolean
  onChange: (enabled: boolean) => void
}

export function RAGToggle({ enabled, onChange }: RAGToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-xs font-bold uppercase tracking-wider",
        enabled
          ? "bg-primary/10 border-primary/30 text-primary"
          : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:bg-zinc-800"
      )}
    >
      <span className="material-symbols-outlined !text-[18px]">
        {enabled ? 'database' : 'chat_bubble'}
      </span>
      <span>{enabled ? 'BRAIN ON' : 'CHAT ONLY'}</span>
    </button>
  )
}
