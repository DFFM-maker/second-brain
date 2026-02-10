import { useState, useRef, type KeyboardEvent, useEffect, type DragEvent } from 'react'
import { Send, Paperclip, X, File as FileIcon } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'

interface ChatInputProps {
  onSend: (content: string, files?: File[]) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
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

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'inherit'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [input])

  return (
    <div
      className="max-w-3xl mx-auto w-full space-y-3"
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
              className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl animate-in fade-in slide-in-from-bottom-1 duration-200"
            >
              <div className="p-1 bg-zinc-800 rounded-lg">
                <FileIcon className="w-3.5 h-3.5 text-zinc-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-zinc-300 truncate max-w-[120px]">{file.name}</span>
                <span className="text-[9px] text-zinc-500">{(file.size / 1024).toFixed(1)} KB</span>
              </div>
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
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-[22px] blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
        <div className={`relative backdrop-blur-xl bg-zinc-900/80 border rounded-[20px] p-2 shadow-2xl transition-all ${
          isDragging ? 'border-primary bg-primary/5' : 'border-zinc-800 group-focus-within:border-primary/50'
        }`}>
          <div className="flex items-end gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className="p-2.5 text-zinc-500 hover:text-primary disabled:opacity-50 transition-colors rounded-xl hover:bg-zinc-800"
              title="Upload files"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isDragging ? "Drop files here..." : "Message Brain..."}
              disabled={disabled}
              className="flex-1 bg-transparent border-none focus:ring-0 text-zinc-100 placeholder-zinc-500 resize-none text-[15px] py-2.5 min-h-[44px] max-h-[200px]"
              rows={1}
            />

            <button
              onClick={handleSend}
              disabled={(!input.trim() && files.length === 0) || disabled}
              className="bg-primary hover:bg-primary/90 disabled:bg-zinc-800 disabled:text-zinc-600 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-primary/20 active:scale-95 mb-0.5 mr-0.5"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between px-2 mt-1.5">
          <p className="text-[10px] text-zinc-600 font-medium">
            <span className="text-zinc-500">Shift + Enter</span> to add a new line
          </p>
          <p className="text-[10px] text-zinc-600 font-medium uppercase tracking-tighter">
            {input.length} chars
          </p>
        </div>
      </div>
    </div>
  )
}
