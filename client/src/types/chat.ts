export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: string[]
  model?: string
}

export interface ChatState {
  messages: Message[]
  isTyping: boolean
  streamingContent: string
  sendMessage: (params: SendMessageParams) => Promise<void>
  clearMessages: () => void
  abortStreaming: () => void
}

export interface SendMessageParams {
  content: string
  files?: File[]
  model: string
  useRag: boolean
}
