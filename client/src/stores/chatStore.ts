import { create } from 'zustand'
import type { Message, ChatState, SendMessageParams } from '../types/chat'
import { handleChatError } from '../lib/error-handler'
import { createParser, type EventSourceMessage } from 'eventsource-parser'

interface ExtendedChatState extends ChatState {
  regenerateMessage: (messageId: string, model: string, useRag: boolean) => Promise<void>
  streamingContent: string
  abortStreaming: () => void
}

let abortController: AbortController | null = null

export const useChatStore = create<ExtendedChatState>((set, get) => ({
  messages: [{
    id: '1',
    role: 'assistant',
    content: "Welcome. I've indexed your workspace. What would you like to synthesize today?",
    timestamp: new Date(),
    sources: [],
    model: 'llama3:8b'
  }],
  isTyping: false,
  streamingContent: '',

  abortStreaming: () => {
    if (abortController) {
      abortController.abort()
      abortController = null
    }
    set({ isTyping: false, streamingContent: '' })
  },

  sendMessage: async ({ content, model, useRag }: SendMessageParams) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    
    set(state => ({ messages: [...state.messages, userMessage] }))
    set({ isTyping: true, streamingContent: '' })

    abortController = new AbortController()

    try {
      const res = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, model, useRag }),
        signal: abortController.signal
      })

      if (!res.ok) {
        if (res.status === 401) {
          window.location.href = '/login'
          return
        }
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || 'Chat request failed')
      }

      const reader = res.body?.getReader()
      if (!reader) {
        throw new Error('No response body')
      }

      const decoder = new TextDecoder()
      let fullContent = ''
      let sources: string[] = []

      const parser = createParser({
        onEvent: (event: EventSourceMessage) => {
          try {
            const data = JSON.parse(event.data)
            
            switch (data.type) {
              case 'chunk':
                fullContent += data.content
                set({ streamingContent: fullContent })
                break
              case 'done':
                sources = data.sources || []
                break
              case 'error':
                throw new Error(data.error)
            }
          } catch (e) {
            console.error('Error parsing SSE data:', e)
          }
        }
      })

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        
        const chunk = decoder.decode(value, { stream: true })
        parser.feed(chunk)
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fullContent,
        timestamp: new Date(),
        sources,
        model
      }

      set(state => ({ 
        messages: [...state.messages, aiMessage],
        streamingContent: ''
      }))
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        // User aborted, not an error
        return
      }
      
      handleChatError(err)
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Error connecting to brain. Please try again.',
        timestamp: new Date(),
      }
      
      set(state => ({ messages: [...state.messages, errorMessage] }))
    } finally {
      set({ isTyping: false, streamingContent: '' })
      abortController = null
    }
  },

  regenerateMessage: async (messageId: string, model: string, useRag: boolean) => {
    const { messages } = get()
    const messageIndex = messages.findIndex(m => m.id === messageId)
    
    if (messageIndex === -1) return

    // Find the last user message before this AI message
    const userMessage = messages
      .slice(0, messageIndex)
      .reverse()
      .find(m => m.role === 'user')

    if (!userMessage) return

    // Remove the AI message and everything after it
    set({ messages: messages.slice(0, messageIndex) })

    set({ isTyping: true })

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          model,
          useRag
        }),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.error || 'Regeneration failed')
      }

      const data = await res.json()

      const newMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.answer,
        timestamp: new Date(),
        sources: data.sources,
        model: model
      }

      set(state => ({ messages: [...state.messages, newMessage] }))
    } catch (err) {
      handleChatError(err)
    } finally {
      set({ isTyping: false })
    }
  },

  clearMessages: () => set({
    messages: [{
      id: '1',
      role: 'assistant',
      content: "Welcome. I've indexed your workspace. What would you like to synthesize today?",
      timestamp: new Date(),
      sources: [],
      model: 'llama3:8b'
    }]
  }),
}))
