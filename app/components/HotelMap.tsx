//app/components/HotelMap.tsx
export default function HotelMap({
  name,
  city,
  country,
}: {
  name: string;
  city: string;
  country: string;
}) {
  const query = encodeURIComponent(`${name}, ${city}, ${country}`);
  const mapUrl = `https://www.google.com/maps?q=${query}&output=embed`;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200">
      <iframe
        src={mapUrl}
        width="100%"
        height="220"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Mapa de ${name}`}
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${query}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white px-3 py-2 text-center text-sm font-semibold text-[#00114a] hover:underline"
      >
        Ver en el mapa
      </a>
    </div>
  );
}