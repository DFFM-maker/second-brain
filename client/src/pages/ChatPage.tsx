import { useState, useEffect } from 'react'
import { useChatStore } from '../stores/chatStore'
import { ChatMessage } from '../components/chat/ChatMessage'
import { ChatInput } from '../components/chat/ChatInput'
import { ModelSelector } from '../components/chat/ModelSelector'
import { RAGToggle } from '../components/chat/RAGToggle'
import { TypingIndicator } from '../components/chat/TypingIndicator'
import { useScrollAnchor } from '../hooks/useScrollAnchor'
import { ChevronDown } from 'lucide-react'

export function ChatPage() {
  const { messages, isTyping, sendMessage, regenerateMessage } = useChatStore()
  const [selectedModel, setSelectedModel] = useState('llama3:8b')
  const [useRag, setUseRag] = useState(true)

  const { messagesRef, scrollRef, showScrollButton, scrollToBottom, autoScroll } = useScrollAnchor()

  useEffect(() => {
    autoScroll()
  }, [messages, isTyping])

  const handleSend = async (content: string, files?: File[]) => {
    await sendMessage({
      content,
      files,
      model: selectedModel,
      useRag
    })
  }

  const handleRegenerate = async (id: string) => {
    await regenerateMessage(id, selectedModel, useRag)
  }

  return (
    <div className="flex flex-col h-full relative">
      {/* Top Bar */}
      <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <ModelSelector value={selectedModel} onChange={setSelectedModel} />
          <RAGToggle enabled={useRag} onChange={setUseRag} />
        </div>
      </div>

      {/* Messages Area - Scrollable */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="py-8">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onRegenerate={handleRegenerate}
            />
          ))}

          {isTyping && <TypingIndicator />}

          <div ref={messagesRef} />
        </div>
      </div>

      {/* Scroll to Bottom Button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-32 right-8 p-3 bg-primary rounded-full shadow-lg z-10 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronDown className="w-5 h-5 text-white" />
        </button>
      )}

      {/* Input Area - FIXED BOTTOM */}
      <div className="border-t border-zinc-800 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-zinc-950 to-transparent flex-shrink-0">
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
