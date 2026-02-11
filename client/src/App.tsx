import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from 'sonner'
import { MainLayout } from "./components/layout/MainLayout"
import { ChatPage } from "./pages/ChatPage"
import { LibraryPage } from "./pages/LibraryPage"
import { APIPage } from "./pages/APIPage"
import { NeuralMapPage } from "./pages/NeuralMapPage"
import { LoginPage } from "./pages/LoginPage"
import { ProtectedRoute, AuthDebugPanel } from "./components/auth/ProtectedRoute"
import { ErrorBoundary } from "./components/ui/ErrorBoundary"
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { KeyboardShortcutsModal } from './components/modals/KeyboardShortcutsModal'
import { useMobileOptimizations } from './hooks/useMobileOptimizations'

function AppContent() {
  useKeyboardShortcuts()
  useMobileOptimizations()
  
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ChatPage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="api-management" element={<APIPage />} />
        <Route path="neural-map" element={<NeuralMapPage />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
      <KeyboardShortcutsModal />
      <AuthDebugPanel />
      <Toaster 
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#27272a',
            color: '#e4e4e7',
            border: '1px solid #3f3f46',
          },
        }}
      />
    </ErrorBoundary>
  )
}

export default App
