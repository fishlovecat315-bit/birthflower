export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`bg-cream-dark rounded-xl border border-copper/10 p-6 animate-pulse ${className}`}
      role="status"
      aria-label="Loading..."
    >
      <div className="h-3 w-16 bg-copper/10 rounded mb-4" />
      <div className="h-6 w-3/4 bg-copper/10 rounded mb-2" />
      <div className="h-4 w-1/3 bg-copper/10 rounded mb-3" />
      <div className="h-4 w-full bg-copper/10 rounded mb-2" />
      <div className="flex gap-2 mt-4">
        <div className="h-5 w-16 bg-copper/10 rounded-full" />
        <div className="h-5 w-20 bg-copper/10 rounded-full" />
        <div className="h-5 w-14 bg-copper/10 rounded-full" />
      </div>
    </div>
  );
}
