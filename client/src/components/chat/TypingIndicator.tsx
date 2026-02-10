export function TypingIndicator() {
  return (
    <div className="flex flex-col gap-3 max-w-5xl mx-auto px-6 py-4 items-start">
      {/* Header */}
      <div className="flex items-center gap-2 px-1">
        <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
          <span className="material-symbols-outlined !text-[16px] text-black">grid_view</span>
        </div>
        <span className="text-sm font-bold text-zinc-100">Assistant</span>
      </div>

      <div className="flex gap-1.5 items-center px-6 py-3 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl">
        <div 
          className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" 
          style={{ animationDelay: '0ms', animationDuration: '1s' }} 
        />
        <div 
          className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" 
          style={{ animationDelay: '150ms', animationDuration: '1s' }} 
        />
        <div 
          className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" 
          style={{ animationDelay: '300ms', animationDuration: '1s' }} 
        />
      </div>
    </div>
  )
}
