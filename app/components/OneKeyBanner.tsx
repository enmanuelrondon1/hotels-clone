export default function OneKeyBanner() {
  return (
    <section className="mx-auto mt-10 max-w-[1280px] px-4">
      <div className="flex items-center justify-between overflow-hidden rounded-xl border border-gray-200">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80"
          alt="Playa"
          className="h-[90px] w-[160px] object-cover"
        />
        <div className="flex flex-1 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-black text-xs font-bold text-white">
              Key
            </span>
            <p className="text-sm text-gray-900">
              Acumula <strong>$350</strong> en crédito OneKeyCash™ al realizar
              compras que califiquen. Se aplican términos.
            </p>
          </div>
          <span className="text-xl text-gray-400">›</span>
        </div>
      </div>
    </section>
  );
}
