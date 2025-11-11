"use client"

export function SkeletonLoader() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-12 bg-foreground/10 rounded-lg w-3/4"></div>
      <div className="h-6 bg-foreground/10 rounded-lg w-1/2"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-64 bg-foreground/10 rounded-lg"></div>
        ))}
      </div>
    </div>
  )
}
