//app/loading.tsx
export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="h-14 w-full animate-pulse bg-[#00114a]" />

      <div className="h-[280px] w-full animate-pulse bg-gray-200 md:h-[320px]" />

      <div className="mx-auto -mt-10 max-w-[1000px] px-4">
        <div className="h-[140px] animate-pulse rounded-xl bg-gray-100 shadow-lg" />
      </div>

      <div className="mx-auto mt-10 max-w-[1280px] px-4">
        <div className="h-5 w-48 animate-pulse rounded bg-gray-200" />
        <div className="mt-4 flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-[230px] w-[220px] flex-shrink-0 animate-pulse rounded-lg bg-gray-100"
            />
          ))}
        </div>
      </div>
    </div>
  );
}