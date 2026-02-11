import { Copy, RotateCw, Pencil, Share2, Check } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { Message } from '../../types/chat'

interface MessageActionsProps {
  message: Message
  onRegenerate?: () => void
  onEdit?: () => void
}

export function MessageActions({ message, onRegenerate, onEdit }: MessageActionsProps) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      toast.success('Copied to clipboard', {
        duration: 2000,
        position: 'bottom-center',
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy', {
        duration: 2000,
        position: 'bottom-center',
      })
    }
  }

  const shareMessage = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Second Brain Message',
          text: message.content,
        })
      } else {
        await navigator.clipboard.writeText(message.content)
        toast.success('Copied to clipboard (sharing not supported)', {
          duration: 2000,
          position: 'bottom-center',
        })
      }
    } catch (err) {
      // User cancelled share dialog
    }
  }

  return (
    <div className="absolute -bottom-3 right-0 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-zinc-800/90 backdrop-blur-sm rounded-lg border border-zinc-700/50 shadow-lg px-1 py-0.5 z-10">
      {/* Copy - Available for all messages */}
      <button
        onClick={copyToClipboard}
        className="p-1.5 hover:bg-zinc-700 rounded-md transition-colors"
        title="Copy message"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-green-500" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-zinc-400" />
        )}
      </button>

      {/* Regenerate - Only for AI messages */}
      {!isUser && onRegenerate && (
        <button
          onClick={onRegenerate}
          className="p-1.5 hover:bg-zinc-700 rounded-md transition-colors"
          title="Regenerate response"
        >
          <RotateCw className="w-3.5 h-3.5 text-zinc-400" />
        </button>
      )}

      {/* Edit - Only for user messages */}
      {isUser && onEdit && (
        <button
          onClick={onEdit}
          className="p-1.5 hover:bg-zinc-700 rounded-md transition-colors"
          title="Edit message"
        >
          <Pencil className="w-3.5 h-3.5 text-zinc-400" />
        </button>
      )}

      {/* Share - Available for all messages */}
      <button
        onClick={shareMessage}
        className="p-1.5 hover:bg-zinc-700 rounded-md transition-colors"
        title="Share message"
      >
        <Share2 className="w-3.5 h-3.5 text-zinc-400" />
      </button>
    </div>
  )
}
