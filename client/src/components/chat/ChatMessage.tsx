import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import type { Message } from '../../types/chat'
import { MessageActions } from './MessageActions'
import { Copy } from 'lucide-react'
import { toast } from 'sonner'

interface ChatMessageProps {
  message: Message
  onRegenerate?: (id: string) => void
}

export function ChatMessage({ message, onRegenerate }: ChatMessageProps) {
  const isUser = message.role === 'user'

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied to clipboard')
  }

  return (
    <div className={`flex flex-col gap-3 max-w-5xl mx-auto px-6 py-6 group relative ${isUser ? 'items-end' : 'items-start'}`}>
      {/* Header */}
      {!isUser && (
        <div className="flex items-center gap-2 px-1">
          <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
            <span className="material-symbols-outlined !text-[16px] text-black">grid_view</span>
          </div>
          <span className="text-sm font-bold text-zinc-100">Assistant</span>
          {message.model && (
            <span className="px-1.5 py-0.5 rounded bg-zinc-800/50 text-[10px] text-zinc-500 font-mono border border-zinc-700/50">
              {message.model}
            </span>
          )}
        </div>
      )}

      {isUser && (
        <div className="flex items-center gap-2 px-1">
          <span className="text-sm font-bold text-zinc-100">You</span>
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined !text-[16px] text-white">person</span>
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className={`w-full rounded-2xl p-6 relative transition-all ${
        isUser
          ? 'bg-zinc-900 border border-zinc-800 max-w-[80%]'
          : 'bg-zinc-900/40 border border-zinc-800/50'
      }`}>
        {isUser ? (
          <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-200">{message.content}</p>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none text-zinc-200">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code(props: any) {
                  const { inline, className, children, ...rest } = props
                  const match = /language-(\w+)/.exec(className || '')
                  const codeContent = String(children).replace(/\n$/, '')
                  
                  if (!inline && match) {
                    return (
                      <div className="my-6 rounded-xl border border-zinc-800 overflow-hidden bg-black/50">
                        <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined !text-[14px] text-zinc-500">javascript</span>
                            <span className="text-[11px] font-mono text-zinc-400">package.json</span>
                          </div>
                          <button 
                            onClick={() => copyCode(codeContent)}
                            className="text-zinc-500 hover:text-zinc-200 transition-colors"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <SyntaxHighlighter
                          style={vscDarkPlus as any}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ margin: 0, padding: '1rem', background: 'transparent' }}
                          {...rest}
                        >
                          {codeContent}
                        </SyntaxHighlighter>
                      </div>
                    )
                  }
                  return (
                    <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-sm font-mono text-zinc-300" {...rest}>
                      {children}
                    </code>
                  )
                },
                ul(props: any) {
                  return <ul className="list-disc pl-4 space-y-2 my-4 text-zinc-300" {...props} />
                },
                li(props: any) {
                  return <li className="text-[14px] leading-relaxed" {...props} />
                },
                p(props: any) {
                  return <p className="text-[15px] leading-relaxed mb-4" {...props} />
                },
                strong(props: any) {
                  return <strong className="font-bold text-zinc-100" {...props} />
                }
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="mt-8 pt-6 border-t border-zinc-800">
            <p className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest">Sources & Context</p>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded-lg text-[12px] text-zinc-300 hover:border-zinc-700 transition-all cursor-default"
                >
                  <span className="material-symbols-outlined !text-[16px] text-zinc-500">description</span>
                  {source}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions - Available for all messages on hover */}
        <MessageActions
          message={message}
          onRegenerate={!isUser && onRegenerate ? () => onRegenerate(message.id) : undefined}
          onEdit={isUser ? () => console.log('Edit not implemented yet') : undefined}
        />
      </div>
    </div>
  )
}
