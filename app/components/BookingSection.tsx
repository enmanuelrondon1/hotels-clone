//app/components/BookingSection.tsx
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { IRoom } from "@/lib/db/models/Hotel";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function tomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function BookingSection({
  hotelId,
  rooms,
}: {
  hotelId: string;
  rooms: IRoom[];
}) {
  const router = useRouter();
  const { data: session } = useSession();

  const [checkIn, setCheckIn] = useState(todayISO());
  const [checkOut, setCheckOut] = useState(tomorrowISO());
  const [guests, setGuests] = useState(2);
  const [loadingRoom, setLoadingRoom] = useState<string | null>(null);
  const [error, setError] = useState("");

  const nights = useMemo(() => {
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diff = Math.round(
      (outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  async function handleReserve(room: IRoom) {
    setError("");

    if (!session?.user) {
      router.push(`/login`);
      return;
    }

    if (nights <= 0) {
      setError("La fecha de salida debe ser posterior a la de llegada");
      return;
    }

    setLoadingRoom(room.name);

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        hotelId,
        roomName: room.name,
        checkIn,
        checkOut,
        guests,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setLoadingRoom(null);
      setError(data.error || "No se pudo completar la reserva");
      return;
    }

    // Reserva creada como "pending" -> ahora generamos la sesión de pago
    const checkoutResponse = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId: data.booking._id }),
    });

    const checkoutData = await checkoutResponse.json();
    setLoadingRoom(null);

    if (!checkoutResponse.ok || !checkoutData.url) {
      setError(checkoutData.error || "No se pudo iniciar el pago");
      return;
    }

    window.location.href = checkoutData.url;
  }

  return (
    <div>
      {/* Selector de fechas y huéspedes */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="text-xs font-semibold text-gray-500">
            Llegada
          </label>
          <input
            type="date"
            value={checkIn}
            min={todayISO()}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs font-semibold text-gray-500">
            Salida
          </label>
          <input
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs font-semibold text-gray-500">
            Huéspedes
          </label>
          <input
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          />
        </div>
        <p className="text-sm text-gray-500 sm:pb-2">
          {nights > 0 ? `${nights} ${nights === 1 ? "noche" : "noches"}` : "Elige fechas válidas"}
        </p>
      </div>

      {error && (
        <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {!session?.user && (
        <p className="mt-3 text-sm text-gray-500">
          Inicia sesión para poder reservar una habitación.
        </p>
      )}

      {/* Lista de habitaciones */}
      <div className="mt-4 space-y-4">
        {rooms.map((room, i) => {
          const totalPrice = nights > 0 ? nights * room.pricePerNight : 0;
          const isLoading = loadingRoom === room.name;

          return (
            <div
              key={i}
              className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-gray-900">{room.name}</p>
                <p className="mt-0.5 text-sm text-gray-500">
                  {room.capacity}{" "}
                  {room.capacity === 1 ? "persona" : "personas"}
                </p>
                {room.totalRooms <= 3 && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    Solo quedan {room.totalRooms} a este precio
                  </p>
                )}
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <div className="text-right">
                  <div className="flex items-baseline gap-2">
                    {room.originalPricePerNight && (
                      <span className="text-sm text-gray-400 line-through">
                        ${room.originalPricePerNight}
                      </span>
                    )}
                    <span className="text-xl font-bold text-gray-900">
                      ${room.pricePerNight}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">por noche</p>
                  {nights > 0 && (
                    <p className="text-xs text-gray-500">
                      ${totalPrice} total · {nights}{" "}
                      {nights === 1 ? "noche" : "noches"}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleReserve(room)}
                  disabled={isLoading || nights <= 0}
                  className="rounded-full bg-[#00114a] px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
                >
                  {isLoading ? "Procesando..." : "Reservar"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}