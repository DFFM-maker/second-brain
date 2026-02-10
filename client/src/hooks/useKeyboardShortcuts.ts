import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChatStore } from '../stores/chatStore'

export function useKeyboardShortcuts() {
  const navigate = useNavigate()
  const { clearMessages } = useChatStore()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey

      // Cmd/Ctrl + N: New Chat
      if (isMod && e.key === 'n') {
        e.preventDefault()
        clearMessages()
        navigate('/')
      }

      // Cmd/Ctrl + L: Library
      if (isMod && e.key === 'l') {
        e.preventDefault()
        navigate('/library')
      }

      // Cmd/Ctrl + M: Neural Map
      if (isMod && e.key === 'm') {
        e.preventDefault()
        navigate('/neural-map')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate, clearMessages])
}
