export default function MenuLoading() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page header skeleton */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-8">
          <div className="skeleton h-9 w-40 mb-2" />
          <div className="skeleton h-4 w-56" />
        </div>
      </div>

      <div className="container-custom py-6 space-y-5">
        {/* Search skeleton */}
        <div className="skeleton h-12 w-full rounded-xl" />

        {/* Category tabs skeleton */}
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton h-9 rounded-full shrink-0" style={{ width: `${70 + i * 10}px` }} />
          ))}
        </div>

        {/* Filter row skeleton */}
        <div className="flex gap-2 flex-wrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-7 w-20 rounded-full" />
          ))}
        </div>

        {/* Results count skeleton */}
        <div className="skeleton h-4 w-28" />

        {/* Card grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-24">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
              <div className="skeleton aspect-[4/3] rounded-none" />
              <div className="p-4 space-y-3">
                <div className="skeleton h-5 w-3/4" />
                <div className="skeleton h-3 w-full" />
                <div className="skeleton h-3 w-5/6" />
                <div className="flex items-center justify-between mt-4">
                  <div className="skeleton h-6 w-16" />
                  <div className="skeleton h-8 w-20 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
