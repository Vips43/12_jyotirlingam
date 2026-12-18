import connectDB from "@/lib/connectDB";
import { ApiError, withErrorHandler } from "@/lib/errorHandler";
import generateWithFbAi from "@/lib/gemini";
import Jyotirling from "@/models/jyotirlingam.model";
import { Type } from "@google/genai";
import { NextResponse } from "next/server";

export const PATCH = withErrorHandler(async (req, { params }) => {
  await connectDB();
  const { id } = await params;

  const jyotirlinga = await Jyotirling.findById(id).select("name");
  if (!jyotirlinga) {
    throw new ApiError(404, "jyotirlinga not found");
  }

  const prompt = `provide current week season based travel, crowd and weather details for  ${jyotirlinga.name} jyotirlinga`;

  const { text, modelUsed } = await generateWithFbAi({
    contents: prompt,
    timeout: 10000,
    config: {
      thinkingConfig: { thinkingLevel: "minimal" },
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Give accurate, concise season-based travel, crowd, and weather info.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          best_time: {
            type: Type.STRING,
            description: "Best month or season to visit the temple",
          },
          peak_crowd: {
            type: Type.STRING,
            description:
              "Months, fetivals or days with heaviest pilgrims crowd.",
          },
          weather_notes: {
            type: Type.STRING,
            description: "Short seasonal weater condition and packing advice.",
          },
        },
        required: ["best_time", "peak_crowd", "weather_notes"],
      },
    },
  });

  const seasonData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: {
        season: { ...seasonData, modelUsed },
      },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      season: updatedJyotirlinga.season,
      modelUsed,
    },
    { status: 200 },
  );
});
