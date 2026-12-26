import { connectDB } from "@/lib/database";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    return NextResponse.json({
      success: true,
      message: "Fleet Orbit API is healthy",
      database: "connected",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 503 },
    );
  }
}
