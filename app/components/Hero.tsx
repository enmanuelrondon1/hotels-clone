//app/components/Hero.tsx
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[280px] w-full overflow-hidden md:h-[320px]">
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1600&q=80"
          alt="Habitación de hotel"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <h1 className="absolute left-1/2 top-10 -translate-x-1/2 text-center text-2xl font-semibold text-white drop-shadow md:text-3xl">
          Enmanuel, tu siguiente viaje comienza aquí
        </h1>
      </div>
      <div className="mx-auto -mt-10 max-w-[1000px] px-4">
        <SearchBar />
      </div>
    </section>
  );
}