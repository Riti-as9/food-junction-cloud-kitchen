export default function CheckoutLoading() {
  return (
    <div className="min-h-screen bg-neutral-50 pb-12">
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-6">
          <div className="skeleton h-8 w-32 mb-1" />
          <div className="skeleton h-4 w-56" />
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form skeleton */}
          <div className="lg:col-span-2 space-y-7">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-5">
                {/* Section heading */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="skeleton w-7 h-7 rounded-full shrink-0" />
                  <div className="skeleton h-6 w-40" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Array.from({ length: i === 3 ? 1 : 2 }).map((_, j) => (
                    <div key={j} className="space-y-1.5">
                      <div className="skeleton h-4 w-24" />
                      <div className="skeleton h-11 w-full rounded-xl" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Order summary skeleton */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4">
              <div className="skeleton h-6 w-36 mb-5" />
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex justify-between gap-3">
                  <div className="skeleton h-4 w-32" />
                  <div className="skeleton h-4 w-16 shrink-0" />
                </div>
              ))}
              <div className="skeleton h-px w-full my-2" />
              <div className="flex justify-between">
                <div className="skeleton h-6 w-12" />
                <div className="skeleton h-6 w-20" />
              </div>
              <div className="skeleton h-14 w-full rounded-xl mt-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
