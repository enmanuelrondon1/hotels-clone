//app/api/bookings/[id]/cancel/route.ts
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { connectToDatabase } from "@/lib/db/connect";
import Booking from "@/lib/db/models/Booking";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "Debes iniciar sesión" },
      { status: 401 }
    );
  }

  const { id } = await params;

  await connectToDatabase();

  const booking = await Booking.findById(id);

  if (!booking) {
    return NextResponse.json(
      { error: "Reserva no encontrada" },
      { status: 404 }
    );
  }

  if (booking.guestEmail !== session.user.email) {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  if (booking.status === "cancelled") {
    return NextResponse.json(
      { error: "Esta reserva ya está cancelada" },
      { status: 400 }
    );
  }

  // Si ya estaba pagada, reembolsamos en Stripe antes de marcarla como cancelada
  if (booking.status === "paid" && booking.stripeSessionId) {
    try {
      const checkoutSession = await stripe.checkout.sessions.retrieve(
        booking.stripeSessionId
      );

      if (checkoutSession.payment_intent) {
        await stripe.refunds.create({
          payment_intent: String(checkoutSession.payment_intent),
        });
      }
    } catch (err) {
      console.error("Error al reembolsar en Stripe:", err);
      return NextResponse.json(
        { error: "No se pudo procesar el reembolso, intenta de nuevo" },
        { status: 502 }
      );
    }
  }

  booking.status = "cancelled";
  await booking.save();

  return NextResponse.json({ success: true });
}