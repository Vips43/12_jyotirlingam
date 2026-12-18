import connectDB from "@/lib/connectDB";
import { ApiError, withErrorHandler } from "@/lib/errorHandler";
import Jyotirling from "@/models/jyotirlingam.model";
import { NextResponse } from "next/server";

export const GET = withErrorHandler(async () => {
  await connectDB();

  const jyotirlingas = await Jyotirling.find({});
  if (jyotirlingas.length === 0) {
    throw new ApiError(404, "Jyotirlingas not found");
  }

  return NextResponse.json(
    {
      success: true,
      jyotirlingas,
    },
    { status: 200 },
  );
});
