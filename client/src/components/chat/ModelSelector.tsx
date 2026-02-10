import { useState, useRef, useEffect, useCallback } from 'react'
import { ChevronDown, RefreshCw } from 'lucide-react'
import { cn } from '../../lib/utils'

const OLLAMA_MODELS = [
  'llama3:8b-instruct',
]

interface ModelSelectorProps {
  value: string
  onChange: (model: string) => void
}

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [models, setModels] = useState<string[]>(OLLAMA_MODELS)
  const [isLoading, setIsLoading] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const fetchModels = useCallback(async () => {
    console.log('Fetching models...')
    setIsLoading(true)
    try {
      const res = await fetch('/api/models', {
        credentials: 'include'
      })
      console.log('Response status:', res.status)
      if (!res.ok) {
        if (res.status === 401) {
          window.location.href = '/login'
          return
        }
        throw new Error(`HTTP ${res.status}: ${res.statusText}`)
      }
      const data = await res.json()
      console.log('Received models:', data)
      if (Array.isArray(data) && data.length > 0) {
        setModels(data)
        console.log('Models updated:', data.length, 'models')
      } else {
        console.log('No models in response or empty array')
      }
    } catch (err) {
      console.error('Failed to fetch models:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    console.log('ModelSelector mounted, fetching models...')
    fetchModels()
  }, [fetchModels])

  const handleToggle = () => {
    const newIsOpen = !isOpen
    setIsOpen(newIsOpen)
    if (newIsOpen) {
      fetchModels()
    }
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={handleToggle}
        className="flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-800/50 rounded-lg transition-colors group"
      >
        <div className="flex flex-col items-start leading-none">
          <span className="text-[9px] text-zinc-500 uppercase font-bold tracking-tighter">Ollama</span>
          <span className="text-[13px] font-medium text-zinc-200">{value}</span>
        </div>
        <ChevronDown className={cn(
          "w-3.5 h-3.5 text-zinc-500 transition-transform group-hover:text-zinc-300",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl z-50 overflow-hidden py-1">
          <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Available Models</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                e.preventDefault()
                fetchModels()
              }}
              className="p-1 hover:bg-zinc-800 rounded transition-colors"
              type="button"
            >
              <RefreshCw className={cn("w-3.5 h-3.5 text-zinc-400", isLoading && "animate-spin")} />
            </button>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {isLoading ? (
              <div className="px-4 py-3 text-sm text-zinc-500">Loading...</div>
            ) : models.length === 0 ? (
              <div className="px-4 py-3 text-sm text-zinc-500">No models found</div>
            ) : (
              models.map((model) => (
                <button
                  key={model}
                  onClick={() => {
                    onChange(model)
                    setIsOpen(false)
                  }}
                  className={cn(
                    "w-full px-4 py-2 text-left text-sm transition-colors hover:bg-zinc-800",
                    value === model ? "text-primary font-semibold" : "text-zinc-400"
                  )}
                >
                  {model}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
