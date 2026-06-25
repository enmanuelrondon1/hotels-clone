//app/bookings/loading.tsx
export default function BookingsLoading() {
  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[800px] px-4 py-8">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
        <div className="mt-4 h-7 w-40 animate-pulse rounded bg-gray-200" />
        <div className="mt-2 h-4 w-56 animate-pulse rounded bg-gray-200" />

        <div className="mt-6 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="h-20 w-28 flex-shrink-0 animate-pulse rounded-lg bg-gray-100" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/2 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}