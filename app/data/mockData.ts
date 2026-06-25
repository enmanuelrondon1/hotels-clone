export type Hotel = {
  id: string;
  name: string;
  city: string;
  rating: string;
  ratingLabel: string;
  reviews: number;
  price: number;
  originalPrice?: number;
  badge?: string;
  vipAccess?: boolean;
  image: string;
};

export const promoHotels: Hotel[] = [
  {
    id: "1",
    name: "Candlewood Suites New York City-Times Square by IHG",
    city: "Nueva York",
    rating: "8.4",
    ratingLabel: "Excelente",
    reviews: 2004,
    price: 555,
    originalPrice: 925,
    badge: "Oferta de verano: 40% dto.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
  },
  {
    id: "2",
    name: "The Fifty Sonesta Hotel New York",
    city: "Nueva York",
    rating: "8.8",
    ratingLabel: "Excelente",
    reviews: 1460,
    price: 606,
    originalPrice: 873,
    badge: "Oferta de verano: 30% dto.",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
  },
  {
    id: "3",
    name: "The Hollywood Franklin Hotel near Universal Studios",
    city: "Los Ángeles",
    rating: "8.0",
    ratingLabel: "Excelente",
    reviews: 1179,
    price: 550,
    originalPrice: 649,
    vipAccess: true,
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
  },
  {
    id: "4",
    name: "Hotel Angeleno",
    city: "Los Ángeles",
    rating: "8.8",
    ratingLabel: "Excelente",
    reviews: 2230,
    price: 551,
    originalPrice: 837,
    vipAccess: true,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
  },
];

export const lastMinuteHotels: Hotel[] = [
  {
    id: "5",
    name: "Zoetry Curaçao Resort & Spa - All Inclusive",
    city: "Willemstad",
    rating: "8.4",
    ratingLabel: "Muy buena",
    reviews: 342,
    price: 1031,
    originalPrice: 1473,
    badge: "$442 de dto.",
    vipAccess: true,
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
  },
  {
    id: "6",
    name: "Paraasa Hotel Curaçao",
    city: "Willemstad",
    rating: "8.1",
    ratingLabel: "Excelente",
    reviews: 89,
    price: 240,
    originalPrice: 332,
    badge: "Oferta de verano: 30% dto.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
  },
];

export type Destination = {
  id: string;
  name: string;
  region: string;
  price: number;
  image: string;
};

export const destinationTabs = ["Playa", "Cultura", "Ski", "Familia", "Bienestar y relajación"];

export const destinations: Destination[] = [
  {
    id: "1",
    name: "Punta Cana",
    region: "La Altagracia, República Dominicana",
    price: 321,
    image:
      "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=600&q=80",
  },
  {
    id: "2",
    name: "Willemstad",
    region: "Curazao",
    price: 247,
    image:
  "https://images.unsplash.com/photo-1502301197179-65228ab57f78?w=600&q=80",
  },
  {
    id: "3",
    name: "Copacabana",
    region: "Río de Janeiro, Río de Janeiro (estado), Brasil",
    price: 158,
    image:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&q=80",
  },
  {
    id: "4",
    name: "Cartagena",
    region: "Bolívar, Colombia",
    price: 144,
    image:
      "https://images.unsplash.com/photo-1583531352515-8884af319dc1?w=600&q=80",
  },
];