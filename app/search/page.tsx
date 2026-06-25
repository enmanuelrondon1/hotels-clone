//app/search/page.tsx
import Link from "next/link";
import { searchHotels } from "@/lib/db/queries";
import SearchBar from "@/app/components/SearchBar";
import HotelCard from "@/app/components/HotelCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}) {
  const { destination = "", checkIn, checkOut, guests } = await searchParams;

  const hotels = await searchHotels(destination);

  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-4 py-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#00114a] hover:underline"
        >
          ← Volver al inicio
        </Link>

        <div className="mt-4">
          <SearchBar
            defaultDestination={destination}
            defaultCheckIn={checkIn}
            defaultCheckOut={checkOut}
            defaultGuests={guests ? Number(guests) : undefined}
          />
        </div>

        <h1 className="mt-6 text-lg font-semibold text-gray-900">
          {destination
            ? `${hotels.length} propiedades en "${destination}"`
            : `${hotels.length} propiedades disponibles`}
        </h1>

        {hotels.length === 0 ? (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-gray-700">
              No encontramos propiedades para "{destination}".
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Intenta con otra ciudad o revisa que esté bien escrita.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {hotels.map((hotel) => (
              <HotelCard key={String(hotel._id)} hotel={hotel} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}