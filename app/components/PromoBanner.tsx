import HotelCard from "./HotelCard";
import { IHotel } from "@/lib/db/models/Hotel";

export default function PromoBanner({ hotels }: { hotels: IHotel[] }) {
  if (hotels.length === 0) return null;

  return (
    <section className="mx-auto mt-8 max-w-[1280px] px-4">
      <div className="rounded-xl bg-[#00114a] p-5 text-white">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold">
              🛍️ Hasta 40% dto.: gran oferta de verano de Bellboy
            </div>
            <p className="text-sm text-white/70">
              Asegura planes para vacaciones con grandes ahorros en miles de hoteles.
            </p>
          </div>
          <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#00114a]">
            Reservar
          </button>
        </div>
        <p className="mb-3 text-xs text-white/60">
          Está viendo ofertas del 26 al 28 de jun
        </p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {hotels.map((hotel) => (
            <HotelCard key={String(hotel._id)} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}