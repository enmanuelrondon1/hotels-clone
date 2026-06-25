"use client";

import { useState } from "react";
import { destinationTabs, destinations } from "../data/mockData";

export default function Destinations() {
  const [activeTab, setActiveTab] = useState(destinationTabs[0]);

  return (
    <section className="mx-auto mt-10 max-w-[1280px] px-4">
      <h2 className="text-2xl font-semibold text-gray-900">Hospedajes a tu estilo</h2>
      <p className="mt-1 text-sm text-gray-500">
        Precios promedio basados en el mes calendario actual
      </p>

      <div className="mt-4 flex gap-6 border-b border-gray-200 text-sm">
        {destinationTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`-mb-px border-b-2 pb-2 ${
              activeTab === tab
                ? "border-[#00114a] font-semibold text-[#00114a]"
                : "border-transparent text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
        {destinations.map((d) => (
          <div key={d.id} className="overflow-hidden rounded-lg">
            <div className="h-[140px] w-full">
              <img
                src={d.image}
                alt={d.name}
                className="h-full w-full rounded-lg object-cover"
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-gray-900">{d.name}</p>
            <p className="text-xs text-gray-500">{d.region}</p>
            <p className="mt-1 text-sm font-bold text-gray-900">${d.price}</p>
            <p className="text-[11px] text-gray-400">promedio por noche</p>
          </div>
        ))}
      </div>
    </section>
  );
}
