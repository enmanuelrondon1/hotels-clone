//app/hotels/[id]/loading.tsx
export default function HotelDetailLoading() {
  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-4 py-6">
        <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />

        <div className="mt-4 grid grid-cols-4 gap-2 overflow-hidden rounded-xl md:h-[360px]">
          <div className="col-span-4 h-[220px] animate-pulse bg-gray-200 md:col-span-2 md:row-span-2 md:h-full" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="hidden h-full animate-pulse bg-gray-200 md:block"
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="h-8 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-5 w-1/3 animate-pulse rounded bg-gray-200" />
            <div className="mt-6 h-32 animate-pulse rounded bg-gray-100" />
            <div className="mt-6 space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-xl bg-gray-100"
                />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
            <div className="h-[220px] animate-pulse rounded-xl bg-gray-100" />
          </div>
        </div>
      </div>
    </div>
  );
}