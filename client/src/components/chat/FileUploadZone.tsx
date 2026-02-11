import { useState, useEffect } from 'react'
import { Upload, X, File, Image as ImageIcon, FileText } from 'lucide-react'
import { toast } from 'sonner'

interface FileUploadZoneProps {
  files: File[]
  onFilesSelect: (files: File[]) => void
  onFileRemove: (index: number) => void
  disabled?: boolean
}

export function FileUploadZone({ files, onFilesSelect, onFileRemove, disabled }: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    if (!disabled) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    if (disabled) return

    const droppedFiles = Array.from(e.dataTransfer.files)
    
    // Filter valid file types
    const validFiles = droppedFiles.filter(file => {
      const validTypes = [
        'image/', 
        'application/pdf',
        'text/',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ]
      return validTypes.some(type => file.type.startsWith(type) || file.type.includes(type))
    })

    if (validFiles.length !== droppedFiles.length) {
      toast.warning('Some files were skipped (unsupported type)', {
        duration: 3000,
        position: 'bottom-center',
      })
    }

    // Check file size (max 10MB)
    const validSizeFiles = validFiles.filter(file => {
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 10MB)`, {
          duration: 3000,
          position: 'bottom-center',
        })
        return false
      }
      return true
    })

    if (validSizeFiles.length > 0) {
      onFilesSelect(validSizeFiles)
      toast.success(`${validSizeFiles.length} file(s) added`, {
        duration: 2000,
        position: 'bottom-center',
      })
    }
  }

  return (
    <div className="space-y-3">
      {/* Drag & Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-2xl p-6 transition-all duration-200 cursor-pointer
          ${isDragging 
            ? 'border-primary bg-primary/5 scale-[1.02]' 
            : 'border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className={`
            w-12 h-12 rounded-xl flex items-center justify-center transition-colors
            ${isDragging ? 'bg-primary/20' : 'bg-zinc-800'}
          `}>
            <Upload className={`w-6 h-6 ${isDragging ? 'text-primary' : 'text-zinc-500'}`} />
          </div>
          
          <div>
            <p className="text-sm text-zinc-300 font-medium">
              {isDragging ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              or click to browse
            </p>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-zinc-600 mt-2">
            <span className="flex items-center gap-1">
              <ImageIcon className="w-3 h-3" />
              Images
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-3 h-3" />
              PDFs
            </span>
            <span className="flex items-center gap-1">
              <File className="w-3 h-3" />
              Documents
            </span>
            <span>•</span>
            <span>Max 10MB</span>
          </div>
        </div>
      </div>

      {/* File Previews */}
      {files.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {files.map((file, index) => (
            <FilePreviewCard
              key={`${file.name}-${index}`}
              file={file}
              onRemove={() => onFileRemove(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// File Preview Card Component
function FilePreviewCard({ file, onRemove }: { file: File; onRemove: () => void }) {
  const [preview, setPreview] = useState<string | null>(null)
  const isImage = file.type.startsWith('image/')

  useEffect(() => {
    if (isImage) {
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }, [file, isImage])

  const getFileIcon = () => {
    if (isImage) return <ImageIcon className="w-5 h-5 text-zinc-400" />
    if (file.type.includes('pdf')) return <FileText className="w-5 h-5 text-red-400" />
    return <File className="w-5 h-5 text-blue-400" />
  }

  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 rounded-xl p-3 hover:border-zinc-700 transition-colors">
      <button
        onClick={onRemove}
        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-900/50 hover:border-red-800"
      >
        <X className="w-3 h-3 text-zinc-400" />
      </button>

      <div className="flex items-start gap-3">
        {/* Preview or Icon */}
        {isImage && preview ? (
          <img 
            src={preview} 
            alt={file.name}
            className="w-10 h-10 object-cover rounded-lg"
          />
        ) : (
          <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center">
            {getFileIcon()}
          </div>
        )}

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-zinc-300 truncate">
            {file.name}
          </p>
          <p className="text-[10px] text-zinc-500">
            {formatFileSize(file.size)}
          </p>
        </div>
      </div>
    </div>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}
