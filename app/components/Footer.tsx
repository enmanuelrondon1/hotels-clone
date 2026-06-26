import Link from "next/link";

const destinationColumn = {
  title: "Destinos principales",
  links: [
    { label: "Hoteles en Estados Unidos", destination: "Estados Unidos" },
    { label: "Hoteles en República Dominicana", destination: "República Dominicana" },
    { label: "Hoteles en México", destination: "México" },
    { label: "Hoteles en Puerto Rico", destination: "Puerto Rico" },
    { label: "Hoteles en Guatemala", destination: "Guatemala" },
    { label: "Hoteles en Perú", destination: "Perú" },
    { label: "Hoteles en Honduras", destination: "Honduras" },
    { label: "Hoteles en España", destination: "España" },
  ],
};

const staticColumns = [
  {
    title: "Soporte y preguntas frecuentes",
    links: [
      "Tus reservaciones",
      "Preguntas frecuentes",
      "Contáctanos",
      "Opina sobre la propiedad",
    ],
  },
  {
    title: "Proveedores, afiliados y medios de comunicación",
    links: [
      "Afíliate con nosotros",
      "Lista de socios",
      "Anunciar mi propiedad",
      "Agentes de viajes",
    ],
  },
  {
    title: "Políticas",
    links: [
      "Condiciones de uso",
      "Privacidad",
      "Términos y condiciones de One Key™",
      "Opciones de privacidad",
      "Cookies",
      "Reglas y reporte de contenido",
    ],
  },
  {
    title: "Otra información",
    links: ["Quiénes somos", "Empleos", "Hojas de ruta"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#f6f1e7] px-4 py-8">
      <div className="mx-auto max-w-[1280px]">
        <p className="mb-6 text-lg font-semibold">expedia group™</p>
        <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-5">
          {/* Columna de destinos: conectada a /search */}
          <div>
            <p className="mb-2 font-semibold text-gray-700">
              {destinationColumn.title}
            </p>
            <ul className="space-y-1">
              {destinationColumn.links.map((link) => (
                <li key={link.label}>
                  <Link
                    className="text-[#00114a] underline"
                    href={`/search?destination=${encodeURIComponent(link.destination)}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resto de columnas: aún sin página destino, quedan como placeholder */}
          {staticColumns.map((col) => (
            <div key={col.title}>
              <p className="mb-2 font-semibold text-gray-700">{col.title}</p>
              <ul className="space-y-1">
                {col.links.map((link) => (
                  <li key={link}>
                    <a className="text-[#00114a] underline" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-1 border-t border-gray-300 pt-4 text-center text-[11px] text-gray-500">
          <p>
            * Algunos hoteles requieren cancelar con más de 24 horas antes del
            check-in. Detalles en el sitio.
          </p>
          <p>
            **OneKeyCash no es reembolsable en efectivo y solo puede usarse en
            Hotels.com, Expedia y Vrbo.
          </p>
          <p>© 2026 Hotels.com es una empresa de Expedia Group. Todos los derechos reservados.</p>
          <p>
            Hotels.com y el logotipo de Hotels.com son marcas comerciales o
            marcas comerciales registradas de Hotels.com, L.P.
          </p>
        </div>
      </div>
    </footer>
  );
}