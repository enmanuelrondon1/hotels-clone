//app/hotels/[id]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { getHotelById } from "@/lib/db/queries";
import BookingSection from "@/app/components/BookingSection";
import HotelMap from "@/app/components/HotelMap";

export default async function HotelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotel = await getHotelById(id);

  if (!hotel) {
    notFound();
  }

  const mainImage = hotel.images[0];
  const thumbnails = hotel.images.slice(1, 5);

  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-4 py-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#00114a] hover:underline"
        >
          ← Ver todas las propiedades
        </Link>

        {/* Galería */}
        <div className="mt-4 grid grid-cols-4 gap-2 overflow-hidden rounded-xl md:h-[360px]">
          <div className="col-span-4 h-[220px] md:col-span-2 md:row-span-2 md:h-full">
            <img
              src={mainImage}
              alt={hotel.name}
              className="h-full w-full object-cover"
            />
          </div>
          {thumbnails.map((img, i) => (
            <div key={i} className="hidden h-full md:block">
              <img
                src={img}
                alt={`${hotel.name} ${i + 2}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          {/* Columna principal */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              {hotel.name}
            </h1>

            <div className="mt-2 flex items-center gap-2">
              <span className="rounded bg-[#00684a] px-2 py-1 text-sm font-bold text-white">
                {hotel.rating.toFixed(1)}
              </span>
              <span className="font-semibold text-gray-800">
                {hotel.ratingLabel}
              </span>
              <span className="text-sm text-gray-500">
                ({hotel.reviewsCount.toLocaleString()} opiniones)
              </span>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              {hotel.city}, {hotel.country}
            </p>

            {hotel.badge && (
              <span className="mt-3 inline-block rounded bg-[#c0272d] px-2 py-1 text-xs font-semibold text-white">
                {hotel.badge}
              </span>
            )}

            <hr className="my-6 border-gray-200" />

            <h2 className="text-lg font-semibold text-gray-900">
              Información de la propiedad
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              {hotel.description}
            </p>

            {hotel.amenities.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-semibold text-gray-900">
                  Servicios destacados
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-y-2 sm:grid-cols-3">
                  {hotel.amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-1.5 text-sm text-gray-700"
                    >
                      <span className="text-[#00684a]">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </>
            )}

            <hr className="my-6 border-gray-200" />

            <h2 className="text-lg font-semibold text-gray-900">
              Elige tu habitación
            </h2>

            <div className="mt-4">
              <BookingSection
                hotelId={String(hotel._id)}
                rooms={hotel.rooms}
              />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="h-fit space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm font-semibold text-gray-900">
                Resumen de tu estancia
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Selecciona una habitación para ver el precio total con
                impuestos y cargos.
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-gray-900">
                Explora la zona
              </p>
              <HotelMap
                name={hotel.name}
                city={hotel.city}
                country={hotel.country}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}