//app/components/CancelBookingButton.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CancelBookingButton({
  bookingId,
  wasPaid,
}: {
  bookingId: string;
  wasPaid: boolean;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCancel() {
    setLoading(true);
    setError("");

    const response = await fetch(`/api/bookings/${bookingId}/cancel`, {
      method: "POST",
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || "No se pudo cancelar la reserva");
      return;
    }

    router.refresh();
  }

  if (confirming) {
    return (
      <div className="mt-2">
        <p className="text-xs text-gray-600">
          {wasPaid
            ? "¿Cancelar y reembolsar el pago?"
            : "¿Cancelar esta reserva?"}
        </p>
        <div className="mt-1.5 flex gap-2">
          <button
            onClick={handleCancel}
            disabled={loading}
            className="rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Cancelando..." : "Sí, cancelar"}
          </button>
          <button
            onClick={() => setConfirming(false)}
            disabled={loading}
            className="rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            No
          </button>
        </div>
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="mt-2 rounded-full border border-gray-300 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
    >
      Cancelar reserva
    </button>
  );
}