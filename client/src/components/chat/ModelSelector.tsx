import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

const OLLAMA_MODELS = [
  'LLAMA3:8B',
  'MINIMAX-M2:1CLOUD',
  'MINICPM-V:LATEST',
  'GLM-4.6:CLOUD',
  'MISTRAL-7B-INSTRUCT-V0.3-Q5_K_M',
  'QWEN2.5-CODER:14B-INSTRUCT-Q4_K_M',
  'QWEN2.5-CODER:7B',
  'NOMIC-EMBED-TEXT:LATEST',
]

interface ModelSelectorProps {
  value: string
  onChange: (model: string) => void
}

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [models, setModels] = useState<string[]>(OLLAMA_MODELS)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Fetch models from API
  useEffect(() => {
    fetch('/api/models')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setModels(data)
        }
      })
      .catch(err => console.error('Failed to fetch models:', err))
  }, [])

  // Close on click outside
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
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium"
      >
        <span className="material-symbols-outlined text-primary !text-[18px]">psychology</span>
        <span className="text-zinc-200">{value}</span>
        <ChevronDown className={cn(
          "w-4 h-4 text-zinc-400 transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto">
          {models.map((model) => (
            <button
              key={model}
              onClick={() => {
                onChange(model)
                setIsOpen(false)
              }}
              className={cn(
                "w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-zinc-800",
                value === model && "bg-primary/10 text-primary font-semibold"
              )}
            >
              {model}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
