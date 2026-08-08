export default function CartLoading() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-6">
          <div className="skeleton h-8 w-32 mb-1" />
          <div className="skeleton h-4 w-20" />
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Line items */}
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5">
                <div className="flex gap-4">
                  <div className="skeleton w-20 h-20 sm:w-24 sm:h-24 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="skeleton h-5 w-2/3" />
                    <div className="skeleton h-3 w-1/3" />
                    <div className="skeleton h-3 w-1/2" />
                    <div className="flex items-center justify-between mt-4">
                      <div className="skeleton h-8 w-24 rounded-lg" />
                      <div className="skeleton h-6 w-16" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4">
              <div className="skeleton h-6 w-36" />
              <div className="space-y-3 pb-4 border-b border-neutral-100">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex justify-between">
                    <div className="skeleton h-4 w-24" />
                    <div className="skeleton h-4 w-16" />
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2">
                <div className="skeleton h-6 w-12" />
                <div className="skeleton h-6 w-20" />
              </div>
              <div className="skeleton h-12 w-full rounded-xl mt-2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
