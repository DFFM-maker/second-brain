import { cn } from '../../lib/utils'

interface RAGToggleProps {
  enabled: boolean
  onChange: (enabled: boolean) => void
}

export function RAGToggle({ enabled, onChange }: RAGToggleProps) {
  return (
    <div className="flex bg-zinc-950 border border-zinc-800 rounded-lg p-1">
      <button
        onClick={() => onChange(true)}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-md transition-all text-[11px] font-bold uppercase tracking-wider",
          enabled
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-zinc-500 hover:text-zinc-300"
        )}
      >
        <span className="material-symbols-outlined !text-[14px]">bolt</span>
        Brain On
      </button>
      <button
        onClick={() => onChange(false)}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-md transition-all text-[11px] font-bold uppercase tracking-wider",
          !enabled
            ? "bg-zinc-800 text-white"
            : "text-zinc-500 hover:text-zinc-300"
        )}
      >
        Chat Only
      </button>
    </div>
  )
}
