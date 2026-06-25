//app/api/bookings/route.ts
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db/connect";
import Booking from "@/lib/db/models/Booking";
import Hotel, { IRoom } from "@/lib/db/models/Hotel";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "Debes iniciar sesión para reservar" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { hotelId, roomName, checkIn, checkOut, guests } = body;

  if (!hotelId || !roomName || !checkIn || !checkOut || !guests) {
    return NextResponse.json(
      { error: "Faltan datos para completar la reserva" },
      { status: 400 }
    );
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (checkOutDate <= checkInDate) {
    return NextResponse.json(
      { error: "La fecha de salida debe ser posterior a la de llegada" },
      { status: 400 }
    );
  }

  await connectToDatabase();

  const hotel = await Hotel.findById(hotelId).lean();
  if (!hotel) {
    return NextResponse.json(
      { error: "Hotel no encontrado" },
      { status: 404 }
    );
  }

  const room = hotel.rooms.find((r: IRoom) => r.name === roomName);
  if (!room) {
    return NextResponse.json(
      { error: "Habitación no encontrada" },
      { status: 404 }
    );
  }

  // El precio total se calcula en el servidor para evitar que el cliente lo manipule
  const nights = Math.round(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalPrice = nights * room.pricePerNight;

  const booking = await Booking.create({
    hotelId,
    roomName,
    guestName: session.user.name ?? "Huésped",
    guestEmail: session.user.email,
    checkIn: checkInDate,
    checkOut: checkOutDate,
    guests,
    totalPrice,
    status: "pending",
  });

  return NextResponse.json(
    { booking: JSON.parse(JSON.stringify(booking)) },
    { status: 201 }
  );
}