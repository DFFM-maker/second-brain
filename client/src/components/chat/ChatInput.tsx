import { useState, useRef, type KeyboardEvent, useEffect, type DragEvent } from 'react'
import { Send, Paperclip, X, Image as ImageIcon } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { ModelSelector } from './ModelSelector'
import { RAGToggle } from './RAGToggle'

interface ChatInputProps {
  onSend: (content: string, files?: File[]) => void
  disabled?: boolean
  selectedModel: string
  setSelectedModel: (model: string) => void
  useRag: boolean
  setUseRag: (enabled: boolean) => void
}

export function ChatInput({ 
  onSend, 
  disabled, 
  selectedModel, 
  setSelectedModel, 
  useRag, 
  setUseRag 
}: ChatInputProps) {
  const [input, setInput] = useLocalStorage('chat-draft', '')
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (!input.trim() && files.length === 0) return
    onSend(input, files)
    setInput('')
    setFiles([])
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)])
    }
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files) {
      setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)])
    }
  }

  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'inherit'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [input])

  return (
    <div 
      className="max-w-4xl mx-auto w-full space-y-3"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* File Previews */}
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2 px-1">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl animate-in fade-in slide-in-from-bottom-1 duration-200"
            >
              <span className="text-[11px] font-medium text-zinc-300 truncate max-w-[120px]">{file.name}</span>
              <button
                onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                className="ml-1 p-0.5 hover:bg-zinc-800 rounded-full text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input Container */}
      <div className={`relative group ${isDragging ? 'ring-2 ring-primary ring-offset-2 ring-offset-black' : ''}`}>
        <div className="relative backdrop-blur-xl bg-zinc-900/60 border border-zinc-800 rounded-[24px] p-4 shadow-2xl transition-all group-focus-within:border-zinc-700">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isDragging ? "Drop files here..." : "Ask anything about your second brain..."}
            disabled={disabled}
            className="w-full bg-transparent border-none focus:ring-0 text-zinc-100 placeholder-zinc-500 resize-none text-[15px] min-h-[60px] max-h-[200px] p-0 mb-4"
            rows={1}
          />

          <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
            <div className="flex items-center gap-1">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled}
                className="p-2 text-zinc-500 hover:text-zinc-300 disabled:opacity-50 transition-colors rounded-lg hover:bg-zinc-800"
                title="Upload files"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <button
                disabled={disabled}
                className="p-2 text-zinc-500 hover:text-zinc-300 disabled:opacity-50 transition-colors rounded-lg hover:bg-zinc-800"
                title="Upload images"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="flex items-center gap-4">
              <ModelSelector value={selectedModel} onChange={setSelectedModel} />
              <RAGToggle enabled={useRag} onChange={setUseRag} />
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[11px] text-zinc-600 font-medium tabular-nums">
                {input.length} / 4000
              </span>
              <button
                onClick={handleSend}
                disabled={(!input.trim() && files.length === 0) || disabled}
                className="bg-primary hover:bg-primary/90 disabled:bg-zinc-800 disabled:text-zinc-600 text-white p-2.5 rounded-full transition-all shadow-lg shadow-primary/20 active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
