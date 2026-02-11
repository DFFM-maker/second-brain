import { Share2, FileText } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { toast } from 'sonner'
import type { Message } from '../../types/chat'

interface ChatExporterProps {
  messages: Message[]
}

export function ChatExporter({ messages }: ChatExporterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const formatChatAsText = () => {
    const date = new Date().toLocaleDateString()
    let text = `# Second Brain Conversation\n`
    text += `# Date: ${date}\n\n`
    
    messages.forEach((msg) => {
      const role = msg.role === 'user' ? 'You' : 'Assistant'
      const timestamp = new Date(msg.timestamp).toLocaleTimeString()
      text += `## ${role} (${timestamp})\n\n`
      text += `${msg.content}\n\n`
      
      if (msg.sources && msg.sources.length > 0) {
        text += `**Sources:** ${msg.sources.join(', ')}\n\n`
      }
      
      text += `---\n\n`
    })
    
    return text
  }

  const formatChatAsMarkdown = () => {
    const date = new Date().toLocaleDateString()
    let md = `# Second Brain Conversation\n\n`
    md += `**Date:** ${date}\n\n`
    md += `---\n\n`
    
    messages.forEach((msg) => {
      const role = msg.role === 'user' ? '👤 You' : '🤖 Assistant'
      const timestamp = new Date(msg.timestamp).toLocaleTimeString()
      
      md += `### ${role} \`${timestamp}\`\n\n`
      md += `${msg.content}\n\n`
      
      if (msg.sources && msg.sources.length > 0) {
        md += `> **Sources:** ${msg.sources.join(', ')}\n\n`
      }
      
      md += `---\n\n`
    })
    
    return md
  }

  const downloadChat = (format: 'txt' | 'md' | 'json') => {
    let content: string
    let filename: string
    let mimeType: string

    const timestamp = new Date().toISOString().split('T')[0]

    switch (format) {
      case 'txt':
        content = formatChatAsText()
        filename = `second-brain-chat-${timestamp}.txt`
        mimeType = 'text/plain'
        break
      case 'md':
        content = formatChatAsMarkdown()
        filename = `second-brain-chat-${timestamp}.md`
        mimeType = 'text/markdown'
        break
      case 'json':
        content = JSON.stringify(messages, null, 2)
        filename = `second-brain-chat-${timestamp}.json`
        mimeType = 'application/json'
        break
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast.success(`Chat exported as ${format.toUpperCase()}`, {
      duration: 2000,
      position: 'bottom-center',
    })
    
    setIsOpen(false)
  }

  const shareChat = async () => {
    const text = formatChatAsText()
    
    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ text })) {
        await navigator.share({
          title: 'Second Brain Conversation',
          text: text.slice(0, 50000), // Limit for share API
        })
      } else {
        await navigator.clipboard.writeText(text.slice(0, 10000))
        toast.success('Chat copied to clipboard (first 10k chars)', {
          duration: 3000,
          position: 'bottom-center',
        })
      }
    } catch (err) {
      // User cancelled
    }
    
    setIsOpen(false)
  }

  if (messages.length <= 1) return null // Don't show if only welcome message

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors rounded-lg hover:bg-zinc-900"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Export</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 space-y-1">
            <button
              onClick={() => downloadChat('md')}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors text-left"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              Export as Markdown
            </button>
            
            <button
              onClick={() => downloadChat('txt')}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors text-left"
            >
              <FileText className="w-4 h-4 text-zinc-400" />
              Export as Text
            </button>
            
            <button
              onClick={() => downloadChat('json')}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors text-left"
            >
              <FileText className="w-4 h-4 text-yellow-400" />
              Export as JSON
            </button>
            
            <div className="border-t border-zinc-800 my-1"></div>
            
            <button
              onClick={shareChat}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors text-left"
            >
              <Share2 className="w-4 h-4 text-green-400" />
              Share Conversation
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
