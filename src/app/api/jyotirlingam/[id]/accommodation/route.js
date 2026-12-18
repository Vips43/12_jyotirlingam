import connectDB from "@/lib/connectDB";
import { ApiError, withErrorHandler } from "@/lib/errorHandler";
import generateWithFbAi from "@/lib/gemini";
import Jyotirling from "@/models/jyotirlingam.model";
import { Type } from "@google/genai";
import { NextResponse } from "next/server";

const hotelOptionSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    priceRange: { type: Type.STRING },
    distanceFromTemple: { type: Type.STRING },
    highlights: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    bookingTip: { type: Type.STRING },
  },
  required: [
    "name",
    "priceRange",
    "distanceFromTemple",
    "highlights",
    "bookingTip",
  ],
};

export const PATCH = withErrorHandler(async (req, { params }) => {
  await connectDB();
  const { id } = await params;

  const jyotirlinga = await Jyotirling.findById(id).select("name");
  if (!jyotirlinga) {
    throw new ApiError(404, "jyotirlinga not found");
  }

  const prompt = `Provide accommodation options near ${jyotirlinga.name} Jyotirlinga in India: up to 2 luxury, 2 mid-range, and 2 budget hotels, plus a short dharmashala/bhakt niwas note.`;

  const { text, modelUsed } = await generateWithFbAi({
    contents: prompt,
    timeout: 15000,
    config: {
      thinkingConfig: { thinkingLevel: "low" },
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Return accurate, concise accommodation options with max 2 hotels per tier.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          luxury: {
            type: Type.ARRAY,
            maxItems: 2,
            items: hotelOptionSchema,
          },
          midRange: {
            type: Type.ARRAY,
            maxItems: 2,
            items: hotelOptionSchema,
          },
          budget: {
            type: Type.ARRAY,
            maxItems: 2,
            items: hotelOptionSchema,
          },
          dharmashalaNote: { type: Type.STRING },
        },
        required: ["luxury", "midRange", "budget", "dharmashalaNote"],
      },
    },
  });

  const accommodationData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: {
        accommodation: {
          luxury: accommodationData.luxury?.slice(0, 2) ?? [],
          midRange: accommodationData.midRange?.slice(0, 2) ?? [],
          budget: accommodationData.budget?.slice(0, 2) ?? [],
          dharmashalaNote: accommodationData.dharmashalaNote,
          modelUsed,
        },
      },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      accommodation: updatedJyotirlinga.accommodation,
      modelUsed,
    },
    { status: 200 },
  );
});
