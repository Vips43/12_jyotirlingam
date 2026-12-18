import connectDB from "@/lib/connectDB";
import { ApiError, withErrorHandler } from "@/lib/errorHandler";
import generateWithFbAi from "@/lib/gemini";
import Jyotirling from "@/models/jyotirlingam.model";
import { Type } from "@google/genai";
import { NextResponse } from "next/server";

export const GET = withErrorHandler(async (req, { params }) => {
  await connectDB();
  const { id } = await params;

  const jyotilingam = await Jyotirling.findById(id).select("name location");
  if (!temple) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse(
    {
      success: true,
      source: "database",
      season: jyotilingam || null,
    },
    { status: 200 },
  );
});

export const PATCH = withErrorHandler(async (req, { params }) => {
  await connectDB();
  const { id } = await params;

  const body = await req.json().catch(() => ({}));

  const jyotirlinga = await Jyotirling.findById(id).select("name");
  if (!jyotirlinga) {
    throw new ApiError(404, "jyotirlinga not found");
  }

  const prompt = `provide current week season based travel, crowd and weather details for  ${jyotirlinga.name} jyotirlinga`;

  const { text, modelUsed } = await generateWithFbAi({
    contents: prompt,
    timeout: 10000,
    config: {
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Give accurate, concise city district state and coordinates info.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          city: {
            type: Type.STRING,
            description: "temple located in city name",
          },
          district: {
            type: Type.STRING,
            description: "temple located in district name.",
          },
          state: {
            type: Type.STRING,
            description: "temple located in state name.",
          },
          coordinates: {
            type: Type.OBJECT,
            description: "Geographic coordinates of the temple.",
            properties: {
              lat: {
                type: Type.NUMBER,
                description: "Latitude in decimal degrees (e.g., 20.8880).",
              },
              lng: {
                type: Type.NUMBER,
                description: "Longitude in decimal degrees (e.g., 70.4013).",
              },
            },
            required: ["lat", "lng"],
          },
        },
        required: ["city", "district", "state", "coordinates"],
      },
    },
  });

  const locationData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: { location: locationData },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      location: updatedJyotirlinga.location,
      modelUsed,
    },
    { status: 200 },
  );
});
