//app/bookings/page.tsx
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getBookingsByEmail } from "@/lib/db/queries";
import PayNowButton from "@/app/components/PayNowButton";
import CancelBookingButton from "@/app/components/CancelBookingButton";

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  pending: {
    label: "Pendiente de pago",
    className: "bg-amber-50 text-amber-700",
  },
  paid: {
    label: "Confirmada",
    className: "bg-green-50 text-green-700",
  },
  cancelled: {
    label: "Cancelada",
    className: "bg-red-50 text-red-700",
  },
};

function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; cancelled?: string }>;
}) {
  const { success, cancelled } = await searchParams;

  // El middleware ya protege esta ruta, pero auth() nos da los datos de sesión
  const session = await auth();
  const bookings = session?.user?.email
    ? await getBookingsByEmail(session.user.email)
    : [];

  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-[800px] px-4 py-8">
        <Link
          href="/"
          className="text-sm font-medium text-[#00114a] hover:underline"
        >
          ← Volver al inicio
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-gray-900">Mis viajes</h1>
        <p className="mt-1 text-sm text-gray-500">
          Aquí puedes ver todas tus reservas.
        </p>

        {success === "true" && (
          <div className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            ¡Pago confirmado! Tu reserva ya está activa.
          </div>
        )}

        {cancelled === "true" && (
          <div className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
            El pago no se completó. Tu reserva sigue pendiente, puedes
            intentarlo de nuevo.
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-gray-700">Todavía no tienes reservas.</p>
            <Link
              href="/"
              className="mt-3 inline-block rounded-full bg-[#00114a] px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
            >
              Buscar hoteles
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {bookings.map((booking) => {
              const status =
                STATUS_LABELS[booking.status] ?? STATUS_LABELS.pending;
              const image = booking.hotel?.images?.[0];

              return (
                <div
                  key={String(booking._id)}
                  className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4"
                >
                  {image && (
                    <img
                      src={image}
                      alt={booking.hotel?.name ?? ""}
                      className="h-20 w-28 flex-shrink-0 rounded-lg object-cover"
                    />
                  )}

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-gray-900">
                        {booking.hotel?.name ?? "Hotel no disponible"}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    {booking.hotel?.city && (
                      <p className="text-sm text-gray-500">
                        {booking.hotel.city}
                      </p>
                    )}

                    <p className="mt-1 text-sm text-gray-700">
                      {booking.roomName}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                      <span>
                        {formatDate(booking.checkIn)} →{" "}
                        {formatDate(booking.checkOut)}
                      </span>
                      <span>
                        {booking.guests}{" "}
                        {booking.guests === 1 ? "huésped" : "huéspedes"}
                      </span>
                    </div>

                    <p className="mt-2 font-semibold text-gray-900">
                      ${booking.totalPrice} total
                    </p>

                    {booking.status === "pending" && (
                      <PayNowButton bookingId={String(booking._id)} />
                    )}

                    {(booking.status === "pending" ||
                      booking.status === "paid") && (
                      <CancelBookingButton
                        bookingId={String(booking._id)}
                        wasPaid={booking.status === "paid"}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}