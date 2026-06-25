import { connectToDatabase } from "../lib/db/connect";
import Hotel from "../lib/db/models/Hotel";

const hotels = [
  {
    name: "Candlewood Suites New York City-Times Square by IHG",
    city: "Nueva York",
    country: "Estados Unidos",
    description:
      "Hotel moderno ubicado a pasos de Times Square, ideal para viajes de negocios o placer.",
    rating: 8.4,
    ratingLabel: "Excelente",
    reviewsCount: 2004,
    amenities: ["WiFi gratis", "Aire acondicionado", "Gimnasio", "Cocina"],
    images: [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    ],
    tags: ["promo"],
    badge: "Oferta de verano: 40% dto.",
    rooms: [
      {
        name: "Habitación estándar",
        pricePerNight: 555,
        originalPricePerNight: 925,
        capacity: 2,
        totalRooms: 10,
      },
      { name: "Suite con cocina", pricePerNight: 720, capacity: 4, totalRooms: 5 },
    ],
  },
  {
    name: "The Fifty Sonesta Hotel New York",
    city: "Nueva York",
    country: "Estados Unidos",
    description:
      "Hotel boutique con habitaciones elegantes y un servicio personalizado en el corazón de Manhattan.",
    rating: 8.8,
    ratingLabel: "Excelente",
    reviewsCount: 1460,
    amenities: ["WiFi gratis", "Bar", "Servicio a la habitación"],
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    ],
    tags: ["promo"],
    badge: "Oferta de verano: 30% dto.",
    rooms: [
      {
        name: "Habitación doble",
        pricePerNight: 606,
        originalPricePerNight: 873,
        capacity: 2,
        totalRooms: 8,
      },
    ],
  },
  {
    name: "The Hollywood Franklin Hotel near Universal Studios",
    city: "Los Ángeles",
    country: "Estados Unidos",
    description:
      "A minutos de Universal Studios, perfecto para familias y turistas.",
    rating: 8.0,
    ratingLabel: "Excelente",
    reviewsCount: 1179,
    amenities: ["Piscina", "WiFi gratis", "Estacionamiento"],
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
    ],
    tags: ["promo"],
    vipAccess: true,
    rooms: [
      {
        name: "Habitación familiar",
        pricePerNight: 550,
        originalPricePerNight: 649,
        capacity: 4,
        totalRooms: 6,
      },
    ],
  },
  {
    name: "Hotel Angeleno",
    city: "Los Ángeles",
    country: "Estados Unidos",
    description:
      "Hotel icónico con vistas panorámicas de la ciudad y diseño contemporáneo.",
    rating: 8.8,
    ratingLabel: "Excelente",
    reviewsCount: 2230,
    amenities: ["Vista panorámica", "Restaurante", "Bar en la azotea"],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    ],
    tags: ["promo"],
    vipAccess: true,
    rooms: [
      {
        name: "Habitación con vista",
        pricePerNight: 551,
        originalPricePerNight: 837,
        capacity: 2,
        totalRooms: 12,
      },
    ],
  },
  {
    name: "Zoetry Curaçao Resort & Spa - All Inclusive",
    city: "Willemstad",
    country: "Curazao",
    description:
      "Resort all-inclusive frente al mar Caribe con spa y actividades acuáticas.",
    rating: 8.4,
    ratingLabel: "Muy buena",
    reviewsCount: 342,
    amenities: ["All inclusive", "Spa", "Playa privada", "Piscina"],
    images: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    ],
    tags: ["lastMinute"],
    badge: "$442 de dto.",
    vipAccess: true,
    rooms: [
      {
        name: "Suite frente al mar",
        pricePerNight: 1031,
        originalPricePerNight: 1473,
        capacity: 2,
        totalRooms: 4,
      },
    ],
  },
  {
    name: "Paraasa Hotel Curaçao",
    city: "Willemstad",
    country: "Curazao",
    description: "Hotel boutique con piscina infinita y vistas al mar.",
    rating: 8.1,
    ratingLabel: "Excelente",
    reviewsCount: 89,
    amenities: ["Piscina infinita", "WiFi gratis", "Desayuno incluido"],
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    tags: ["lastMinute"],
    badge: "Oferta de verano: 30% dto.",
    rooms: [
      {
        name: "Habitación estándar",
        pricePerNight: 240,
        originalPricePerNight: 332,
        capacity: 2,
        totalRooms: 10,
      },
    ],
  },
];

async function seed() {
  await connectToDatabase();

  console.log("Borrando hoteles existentes...");
  await Hotel.deleteMany({});

  console.log(`Insertando ${hotels.length} hoteles...`);
  await Hotel.insertMany(hotels);

  console.log("¡Listo! Base de datos poblada con éxito.");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error al poblar la base de datos:", error);
  process.exit(1);
});