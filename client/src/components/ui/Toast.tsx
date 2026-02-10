import { Toaster } from 'sonner'

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      theme="dark"
      toastOptions={{
        className: 'bg-zinc-900 border border-zinc-700 text-zinc-100',
      }}
    />
  )
}
