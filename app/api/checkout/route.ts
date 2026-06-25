//app/api/checkout/route.ts
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { connectToDatabase } from "@/lib/db/connect";
import Booking from "@/lib/db/models/Booking";
import Hotel from "@/lib/db/models/Hotel";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "Debes iniciar sesión" },
      { status: 401 }
    );
  }

  const { bookingId } = await request.json();

  if (!bookingId) {
    return NextResponse.json(
      { error: "Falta el id de la reserva" },
      { status: 400 }
    );
  }

  await connectToDatabase();

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    return NextResponse.json(
      { error: "Reserva no encontrada" },
      { status: 404 }
    );
  }

  // Solo el dueño de la reserva puede pagarla
  if (booking.guestEmail !== session.user.email) {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  if (booking.status === "paid") {
    return NextResponse.json(
      { error: "Esta reserva ya fue pagada" },
      { status: 400 }
    );
  }

  const hotel = await Hotel.findById(booking.hotelId).lean();
  const origin = new URL(request.url).origin;

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: booking.guestEmail,
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: Math.round(booking.totalPrice * 100),
          product_data: {
            name: `${hotel?.name ?? "Hotel"} - ${booking.roomName}`,
            description: `Del ${booking.checkIn.toDateString()} al ${booking.checkOut.toDateString()}`,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      bookingId: String(booking._id),
    },
    success_url: `${origin}/bookings?success=true`,
    cancel_url: `${origin}/bookings?cancelled=true`,
  });

  return NextResponse.json({ url: checkoutSession.url });
}