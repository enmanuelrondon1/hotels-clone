//app/components/SearchBar.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function inTwoDaysISO() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split("T")[0];
}

export default function SearchBar({
  defaultDestination = "",
  defaultCheckIn = todayISO(),
  defaultCheckOut = inTwoDaysISO(),
  defaultGuests = 2,
}: {
  defaultDestination?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  defaultGuests?: number;
}) {
  const router = useRouter();
  const [destination, setDestination] = useState(defaultDestination);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(defaultGuests);
  const [businessTrip, setBusinessTrip] = useState(false);

  function handleSearch() {
    const params = new URLSearchParams({
      destination,
      checkIn,
      checkOut,
      guests: String(guests),
    });
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow-lg">
      <label className="mb-2 flex items-center gap-1 text-xs text-gray-600">
        <input
          type="checkbox"
          checked={businessTrip}
          onChange={(e) => setBusinessTrip(e.target.checked)}
          className="accent-[#00114a]"
        />
        Viajo por negocios
        <span className="text-gray-400">ⓘ</span>
      </label>
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="flex-1 rounded-lg border border-gray-300 px-3 py-2">
          <label className="text-[11px] text-gray-500">
            📍 ¿A dónde quieres ir?
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Ciudad, hotel..."
            className="w-full text-sm font-medium text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"
          />
        </div>

        <div className="flex-1 rounded-lg border border-gray-300 px-3 py-2">
          <label className="text-[11px] text-gray-500">📅 Llegada</label>
          <input
            type="date"
            value={checkIn}
            min={todayISO()}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full text-sm font-medium text-gray-900 outline-none"
          />
        </div>

        <div className="flex-1 rounded-lg border border-gray-300 px-3 py-2">
          <label className="text-[11px] text-gray-500">📅 Salida</label>
          <input
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full text-sm font-medium text-gray-900 outline-none"
          />
        </div>

        <div className="flex-1 rounded-lg border border-gray-300 px-3 py-2">
          <label className="text-[11px] text-gray-500">🧍 Huéspedes</label>
          <input
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full text-sm font-medium text-gray-900 outline-none"
          />
        </div>

        <button
          onClick={handleSearch}
          className="rounded-full bg-[#00114a] px-8 py-3 text-sm font-semibold text-white hover:bg-[#001a6e]"
        >
          Buscar
        </button>
      </div>
    </div>
  );
}