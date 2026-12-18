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

  const prompt = `Provide the major festivals celebrated at ${jyotirlinga.name} Jyotirlinga and popular nearby tirths (sacred places) to visit in the area.`;

  const { text, modelUsed } = await generateWithFbAi({
    contents: prompt,
    timeout: 15000,
    config: {
      thinkingConfig: { thinkingLevel: "minimal" },
      systemInstruction:
        "You are a helpful tour guide for the 12 Jyotirlingas in India. Return accurate, concise information about major festivals and nearby tirths.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          festivals: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: "Name of the festival.",
                },
                celebratedOn: {
                  type: Type.STRING,
                  description: "Hindu month/tithi or approximate calendar time when it is celebrated.",
                },
                significance: {
                  type: Type.STRING,
                  description: "Short summary of how and why it is celebrated at this temple.",
                },
              },
              required: ["name", "celebratedOn", "significance"],
            },
          },
          nearby_tirths: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: "Name of the nearby sacred place or tirth.",
                },
                distance: {
                  type: Type.STRING,
                  description: "Approximate distance from the temple.",
                },
                description: {
                  type: Type.STRING,
                  description: "Short spiritual or historical significance of the tirth.",
                },
              },
              required: ["name", "distance", "description"],
            },
          },
        },
        required: ["festivals", "nearby_tirths"],
      },
    },
  });

  const tirthAndFestivalData = JSON.parse(text);
  const updatedJyotirlinga = await Jyotirling.findByIdAndUpdate(
    id,
    {
      $set: {
        tirthAndFestival: { ...tirthAndFestivalData, modelUsed },
      },
    },
    { runValidators: true, returnDocument: "after" },
  );
  if (!updatedJyotirlinga) throw new ApiError(404, "jyotirlingam not found");

  return NextResponse.json(
    {
      success: true,
      tirthAndFestival: updatedJyotirlinga.tirthAndFestival,
      modelUsed,
    },
    { status: 200 },
  );
});