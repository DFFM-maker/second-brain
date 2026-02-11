import { Skeleton } from './Skeleton'

export function SidebarSkeleton() {
  return (
    <div className="flex flex-col h-full p-4 space-y-6">
      {/* Header Skeleton */}
      <div className="flex items-center gap-3 px-2">
        <Skeleton className="w-8 h-8 rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>

      {/* New Chat Button Skeleton */}
      <Skeleton className="h-10 w-full rounded-lg" />

      {/* Navigation Skeleton */}
      <div className="space-y-2 px-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>

      {/* Recents Section */}
      <div className="space-y-3 px-2">
        <Skeleton className="h-3 w-16" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-4 h-4 rounded" />
            <Skeleton className="h-3 w-full" />
          </div>
        ))}
      </div>

      {/* History Section */}
      <div className="space-y-3 px-2 flex-1">
        <Skeleton className="h-3 w-16" />
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-3 w-full" />
        ))}
      </div>

      {/* Footer Skeleton */}
      <div className="pt-4 border-t border-zinc-800 space-y-3">
        <Skeleton className="h-10 w-full rounded-lg" />
        <div className="flex items-center gap-2">
          <Skeleton className="w-8 h-8 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </div>
  )
}
