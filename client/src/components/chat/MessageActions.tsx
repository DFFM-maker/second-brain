import { Copy, RotateCw, Check } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { Message } from '../../types/chat'

interface MessageActionsProps {
  message: Message
  onRegenerate?: () => void
}

export function MessageActions({ message, onRegenerate }: MessageActionsProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute top-0 right-0 -translate-y-1/2 bg-zinc-900 border border-zinc-800 rounded-lg p-1 shadow-xl">
      <button
        onClick={copyToClipboard}
        className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 hover:text-zinc-100 transition-colors"
        title="Copy message"
      >
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
      </button>

      {message.role === 'assistant' && onRegenerate && (
        <button
          onClick={onRegenerate}
          className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 hover:text-zinc-100 transition-colors"
          title="Regenerate response"
        >
          <RotateCw className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
