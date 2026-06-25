import HotelCard from "./HotelCard";
import { IHotel } from "@/lib/db/models/Hotel";

export default function LastMinuteDeals({ hotels }: { hotels: IHotel[] }) {
  if (hotels.length === 0) return null;

  return (
    <section className="mx-auto mt-10 max-w-[1280px] px-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Las ofertas de última hora llegaron justo a tiempo
          </h2>
          <p className="text-sm text-gray-500">
            Está viendo ofertas para estas fechas: 26 jun - 28 jun
          </p>
        </div>
        <button className="whitespace-nowrap rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold">
          Ver todas las propiedades
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {hotels.map((hotel) => (
          <HotelCard key={String(hotel._id)} hotel={hotel} />
        ))}
      </div>
    </section>
  );
}