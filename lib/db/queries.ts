//lib/db/queries.ts
import { connectToDatabase } from "./connect";
import Hotel, { IHotel } from "./models/Hotel";
import Booking, { IBooking } from "./models/Booking";

export async function getHotelsByTag(tag: string): Promise<IHotel[]> {
  await connectToDatabase();
  const hotels = await Hotel.find({ tags: tag }).lean();
  return JSON.parse(JSON.stringify(hotels));
}

export async function getAllHotels(): Promise<IHotel[]> {
  await connectToDatabase();
  const hotels = await Hotel.find({}).lean();
  return JSON.parse(JSON.stringify(hotels));
}

export async function getHotelById(id: string): Promise<IHotel | null> {
  await connectToDatabase();
  const hotel = await Hotel.findById(id).lean();
  return hotel ? JSON.parse(JSON.stringify(hotel)) : null;
}

export async function searchHotels(query: string): Promise<IHotel[]> {
  await connectToDatabase();

  if (!query.trim()) {
    return getAllHotels();
  }

  const regex = new RegExp(query.trim(), "i");
  const hotels = await Hotel.find({
    $or: [{ city: regex }, { name: regex }, { country: regex }],
  }).lean();

  return JSON.parse(JSON.stringify(hotels));
}

export type IBookingWithHotel = IBooking & {
  hotel: { name: string; city: string; images: string[] } | null;
};

export async function getBookingsByEmail(
  email: string
): Promise<IBookingWithHotel[]> {
  await connectToDatabase();

  const bookings = await Booking.find({ guestEmail: email })
    .sort({ createdAt: -1 })
    .populate("hotelId", "name city images")
    .lean();

  const withHotel = bookings.map((b: any) => ({
    ...b,
    hotel: b.hotelId
      ? {
          name: b.hotelId.name,
          city: b.hotelId.city,
          images: b.hotelId.images,
        }
      : null,
  }));

  return JSON.parse(JSON.stringify(withHotel));
}