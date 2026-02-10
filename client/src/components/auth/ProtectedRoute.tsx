import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [debugMsg, setDebugMsg] = useState('')

  useEffect(() => {
    console.log('[Auth] Checking session-based authentication...')
    setDebugMsg('Checking session...')
    
    fetch('/api/me', {
      credentials: 'include'
    })
      .then(async res => {
        console.log('[Auth] API response status:', res.status)
        
        if (res.ok) {
          const data = await res.json()
          console.log('[Auth] Authenticated! User:', data.email)
          setDebugMsg('Logged in as: ' + data.email)
          setIsAuthenticated(true)
        } else {
          console.log('[Auth] Not authenticated')
          setDebugMsg('Not logged in')
          setIsAuthenticated(false)
        }
      })
      .catch(err => {
        console.error('[Auth] API error:', err)
        setDebugMsg('Connection error')
        setIsAuthenticated(false)
      })
  }, [])

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-500 text-sm">Checking session...</p>
          <p className="text-zinc-600 text-xs mt-2 font-mono">{debugMsg}</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

// Simple Auth Debug Panel - no router hooks needed
export function AuthDebugPanel() {
  const [expanded, setExpanded] = useState(false)
  const [debugInfo, setDebugInfo] = useState<any>(null)

  useEffect(() => {
    const fetchDebug = () => {
      fetch('/api/me', {
        credentials: 'include'
      })
        .then((res) => {
          res.json().then((data) => setDebugInfo({ status: res.ok, data }))
        })
        .catch(err => setDebugInfo({ error: err.message }))
    }
    fetchDebug()
  }, [])

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <button
        onClick={() => setExpanded(!expanded)}
        className="px-3 py-1.5 rounded-lg text-xs transition-colors bg-green-900/50 border border-green-800 text-green-400"
      >
        {expanded ? 'Hide Debug' : 'Auth OK'}
      </button>
      
      {expanded && (
        <div className="absolute bottom-full left-0 mb-2 w-80 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-xs font-mono shadow-2xl">
          <div className="text-zinc-400 mb-2 font-bold">Session Status</div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-zinc-600">Status:</span>
              <span className="text-green-400">Authenticated</span>
            </div>
            {debugInfo?.data && (
              <>
                <div className="flex justify-between">
                  <span className="text-zinc-600">Email:</span>
                  <span className="text-zinc-300">{debugInfo.data.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-600">Role:</span>
                  <span className="text-zinc-300">{debugInfo.data.role}</span>
                </div>
              </>
            )}
          </div>
          
          <button
            onClick={() => {
              fetch('/auth/logout', { method: 'POST', credentials: 'include' })
                .then(() => window.location.href = '/login')
            }}
            className="mt-3 w-full bg-red-900/50 hover:bg-red-900 text-red-400 py-1.5 rounded transition-colors"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
