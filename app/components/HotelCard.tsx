//app/components/HotelCard.tsx
import Link from "next/link";
import { IHotel } from "@/lib/db/models/Hotel";

export default function HotelCard({ hotel }: { hotel: IHotel }) {
  const cheapestRoom = hotel.rooms.reduce(
    (cheapest, room) =>
      room.pricePerNight < cheapest.pricePerNight ? room : cheapest,
    hotel.rooms[0]
  );

  const image = hotel.images[0];

  return (
    <Link
      href={`/hotels/${hotel._id}`}
      className="w-[220px] flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative h-[120px] w-full">
        <img
          src={image}
          alt={hotel.name}
          className="h-full w-full object-cover"
        />
        {hotel.vipAccess && (
          <span className="absolute left-2 top-2 rounded bg-[#3a2a5d] px-1.5 py-0.5 text-[10px] font-semibold text-white">
            VIP Access
          </span>
        )}
        <span className="absolute right-2 top-2 text-white">♡</span>
      </div>
      <div className="p-2.5">
        <p className="line-clamp-2 text-[13px] font-semibold leading-tight text-gray-900">
          {hotel.name}
        </p>
        <p className="mt-0.5 text-[12px] text-gray-500">{hotel.city}</p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="rounded bg-[#00684a] px-1 py-0.5 text-[11px] font-bold text-white">
            {hotel.rating.toFixed(1)}
          </span>
          <span className="text-[12px] text-gray-700">{hotel.ratingLabel}</span>
          <span className="text-[11px] text-gray-400">
            ({hotel.reviewsCount.toLocaleString()} opiniones)
          </span>
        </div>
        {hotel.badge && (
          <span className="mt-1.5 inline-block rounded bg-[#c0272d] px-1.5 py-0.5 text-[11px] font-semibold text-white">
            {hotel.badge}
          </span>
        )}
        {cheapestRoom && (
          <div className="mt-1.5">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-bold text-gray-900">
                ${cheapestRoom.pricePerNight}
              </span>
              {cheapestRoom.originalPricePerNight && (
                <span className="text-[12px] text-gray-400 line-through">
                  ${cheapestRoom.originalPricePerNight}
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-500">por noche</p>
            <p className="text-[10px] text-gray-400">Total con impuestos y cargos</p>
          </div>
        )}
      </div>
    </Link>
  );
}