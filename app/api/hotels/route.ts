import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/connect";
import Hotel from "@/lib/db/models/Hotel";

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    const query = city ? { city: new RegExp(city, "i") } : {};
    const hotels = await Hotel.find(query).limit(20).lean();

    return NextResponse.json({ hotels });
  } catch (error) {
    console.error("Error al obtener hoteles:", error);
    return NextResponse.json(
      { error: "No se pudieron obtener los hoteles" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const hotel = await Hotel.create(body);

    return NextResponse.json({ hotel }, { status: 201 });
  } catch (error) {
    console.error("Error al crear hotel:", error);
    return NextResponse.json(
      { error: "No se pudo crear el hotel" },
      { status: 500 }
    );
  }
}