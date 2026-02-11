import { useState, useRef, type KeyboardEvent, useEffect } from 'react'
import { Send, Paperclip } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { ModelSelector } from './ModelSelector'
import { RAGToggle } from './RAGToggle'
import { FileUploadZone } from './FileUploadZone'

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
  const [showUploadZone, setShowUploadZone] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (!input.trim() && files.length === 0) return
    onSend(input, files)
    setInput('')
    setFiles([])
    setShowUploadZone(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles(prev => [...prev, ...newFiles])
      setShowUploadZone(true)
    }
  }

  const handleFilesSelect = (newFiles: File[]) => {
    setFiles(prev => [...prev, ...newFiles])
  }

  const handleFileRemove = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'inherit'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [input])

  return (
    <div className="max-w-4xl mx-auto w-full space-y-3">
      {/* File Upload Zone - Collapsible */}
      {(showUploadZone || files.length > 0) && (
        <FileUploadZone
          files={files}
          onFilesSelect={handleFilesSelect}
          onFileRemove={handleFileRemove}
          disabled={disabled}
        />
      )}

      {/* Input Container */}
      <div className="relative group">
        <div className="relative backdrop-blur-xl bg-zinc-900/60 border border-zinc-800 rounded-[24px] p-4 shadow-2xl transition-all group-focus-within:border-zinc-700">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your second brain..."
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
              
              {/* Toggle upload zone */}
              <button
                onClick={() => setShowUploadZone(!showUploadZone)}
                disabled={disabled}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  showUploadZone || files.length > 0
                    ? 'bg-primary/20 text-primary'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {files.length > 0 ? `${files.length} file(s)` : 'Files'}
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
