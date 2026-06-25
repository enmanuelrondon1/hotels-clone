//app/api/cron/expire-bookings/route.ts
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/connect";
import Booking from "@/lib/db/models/Booking";

const EXPIRATION_MINUTES = 30;

export async function GET(request: Request) {
  // Protege el endpoint para que solo Vercel Cron (o tú) pueda dispararlo
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  await connectToDatabase();

  const cutoff = new Date(Date.now() - EXPIRATION_MINUTES * 60 * 1000);

  const result = await Booking.updateMany(
    { status: "pending", createdAt: { $lt: cutoff } },
    { status: "cancelled" }
  );

  return NextResponse.json({
    expired: result.modifiedCount,
    cutoff,
  });
}