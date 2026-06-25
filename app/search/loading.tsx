//app/search/loading.tsx
export default function SearchLoading() {
  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-4 py-6">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />

        <div className="mt-4 h-[140px] animate-pulse rounded-xl bg-gray-100 shadow-lg" />

        <div className="mt-6 h-5 w-56 animate-pulse rounded bg-gray-200" />

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-[230px] animate-pulse rounded-lg bg-gray-100"
            />
          ))}
        </div>
      </div>
    </div>
  );
}