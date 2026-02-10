export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-6 py-4 max-w-4xl">
      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0">
        <span className="material-symbols-outlined text-zinc-400 text-sm">smart_toy</span>
      </div>
      <div className="flex flex-col gap-2 mt-1">
        <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
          Assistant
        </span>
        <div className="flex gap-1.5 items-center">
          <div
            className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce"
            style={{ animationDelay: '0ms', animationDuration: '1s' }}
          />
          <div
            className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce"
            style={{ animationDelay: '150ms', animationDuration: '1s' }}
          />
          <div
            className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce"
            style={{ animationDelay: '300ms', animationDuration: '1s' }}
          />
        </div>
      </div>
    </div>
  )
}
