const benefits = [
  {
    icon: "🧳",
    title: "Sin fechas bloqueadas",
    description:
      "Gana con cada reservación y usa tus recompensas cualquier día en casi cualquier estancia.",
    link: "Cómo funciona",
  },
  {
    icon: "🗺️",
    title: "Decide con facilidad",
    description:
      "No hay por qué tener muchas pestañas abiertas. Compara tus opciones de hotel en un solo lugar.",
    link: "Comienza",
  },
];

export default function Benefits() {
  return (
    <section className="mx-auto mt-6 grid max-w-[1280px] grid-cols-1 gap-4 px-4 md:grid-cols-2">
      {benefits.map((b) => (
        <div
          key={b.title}
          className="rounded-xl border border-gray-200 p-5"
        >
          <div className="mb-2 text-2xl">{b.icon}</div>
          <h3 className="text-base font-semibold text-gray-900">{b.title}</h3>
          <p className="mt-1 text-sm text-gray-600">{b.description}</p>
          <a className="mt-2 inline-block text-sm font-semibold text-[#00114a] underline">
            {b.link}
          </a>
        </div>
      ))}
    </section>
  );
}
