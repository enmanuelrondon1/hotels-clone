//app/components/PayNowButton.tsx
"use client";

import { useState } from "react";

export default function PayNowButton({ bookingId }: { bookingId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePay() {
    setLoading(true);
    setError("");

    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok || !data.url) {
      setError(data.error || "No se pudo iniciar el pago");
      return;
    }

    window.location.href = data.url;
  }

  return (
    <div className="mt-2">
      <button
        onClick={handlePay}
        disabled={loading}
        className="rounded-full bg-[#00114a] px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Procesando..." : "Pagar ahora"}
      </button>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}