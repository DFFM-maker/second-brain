import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import type { Message } from '../../types/chat'
import { MessageActions } from './MessageActions'
import { formatDistanceToNow } from 'date-fns'

interface ChatMessageProps {
  message: Message
  onRegenerate?: (id: string) => void
}

export function ChatMessage({ message, onRegenerate }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 max-w-4xl px-6 py-4 group relative ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-primary' : 'bg-zinc-800'
      }`}>
        <span className="material-symbols-outlined text-white text-sm">
          {isUser ? 'person' : 'smart_toy'}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Header with timestamp */}
        <div className={`flex items-center gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
            {isUser ? 'You' : 'Assistant'}
          </span>
          <span className="text-xs text-zinc-600">
            {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
          </span>
        </div>

        {/* Message bubble */}
        <div className={`rounded-2xl px-4 py-3 relative ${
          isUser
            ? 'bg-primary text-white rounded-tr-none shadow-md shadow-primary/10'
            : 'bg-zinc-900 text-zinc-100 border border-zinc-800 rounded-tl-none shadow-sm'
        }`}>
          {isUser ? (
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{message.content}</p>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code(props: any) {
                    const { inline, className, children, ...rest } = props
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus as any}
                        language={match[1]}
                        PreTag="div"
                        className="rounded-lg my-2"
                        {...rest}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-sm font-mono" {...rest}>
                        {children}
                      </code>
                    )
                  },
                  a(props: any) {
                    const { node, ...rest } = props
                    return (
                      <a className="text-primary hover:underline" {...rest} target="_blank" rel="noopener noreferrer" />
                    )
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}

          {/* Sources */}
          {message.sources && message.sources.length > 0 && (
            <div className="mt-4 pt-3 border-t border-zinc-800">
              <p className="text-[10px] font-bold text-zinc-500 mb-2 uppercase tracking-widest">Sources</p>
              <div className="flex flex-wrap gap-2">
                {message.sources.map((source, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1.5 bg-zinc-900/50 px-2.5 py-1 rounded-lg text-[11px] text-zinc-400 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-default"
                  >
                    <span className="material-symbols-outlined !text-[14px]">description</span>
                    {source}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <MessageActions
            message={message}
            onRegenerate={onRegenerate ? () => onRegenerate(message.id) : undefined}
          />
        </div>
      </div>
    </div>
  )
}
