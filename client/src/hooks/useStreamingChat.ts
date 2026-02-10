import { useCallback, useRef, useState } from 'react'
import { createParser, type EventSourceMessage } from 'eventsource-parser'

export interface StreamingMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: string[]
  model?: string
  isStreaming?: boolean
}

export interface UseStreamingChatOptions {
  onError?: (error: Error) => void
  onComplete?: (message: StreamingMessage) => void
}

export interface SendStreamingMessageParams {
  content: string
  model: string
  useRag: boolean
  chatId?: number
}

export function useStreamingChat(options: UseStreamingChatOptions = {}) {
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const abortControllerRef = useRef<AbortController | null>(null)

  const abortStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    setIsStreaming(false)
  }, [])

  const sendStreamingMessage = useCallback(async ({
    content,
    model,
    useRag,
    chatId
  }: SendStreamingMessageParams): Promise<StreamingMessage | null> => {
    setIsStreaming(true)
    setStreamingContent('')
    
    abortControllerRef.current = new AbortController()
    
    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          model,
          useRag,
          chatId
        }),
        signal: abortControllerRef.current.signal
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Streaming request failed')
      }

      const reader = response.body?.getReader()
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
              case 'start':
                break
              case 'chunk':
                fullContent += data.content
                setStreamingContent(fullContent)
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

      const message: StreamingMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: fullContent,
        sources,
        model,
        isStreaming: false
      }

      options.onComplete?.(message)
      return message

    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return null
      }
      
      console.error('Streaming error:', error)
      options.onError?.(error instanceof Error ? error : new Error('Unknown error'))
      return null
    } finally {
      setIsStreaming(false)
      setStreamingContent('')
      abortControllerRef.current = null
    }
  }, [options])

  return {
    isStreaming,
    streamingContent,
    sendStreamingMessage,
    abortStream
  }
}
