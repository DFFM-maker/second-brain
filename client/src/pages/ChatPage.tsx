import { useState, useEffect } from 'react'
import { useChatStore } from '../stores/chatStore'
import { ChatMessage } from '../components/chat/ChatMessage'
import { ChatInput } from '../components/chat/ChatInput'
import { TypingIndicator } from '../components/chat/TypingIndicator'
import { ChatExporter } from '../components/chat/ChatExporter'
import { useScrollAnchor } from '../hooks/useScrollAnchor'
import { ChevronDown } from 'lucide-react'

export function ChatPage() {
  const { messages, isTyping, streamingContent, sendMessage, regenerateMessage } = useChatStore()
  const [selectedModel, setSelectedModel] = useState('llama3:8b-instruct')
  const [useRag, setUseRag] = useState(true)
  
  const { messagesRef, scrollRef, showScrollButton, scrollToBottom, autoScroll } = useScrollAnchor()

  useEffect(() => {
    autoScroll()
  }, [messages, isTyping, streamingContent])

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
    <div className="flex flex-col h-full bg-black relative overflow-hidden">
      {/* Messages Area - Scrollable */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-5xl mx-auto py-12">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onRegenerate={handleRegenerate}
            />
          ))}
          
          {isTyping && streamingContent && (
            <div className="max-w-5xl mx-auto px-6">
              <ChatMessage
                message={{
                  id: 'streaming',
                  role: 'assistant',
                  content: streamingContent,
                  timestamp: new Date(),
                  model: selectedModel
                }}
              />
            </div>
          )}
          
          {isTyping && !streamingContent && (
            <div className="max-w-5xl mx-auto px-6">
              <TypingIndicator />
            </div>
          )}
          
          <div ref={messagesRef} className="h-4" />
        </div>
      </div>

      {/* Scroll to Bottom Button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-40 right-12 p-3 bg-zinc-900 border border-zinc-800 rounded-full shadow-2xl z-10 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronDown className="w-5 h-5 text-zinc-400" />
        </button>
      )}

      {/* Footer Info */}
      <div className="flex items-center justify-between px-6 py-2 bg-black border-t border-zinc-900/30">
         <ChatExporter messages={messages} />
         <p className="text-[9px] text-zinc-700 uppercase font-bold tracking-[0.2em]">
           Secure Environment • Second Brain RAG Context Enabled
         </p>
      </div>

      {/* Input Area - FIXED BOTTOM */}
      <div className="border-t border-zinc-900/50 p-6 bg-black flex-shrink-0">
        <ChatInput 
          onSend={handleSend} 
          disabled={isTyping} 
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
          useRag={useRag}
          setUseRag={setUseRag}
        />
      </div>
      
      {/* Support Icon Bottom Right */}
      <div className="absolute bottom-6 right-6">
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-2xl cursor-pointer hover:scale-105 transition-transform">
           <span className="material-symbols-outlined text-black !text-[20px]">help_outline</span>
        </div>
      </div>
    </div>
  )
}
