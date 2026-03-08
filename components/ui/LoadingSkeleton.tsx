export default function LoadingSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-zinc-800 rounded-lg ${className}`} />
  );
}

export function MovieCardSkeleton() {
  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden">
      <div className="aspect-[2/3] bg-zinc-800 animate-pulse" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-zinc-800 rounded w-3/4 animate-pulse" />
        <div className="h-3 bg-zinc-800 rounded w-1/2 animate-pulse" />
      </div>
    </div>
  );
}

export function MovieRowSkeleton() {
  return (
    <div className="container-custom mb-10">
      <div className="h-7 bg-zinc-800 rounded w-48 mb-5 animate-pulse" />
      <div className="flex gap-4 overflow-hidden">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex-shrink-0 w-[150px] md:w-[180px] lg:w-[200px]">
            <MovieCardSkeleton />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroBannerSkeleton() {
  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full bg-zinc-900">
      <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
    </div>
  );
}

export function MovieDetailSkeleton() {
  return (
    <div className="container-custom py-8">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="w-full lg:w-72">
          <div className="aspect-[2/3] bg-zinc-800 rounded-xl animate-pulse" />
        </div>
        <div className="flex-1 space-y-5">
          <div className="h-10 bg-zinc-800 rounded w-3/4 animate-pulse" />
          <div className="h-5 bg-zinc-800 rounded w-1/3 animate-pulse" />
          <div className="h-24 bg-zinc-800 rounded w-full animate-pulse" />
          <div className="flex gap-2">
            <div className="h-8 bg-zinc-800 rounded-full w-20 animate-pulse" />
            <div className="h-8 bg-zinc-800 rounded-full w-24 animate-pulse" />
            <div className="h-8 bg-zinc-800 rounded-full w-16 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
